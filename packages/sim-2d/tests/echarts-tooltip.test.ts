import assert from 'node:assert/strict';
import test from 'node:test';
import { MessageChannel as NodeMessageChannel } from 'node:worker_threads';
import { JSDOM } from 'jsdom';

test('real SVG labels and tooltips preserve numeric meaning with compact localized axes', async () => {
  const dom = new JSDOM('<!doctype html><html><head></head><body><div id="app"></div></body></html>', { pretendToBeVisual: true });
  const browser = dom.window;
  const descriptors = new Map<string, PropertyDescriptor | undefined>();
  const channels = new Set<NodeMessageChannel>();
  class TestMessageChannel extends NodeMessageChannel {
    constructor() { super(); channels.add(this); }
  }
  function expose(name: string, value: unknown) {
    descriptors.set(name, Object.getOwnPropertyDescriptor(globalThis, name));
    Object.defineProperty(globalThis, name, { configurable: true, writable: true, value });
  }
  for (const name of ['window', 'document', 'navigator', 'Node', 'NodeFilter', 'Element', 'MutationObserver', 'Event', 'MouseEvent', 'DOMRect', ...Object.getOwnPropertyNames(browser).filter(name => /^(HTML|SVG).*Element$/.test(name))]) {
    expose(name, name === 'window' ? browser : browser[name]);
  }
  expose('getComputedStyle', browser.getComputedStyle.bind(browser));
  expose('requestAnimationFrame', browser.requestAnimationFrame.bind(browser));
  expose('cancelAnimationFrame', browser.cancelAnimationFrame.bind(browser));
  expose('MessageChannel', TestMessageChannel);
  expose('IS_REACT_ACT_ENVIRONMENT', true);
  expose('ResizeObserver', class { observe() {} unobserve() {} disconnect() {} });
  Object.defineProperties(browser.HTMLElement.prototype, {
    clientWidth: { configurable: true, get: () => 500 },
    clientHeight: { configurable: true, get: () => 300 },
  });
  browser.HTMLCanvasElement.prototype.getContext = () => ({ measureText: (value: string) => ({ width: value.length * 7 }) });
  browser.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
  const React = await import('react');
  const { createRoot } = await import('react-dom/client');
  const { EngineeringPlot } = await import('../src/echarts-plot');
  const { getInstanceByDom } = await import('echarts/core');
  const host = browser.document.getElementById('app')!;
  const root = createRoot(host);
  const series = [
    { name: 'NaN gap', data: [[0, 1], [1, NaN], [2, 1]] },
    { name: 'Infinite gap', data: [[0, 1], [1, Infinity], [2, 1]] },
    { name: 'Finite', data: [[0, 0.5], [1, 0.5], [2, 0.5]] },
    { name: 'Zero', data: [[0, 0], [1, 0], [2, 0]] },
    { name: 'Small', data: [[0, 1e-8], [1, 1.23456e-8], [2, 1e-8]] },
  ];
  try {
    for (const locale of ['id', 'en'] as const) {
      await React.act(async () => {
        root.render(React.createElement(EngineeringPlot, { series, locale, xLabel: 'f (Hz)', yLabel: 'M', xMin: 0, xMax: 2, yMin: 0, yMax: 2 }));
      });
      const surface = host.querySelector('[_echarts_instance_]') as HTMLElement;
      assert.ok(surface);
      const chart = getInstanceByDom(surface)!;
      assert.ok(chart);
      const original = (chart.getOption().tooltip as Array<{ formatter: (entries: unknown) => string }>)[0].formatter;
      let html = '';
      let rows: Array<{ value: Array<number | null> }> = [];
      chart.setOption({ tooltip: { formatter: (entries: typeof rows) => {
        rows = entries;
        html = original(entries);
        return html;
      } } });
      const [x, y] = chart.convertToPixel({ seriesIndex: 0 }, [1, 1]);
      chart.dispatchAction({ type: 'hideTip' });
      chart.dispatchAction({ type: 'updateAxisPointer', currTrigger: 'mousemove', x, y });
      await new Promise(resolve => setTimeout(resolve, 30));
      assert.equal(rows.length, 5, 'An axis hover must include the finite and missing series together');
      assert.deepEqual(rows[0].value, [1, null]);
      assert.deepEqual(rows[1].value, [1, null]);
      for (const name of ['NaN gap', 'Infinite gap']) {
        assert.ok(html.includes(`<div>${name}: ${locale === 'id' ? 'Tak terdefinisi' : 'Undefined'}</div>`), html);
        assert.ok(!html.includes(`<div>${name}: 0</div>`), html);
      }
      assert.ok(html.includes(`<div>Finite: ${locale === 'id' ? '0,5' : '0.5'}</div>`), html);
      assert.ok(html.includes('<div>Zero: 0</div>'), html);
      assert.ok(html.includes(`<div>Small: ${locale === 'id' ? '0,000000012346' : '0.000000012346'}</div>`), html);

      for (const bounds of [
        { xMax: 1.1340000000000001, yMin: 0, yMax: 89.65609195681854, labels: locale === 'id' ? ['1,134', '89,656'] : ['1.134', '89.656'] },
        { xMax: 9.87654e7, yMin: -3.45678e-8, yMax: 0, labels: locale === 'id' ? ['9,88E7', '-3,46E-8'] : ['9.88E7', '-3.46E-8'] },
      ]) {
        const data = [[0, bounds.yMin], [bounds.xMax, bounds.yMax]];
        await React.act(async () => {
          root.render(React.createElement(EngineeringPlot, {
            series: [{ name: 'Endpoints', data }], locale, xLabel: 'f (Hz)', yLabel: 'M',
            xMin: 0, xMax: bounds.xMax, yMin: bounds.yMin, yMax: bounds.yMax,
          }));
        });
        chart.resize({ width: 320, height: 300 });
        const labels = [...surface.querySelectorAll('svg text')].map(label => label.textContent);
        for (const expected of ['0', ...bounds.labels]) assert.ok(labels.includes(expected), JSON.stringify({ expected, labels }));
        assert.ok(!labels.includes('1.1340000000000001'));
        assert.ok(!labels.includes('89.65609195681854'));
        const option = chart.getOption();
        assert.equal((option.xAxis as Array<{ max: number }>)[0].max, bounds.xMax);
        assert.equal((option.yAxis as Array<{ min: number; max: number }>)[0].min, bounds.yMin);
        assert.equal((option.yAxis as Array<{ min: number; max: number }>)[0].max, bounds.yMax);
        assert.deepEqual((option.series as Array<{ data: number[][] }>)[0].data, data);
      }
    }
  } finally {
    await React.act(async () => { root.unmount(); });
    dom.window.close();
    for (const channel of channels) { channel.port1.close(); channel.port2.close(); }
    for (const [name, descriptor] of descriptors) {
      if (descriptor) Object.defineProperty(globalThis, name, descriptor);
      else Reflect.deleteProperty(globalThis, name);
    }
  }
});
