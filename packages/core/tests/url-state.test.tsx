import assert from 'node:assert/strict';
import test from 'node:test';
import * as React from 'react';
import { JSDOM } from 'jsdom';
import { MessageChannel as NodeMessageChannel } from 'node:worker_threads';
import { patchUrlSearchParams, singleSearchParam, updateUrlSearchParams, useUrlState } from '../src/navigation/url-state';

test('URL patches keep unrelated parameters, anchors and explicit reset values', () => {
  const result = new URL(patchUrlSearchParams('https://tutor.example/?lang=id&campaign=one&campaign=two&course=old#read', { course: 'MS3103', semester: null, ignored: undefined }));
  assert.equal(result.searchParams.get('course'), 'MS3103');
  assert.deepEqual(result.searchParams.getAll('campaign'), ['one', 'two']);
  assert.equal(result.searchParams.get('lang'), 'id');
  assert.equal(result.hash, '#read');
  assert.equal(result.searchParams.has('ignored'), false);
  assert.equal(new URL(patchUrlSearchParams(result.href, { course: 'all' }, { clearHash: true })).hash, '');
  assert.equal(singleSearchParam(new URLSearchParams('course=MS3103&course=MS3103'), 'course'), null);
  assert.equal(singleSearchParam(new URLSearchParams('course='), 'course'), '');
});

test('shared URL controls handle history, reload, malformed values, stale choices and no-op writes without scrolling', async (t) => {
  const dom = new JSDOM('<div id="app"></div>', { url: 'https://tutor.example/?lang=en&category=problem&year=2025&campaign=keep#section', pretendToBeVisual: true });
  const browser = dom.window;
  const channels = new Set<NodeMessageChannel>();
  class TestMessageChannel extends NodeMessageChannel { constructor() { super(); channels.add(this); } }
  const descriptors = new Map<string, PropertyDescriptor | undefined>();
  for (const [name, value] of Object.entries({ window: browser, document: browser.document, navigator: browser.navigator, MessageChannel: TestMessageChannel, IS_REACT_ACT_ENVIRONMENT: true })) {
    descriptors.set(name, Object.getOwnPropertyDescriptor(globalThis, name));
    Object.defineProperty(globalThis, name, { configurable: true, writable: true, value });
  }
  t.after(() => {
    dom.window.close();
    for (const channel of channels) { channel.port1.close(); channel.port2.close(); }
    for (const [name, descriptor] of descriptors) {
      if (descriptor) Object.defineProperty(globalThis, name, descriptor);
      else Reflect.deleteProperty(globalThis, name);
    }
  });
  let scrollCalls = 0;
  browser.scrollTo = () => { scrollCalls++; };
  browser.history.replaceState({ retained: true }, '', browser.location.href);
  function Controls({ years = ['all', '2025'] }: { years?: string[] }) {
    const [category, setCategory] = useUrlState('category', ['all', 'material', 'problem'], 'all');
    const [group, setGroup] = useUrlState('group', ['chapter', 'exam'], 'chapter');
    const [year] = useUrlState('year', years, 'all');
    return <><output>{`${category}|${group}|${year}`}</output><button onClick={() => setGroup('exam')}>Exams</button><button onClick={() => setCategory('material')}>Materials</button></>;
  }
  const host = browser.document.getElementById('app')!;
  const { createRoot } = await import('react-dom/client');
  let root = createRoot(host);
  const render = async (years?: string[]) => { await React.act(async () => { root.render(<Controls years={years} />); }); };
  const value = () => host.querySelector('output')?.textContent;
  const click = async (text: string) => {
    await React.act(async () => { [...host.querySelectorAll('button')].find((button) => button.textContent === text)!.click(); });
  };
  const traverse = async (method: 'back' | 'forward') => {
    await React.act(async () => {
      await new Promise<void>((resolve) => { browser.addEventListener('popstate', () => resolve(), { once: true }); browser.history[method](); });
    });
  };
  try {
    await render();
    assert.equal(value(), 'problem|chapter|2025');
    const length = browser.history.length;
    await click('Exams');
    await click('Materials');
    assert.equal(value(), 'material|exam|2025');
    assert.equal(browser.history.length, length + 2);
    await click('Materials');
    assert.equal(browser.history.length, length + 2, 'Reselecting the active value must not add a history entry.');
    assert.deepEqual(browser.history.state, { retained: true });
    assert.equal(new URL(browser.location.href).searchParams.get('campaign'), 'keep');
    assert.equal(browser.location.hash, '#section');
    await traverse('back');
    assert.equal(value(), 'problem|exam|2025');
    await traverse('back');
    assert.equal(value(), 'problem|chapter|2025');
    await traverse('forward');
    assert.equal(value(), 'problem|exam|2025');

    await React.act(async () => { root.unmount(); });
    root = createRoot(host);
    await render();
    assert.equal(value(), 'problem|exam|2025', 'A fresh mount reads the URL, including a history-restored selection.');
    await render(['all', '2026']);
    assert.equal(value(), 'problem|exam|all');
    assert.equal(new URL(browser.location.href).searchParams.has('year'), false);

    const beforeNormalization = browser.history.length;
    await React.act(async () => {
      browser.history.replaceState(browser.history.state, '', '?lang=en&category=problem&category=material&group=%E0%A4%A&year=2099&campaign=keep');
      browser.dispatchEvent(new browser.PopStateEvent('popstate'));
    });
    assert.equal(value(), 'all|chapter|all');
    assert.equal(browser.history.length, beforeNormalization);
    assert.equal(browser.location.search, '?lang=en&campaign=keep');
    await React.act(async () => { updateUrlSearchParams({ category: 'problem' }, { history: 'replace' }); });
    assert.equal(value(), 'problem|chapter|all');
    assert.equal(browser.history.length, beforeNormalization);
    assert.equal(scrollCalls, 0);
  } finally {
    await React.act(async () => { root.unmount(); });
  }
});
