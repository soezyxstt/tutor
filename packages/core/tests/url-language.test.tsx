import assert from 'node:assert/strict';
import test from 'node:test';
import * as React from 'react';
import { JSDOM } from 'jsdom';
import { MessageChannel as NodeMessageChannel } from 'node:worker_threads';
import { LanguageProvider, useLanguage } from '../src/i18n/language-provider';
import { updateUrlSearchParams } from '../src/navigation/url-state';

test('language follows URL history, preserves other controls and stays usable when storage is denied', async (t) => {
  const dom = new JSDOM('<div id="app"></div>', { url: 'https://tutor.example/?lang=en&course=MS3103', pretendToBeVisual: true });
  const browser = dom.window;
  const channels = new Set<NodeMessageChannel>();
  class TestMessageChannel extends NodeMessageChannel { constructor() { super(); channels.add(this); } }
  const descriptors = new Map<string, PropertyDescriptor | undefined>();
  for (const [name, value] of Object.entries({ window: browser, document: browser.document, navigator: browser.navigator, localStorage: browser.localStorage, MessageChannel: TestMessageChannel, IS_REACT_ACT_ENVIRONMENT: true })) {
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
  browser.document.cookie = 'tutor_language=id';
  browser.localStorage.setItem('tutor-language', 'id');
  function Settings() {
    const { preference, t: translate, setPreference } = useLanguage();
    return <><output>{`${preference}:${translate('Indonesia', 'English')}`}</output><button onClick={() => setPreference('system')}>System</button></>;
  }
  const host = browser.document.getElementById('app')!;
  const { createRoot } = await import('react-dom/client');
  const root = createRoot(host);
  const value = () => host.querySelector('output')?.textContent;
  try {
    await React.act(async () => { root.render(<LanguageProvider><Settings /></LanguageProvider>); });
    assert.equal(value(), 'en:English');
    browser.document.cookie = 'tutor_language=id';
    await React.act(async () => { browser.dispatchEvent(new browser.Event('focus')); });
    assert.equal(value(), 'en:English', 'A different saved choice cannot override an explicit URL.');
    await React.act(async () => { updateUrlSearchParams({ lang: 'id', group: 'exam' }); });
    assert.equal(value(), 'id:Indonesia');
    assert.equal(browser.document.documentElement.lang, 'id');
    await React.act(async () => {
      await new Promise<void>((resolve) => { browser.addEventListener('popstate', () => resolve(), { once: true }); browser.history.back(); });
    });
    assert.equal(value(), 'en:English');
    assert.equal(new URL(browser.location.href).searchParams.get('course'), 'MS3103');
    Object.defineProperty(browser, 'localStorage', { configurable: true, get() { throw new Error('Storage denied'); } });
    Object.defineProperty(globalThis, 'localStorage', { configurable: true, get() { throw new Error('Storage denied'); } });
    const historyLength = browser.history.length;
    await React.act(async () => { host.querySelector('button')!.click(); });
    assert.equal(new URL(browser.location.href).searchParams.get('lang'), 'system');
    assert.equal(new URL(browser.location.href).searchParams.get('course'), 'MS3103');
    assert.equal(browser.history.length, historyLength, 'Changing a language preference replaces the current route.');
    await React.act(async () => {
      browser.history.replaceState(null, '', '?lang=en&lang=id&course=MS3103');
      browser.dispatchEvent(new browser.PopStateEvent('popstate'));
    });
    assert.deepEqual(new URL(browser.location.href).searchParams.getAll('lang'), ['system']);
  } finally {
    await React.act(async () => { root.unmount(); });
  }
});
