import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { MessageChannel as NodeMessageChannel } from 'node:worker_threads';
import { act, createElement, useCallback, useState } from 'react';
import { getScene } from '../src/simulations/scenes';

// jsdom resolves its assets at runtime, outside the course test bundle.
const coreRequire = createRequire(resolve('packages/core/package.json'));
const { JSDOM } = coreRequire('jsdom');
const channels = new Set<NodeMessageChannel>();
class TestMessageChannel extends NodeMessageChannel {
  constructor() { super(); channels.add(this); }
}
after(() => { for (const channel of channels) { channel.port1.close(); channel.port2.close(); } });

async function fixture(locale: 'id' | 'en') {
  const dom = new JSDOM('<!doctype html><html><body><div id="app"></div></body></html>', {
    url: `https://gmd.test?lang=${locale}`, pretendToBeVisual: true,
  });
  const browser = dom.window;
  const descriptors = new Map<string, PropertyDescriptor | undefined>();
  const expose = (name: string, value: unknown) => {
    descriptors.set(name, Object.getOwnPropertyDescriptor(globalThis, name));
    Object.defineProperty(globalThis, name, { configurable: true, writable: true, value });
  };
  for (const name of ['window', 'document', 'navigator', 'localStorage', 'Element', 'Node', 'NodeFilter', 'ShadowRoot', 'MutationObserver', 'Event', 'EventTarget', 'CustomEvent', 'MouseEvent', 'KeyboardEvent', 'DOMRect', ...Object.getOwnPropertyNames(browser).filter(name => /^(HTML|SVG).*Element$/.test(name))]) {
    expose(name, name === 'window' ? browser : browser[name]);
  }
  const computedStyle = browser.getComputedStyle.bind(browser);
  // jsdom lacks inline styles on MathML; use the enclosing KaTeX span for the SDK's text walk.
  browser.getComputedStyle = (element: Element) => {
    while (element.namespaceURI === 'http://www.w3.org/1998/Math/MathML' && element.parentElement) element = element.parentElement;
    return computedStyle(element);
  };
  expose('getComputedStyle', browser.getComputedStyle.bind(browser));
  expose('IS_REACT_ACT_ENVIRONMENT', true);
  expose('MessageChannel', TestMessageChannel);
  expose('requestAnimationFrame', browser.requestAnimationFrame.bind(browser));
  expose('cancelAnimationFrame', browser.cancelAnimationFrame.bind(browser));
  expose('ResizeObserver', class { observe() {} unobserve() {} disconnect() {} });
  expose('CSS', { escape: (value: string) => value.replace(/[^a-zA-Z0-9_-]/g, '\\$&') });
  Object.assign(browser.Element.prototype, {
    getAnimations: () => [], scrollIntoView() {}, checkVisibility: () => true,
    getClientRects: () => [new browser.DOMRect(0, 0, 500, 30)],
  });
  Object.defineProperties(browser.HTMLElement.prototype, {
    clientWidth: { configurable: true, get: () => 500 },
    clientHeight: { configurable: true, get: () => 230 },
  });
  browser.HTMLCanvasElement.prototype.getContext = () => ({ measureText: (value: string) => ({ width: value.length * 7 }) });
  browser.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });

  const [{ default: FrequencyPanel }, { LanguageProvider }, { createRoot }, { settle }, runtime] = await Promise.all([
    import('../src/simulations/frequency-panel'),
    import('../../../packages/core/src/i18n/language-provider'),
    import('react-dom/client'),
    import(coreRequire.resolve('@ui-sdk/core/testing')),
    import('../../../packages/core/src/ai/agent-runtime'),
  ]);
  const host = browser.document.getElementById('app') as HTMLElement;
  const scope = `gmd:frequency-panel:${locale}`;
  host.setAttribute('data-tutor-agent-scope', scope);
  const root = createRoot(host);
  const current: Record<string, Record<string, number>> = {};
  const setMinimum: Record<string, (value: number) => void> = {};
  const sceneFor = { forced: getScene('forced'), absorber: getScene('absorber') };
  const title = (name: 'forced' | 'absorber') => sceneFor[name].title[locale === 'id' ? 0 : 1];
  function Harness({ name }: { name: 'forced' | 'absorber' }) {
    const [params, setParams] = useState<Record<string, number>>(name === 'forced' ? { ratio: 2, zeta: .01 } : { ratio: .6 });
    const [minRatio, setMinRatio] = useState(.1);
    const setParam = useCallback((key: string, value: number) => setParams(previous => ({ ...previous, [key]: value })), []);
    current[name] = params;
    setMinimum[name] = setMinRatio;
    return createElement('div', { 'data-fixture-scene': name }, createElement(FrequencyPanel, {
      scene: sceneFor[name], params, setParam, minRatio, maxRatio: 4, title: title(name),
    }));
  }
  await act(async () => {
    root.render(createElement(LanguageProvider, null,
      createElement(Harness, { name: 'forced' }), createElement(Harness, { name: 'absorber' }),
    ));
  });
  runtime.initializeTutorAgent();
  await act(async () => { await settle(); });
  const snapshot = () => runtime.runTutorAgentTool(scope, 'snapshot', {}) as Promise<Array<{ label?: string; disabled?: boolean }>>;
  const press = async (label: string, succeeds = true) => {
    let done = false;
    const operation = runtime.runTutorAgentTool(scope, 'act', { steps: [{ ref: label, action: 'press' }] }).finally(() => { done = true; });
    while (!done) await act(async () => { await new Promise(resolve => setTimeout(resolve, 5)); });
    await act(async () => { await settle(); });
    const result = await operation as { ok: boolean };
    assert.equal(result.ok, succeeds, `${label}: ${JSON.stringify(result)}`);
    return result;
  };
  const text = (name: 'forced' | 'absorber', channel: 'main' | 'absorber', value: 'gain' | 'amplitude' | 'phase') => {
    const cell = host.querySelector(`[data-fixture-scene="${name}"] [data-frequency-channel="${channel}"] [data-frequency-value="${value}"]`);
    assert.ok(cell, `Missing ${name} ${channel} ${value}`);
    return cell.textContent;
  };
  return {
    host, title, snapshot, press, text,
    ratio: (name: 'forced' | 'absorber') => current[name].ratio,
    minimum: async (name: 'forced' | 'absorber', value: number) => {
      await act(async () => { setMinimum[name](value); await settle(); });
    },
    close: async () => {
      try { await act(async () => { root.unmount(); }); }
      finally {
        dom.window.close();
        for (const [name, descriptor] of descriptors) {
          if (descriptor) Object.defineProperty(globalThis, name, descriptor);
          else Reflect.deleteProperty(globalThis, name);
        }
      }
    },
  };
}

test('agents select finite peaks, absorber poles and antiresonance through the real bilingual frequency panel', { timeout: 30000 }, async () => {
  const poles = [-1, 1].map(sign => Math.sqrt((2.2 + sign * Math.sqrt(.84)) / 2));
  for (const locale of ['id', 'en'] as const) {
    const view = await fixture(locale);
    const select = locale === 'id' ? 'Pilih' : 'Select';
    const peakLabel = `${view.title('forced')}: ${select} ${locale === 'id' ? 'puncak' : 'peak'}`;
    const zeroLabel = `${view.title('absorber')}: ${select} ${locale === 'id' ? 'antiresonansi' : 'antiresonance'}`;
    const poleLabel = (number: number) => `${view.title('absorber')}: ${select} ${locale === 'id' ? 'resonansi' : 'resonance'} ${number}`;
    try {
      assert.equal(document.documentElement.lang, locale);
      const entries = await view.snapshot();
      assert.equal(entries.length, 4);
      assert.ok(entries.every(entry => entry.label), 'Every exposed control must have a name');
      for (const label of [peakLabel, zeroLabel, poleLabel(1), poleLabel(2)]) {
        assert.equal(entries.filter(entry => entry.label === label).length, 1, label);
      }

      assert.equal((await view.press(peakLabel)).ok, true);
      const peakRatio = Math.sqrt(1 - 2 * .01 ** 2);
      assert.ok(Math.abs(view.ratio('forced') - peakRatio) < 1e-12, 'The peak button must update the parent ratio');
      assert.equal(view.text('forced', 'main', 'gain'), locale === 'id' ? '50,003' : '50.003');
      assert.equal(view.text('forced', 'main', 'amplitude'), locale === 'id' ? '1,5626' : '1.5626');
      assert.equal(view.text('forced', 'main', 'phase'), locale === 'id' ? '89,427' : '89.427');
      const gainMax = view.host.querySelector('[data-fixture-scene="forced"] [data-gain-max]')?.getAttribute('data-gain-max');
      assert.ok(Number(gainMax) > 50.003, 'The finite peak must fit inside the plot');

      for (let index = 0; index < poles.length; index++) {
        assert.equal((await view.press(poleLabel(index + 1))).ok, true);
        assert.ok(Math.abs(view.ratio('absorber') - poles[index]) < 1e-12, 'Each pole button must select its own coupled frequency');
        for (const channel of ['main', 'absorber'] as const) {
          assert.equal(view.text('absorber', channel, 'gain'), locale === 'id' ? 'tak terbatas' : 'unbounded');
          assert.equal(view.text('absorber', channel, 'amplitude'), locale === 'id' ? 'tak terbatas' : 'unbounded');
          assert.equal(view.text('absorber', channel, 'phase'), locale === 'id' ? 'tak terdefinisi' : 'undefined');
        }
      }

      assert.equal((await view.press(zeroLabel)).ok, true);
      assert.equal(view.ratio('absorber'), 1);
      assert.equal(view.text('absorber', 'main', 'gain'), '0');
      assert.equal(view.text('absorber', 'main', 'amplitude'), '0');
      assert.equal(view.text('absorber', 'main', 'phase'), locale === 'id' ? 'tak terdefinisi' : 'undefined');
      assert.equal(view.text('absorber', 'absorber', 'gain'), '5');
      assert.equal(view.text('absorber', 'absorber', 'amplitude'), locale === 'id' ? '0,125' : '0.125');
      assert.equal(view.text('absorber', 'absorber', 'phase'), '180');

      await view.minimum('forced', 1.1);
      const disabled = (await view.snapshot()).find(entry => entry.label === peakLabel);
      assert.equal(disabled?.disabled, true);
      assert.equal((await view.press(peakLabel, false)).ok, false, 'An agent cannot select a peak outside the permitted ratio range');
      assert.equal(view.ratio('forced'), peakRatio);
    } finally { await view.close(); }
  }
});
