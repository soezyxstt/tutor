import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { MessageChannel as NodeMessageChannel } from 'node:worker_threads';
import { act, createElement, useCallback, useState, type ComponentType } from 'react';
import type { SimulationSpec } from '@tutor/core';
import { course } from '../src/content/course';
import { SimulationContext } from '../src/simulations/context';
import type { Locale, VisualSpec } from '../src/simulations/types';

// Resolve jsdom at runtime: the course test bundler must not bundle its assets.
const coreRequire = createRequire(resolve('packages/core/package.json'));
const { JSDOM } = coreRequire('jsdom');
const channels = new Set<NodeMessageChannel>();
class TestMessageChannel extends NodeMessageChannel {
  constructor() { super(); channels.add(this); }
}
after(() => { for (const channel of channels) { channel.port1.close(); channel.port2.close(); } });
const specs = course.modules.flatMap(module => module.items).flatMap(item => [
  ...(item.simulation ? [item.simulation] : []),
  ...(item.kind === 'problem' ? [...(item.simulations ?? []), ...item.steps.flatMap(step => step.simulation ? [step.simulation] : [])] : []),
]);
const source = (kind: string, predicate: (spec: SimulationSpec) => boolean = () => true) => {
  const spec = specs.find(value => value.data?.visualKind === kind && predicate(value));
  assert.ok(spec, 'Missing source visual: ' + kind);
  return spec;
};
const near = (actual: number, expected: number, label: string) => assert.ok(
  Number.isFinite(actual) && Math.abs(actual - expected) < 1e-9 * Math.max(1, Math.abs(expected)),
  label + ': ' + actual + ' vs ' + expected,
);
type Props = { spec: VisualSpec; locale: Locale; dimension: string };

async function fixture(load: () => Promise<ComponentType<Props>>, spec: SimulationSpec, overrides: Record<string, number> = {}, realStage = false) {
  const dom = new JSDOM('<!doctype html><html><body><div id="app"></div></body></html>', { url: 'https://ipe.test?lang=en', pretendToBeVisual: true });
  const browser = dom.window;
  const descriptors = new Map<string, PropertyDescriptor | undefined>();
  function expose(name: string, value: unknown) {
    descriptors.set(name, Object.getOwnPropertyDescriptor(globalThis, name));
    Object.defineProperty(globalThis, name, { configurable: true, writable: true, value });
  }
  for (const name of ['window', 'document', 'navigator', 'localStorage', 'Element', 'Node', 'NodeFilter', 'ShadowRoot', 'MutationObserver', 'Event', 'EventTarget', 'CustomEvent', 'MouseEvent', 'KeyboardEvent', 'DOMRect', ...Object.getOwnPropertyNames(browser).filter(name => /^(HTML|SVG).*Element$/.test(name))]) {
    expose(name, name === 'window' ? browser : browser[name]);
  }
  expose('getComputedStyle', browser.getComputedStyle.bind(browser));
  expose('IS_REACT_ACT_ENVIRONMENT', true);
  expose('MessageChannel', TestMessageChannel);
  expose('requestAnimationFrame', browser.requestAnimationFrame.bind(browser));
  expose('cancelAnimationFrame', browser.cancelAnimationFrame.bind(browser));
  expose('ResizeObserver', class { observe() {} unobserve() {} disconnect() {} });
  expose('CSS', { escape: (value: string) => value.replace(/[^a-zA-Z0-9_-]/g, '\\$&') });
  Object.assign(browser.Element.prototype, {
    getAnimations: () => [], scrollIntoView() {}, checkVisibility: () => true,
    getClientRects: () => [new browser.DOMRect(0, 0, 300, 30)],
  });
  Object.defineProperties(browser.HTMLElement.prototype, {
    clientWidth: { configurable: true, get: () => 500 },
    clientHeight: { configurable: true, get: () => 210 },
  });
  browser.HTMLCanvasElement.prototype.getContext = () => ({ measureText: (value: string) => ({ width: value.length * 7 }) });
  browser.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
  let now = 0, nextInterval = 0;
  const intervals = new Map<number, () => void>();
  expose('performance', { now: () => now });
  browser.setInterval = (callback: () => void, milliseconds: number) => {
    assert.equal(milliseconds, 100, 'The clock publishes at 10 Hz');
    const id = ++nextInterval;
    intervals.set(id, callback);
    return id;
  };
  browser.clearInterval = (id: number) => { intervals.delete(id); };
  const component = await load();
  const { createRoot } = await import('react-dom/client');
  const host = browser.document.getElementById('app') as HTMLElement;
  const root = createRoot(host);
  const defaults = { ...Object.fromEntries(spec.params.map(parameter => [parameter.key, parameter.defaultValue])), ...overrides, time: 0 };
  let setValue: (key: string, value: number) => void = () => assert.fail('Fixture is not mounted');
  let readValue: (key: string) => number | undefined = () => undefined;
  let restoreStore = () => {};
  let settleControls = async () => {};
  function Harness() {
    const [params, setParams] = useState<Record<string, number>>(defaults);
    const [playing, setPlaying] = useState(false);
    const [resetSignal, setResetSignal] = useState(0);
    const setParam = useCallback((key: string, value: number) => setParams(previous => previous[key] === value ? previous : { ...previous, [key]: value }), []);
    setValue = setParam;
    readValue = key => params[key];
    return createElement('div', { 'data-playing': String(playing), 'data-time-position': params.time },
      createElement('button', { 'data-play': true, onClick: () => setPlaying(true) }, 'Play'),
      createElement('button', { 'data-pause': true, onClick: () => setPlaying(false) }, 'Pause'),
      createElement('button', { 'data-reset': true, onClick: () => { setPlaying(false); setParams(defaults); setResetSignal(value => value + 1); } }, 'Reset'),
      createElement(SimulationContext.Provider, { value: { spec, params, playing, resetSignal, setPlaying, setParam } },
        createElement(component, { spec: { kind: String(spec.data!.visualKind), params: spec.data as VisualSpec['params'], caption: { id: '', en: '' } }, locale: 'en', dimension: '2d' })),
    );
  }
  if (realStage) {
    const { settle } = await import(coreRequire.resolve('@ui-sdk/core/testing'));
    settleControls = async () => { await act(async () => { await settle(); }); };
    const [{ SimulationStage }, { registerSimulation }, { LanguageProvider }, { useTutorStore }, { bindVisual }] = await Promise.all([
      import('../../../packages/core/src/simulation/simulation-stage'),
      import('../../../packages/core/src/simulation/simulation-registry'),
      import('../../../packages/core/src/i18n/language-provider'),
      import('../../../packages/core/src/store/tutor-store'),
      import('../src/simulations/renderer'),
    ]);
    const key = 'ipe:' + spec.id;
    const previous = useTutorStore.getState().simParams;
    useTutorStore.getState().resetSimParams(key, defaults);
    restoreStore = () => useTutorStore.setState({ simParams: previous });
    setValue = (name, value) => useTutorStore.getState().setSimParam(key, name, value);
    readValue = name => useTutorStore.getState().simParams[key]?.[name];
    registerSimulation(spec.type, () => Promise.resolve({ default: bindVisual(component) }));
    await act(async () => { root.render(createElement(LanguageProvider, null, createElement(SimulationStage, { courseSlug: 'ipe', spec }))); });
    await settleControls();
  } else {
    await act(async () => { root.render(createElement(Harness)); });
  }
  const element = (selector: string) => {
    const result = host.querySelector(selector);
    assert.ok(result, 'Missing DOM element: ' + selector);
    return result;
  };
  const number = (selector: string, attribute: string) => {
    const raw = element(selector).getAttribute(attribute);
    assert.notEqual(raw, null, 'Missing attribute: ' + attribute);
    return Number(raw);
  };
  return {
    host, element, number, read: (key: string) => readValue(key),
    settle: () => settleControls(),
    playing: () => realStage ? [...host.querySelectorAll('button')].some(button => button.getAttribute('aria-label') === spec.title + ': Pause simulation') : element('[data-playing]').getAttribute('data-playing') === 'true',
    time: () => number('[data-model]', 'data-time'),
    click: async (name: 'play' | 'pause' | 'reset') => {
      const label = spec.title + ': ' + ({ play: 'Play simulation', pause: 'Pause simulation', reset: 'Reset simulation parameters' }[name]);
      const button = realStage ? [...host.querySelectorAll('button')].find(value => value.getAttribute('aria-label') === label) : element('[data-' + name + ']');
      assert.ok(button, 'Missing actual control: ' + label);
      await act(async () => { (button as HTMLElement).click(); });
      await settleControls();
    },
    key: async (target: Element, key: string) => { await act(async () => { (target as HTMLElement).focus(); target.dispatchEvent(new browser.KeyboardEvent('keydown', { key, bubbles: true })); }); await settleControls(); },
    set: async (key: string, value: number) => { await act(async () => { setValue(key, value); }); await settleControls(); },
    advance: async (ticks: number) => {
      for (let tick = 0; tick < ticks; tick++) {
        await act(async () => { now += 100; for (const callback of [...intervals.values()]) callback(); });
      }
      await settleControls();
    },
    close: async () => {
      try {
        await act(async () => { root.unmount(); });
        restoreStore();
        assert.equal(intervals.size, 0, 'Unmount must remove every playback interval');
      } finally {
        dom.window.close();
        for (const [name, descriptor] of descriptors) {
          if (descriptor) Object.defineProperty(globalThis, name, descriptor);
          else Reflect.deleteProperty(globalThis, name);
        }
      }
    },
  };
}

test('an agent can switch the instrument plot range and reset restores the full view', async () => {
  const spec = source('dynamics', value => value.id === '2024-uas-q3-visual');
  const view = await fixture(async () => (await import('../src/simulations/dynamics')).DynamicsVisual, spec, { frequency: 20, damping: 0.01 }, true);
  const scope = 'ipe:frequency-plot';
  view.host.setAttribute('data-tutor-agent-scope', scope);
  const { initializeTutorAgent, runTutorAgentTool } = await import('../../../packages/core/src/ai/agent-runtime');
  initializeTutorAgent();
  async function press(label: string) {
    let done = false;
    const operation = runTutorAgentTool(scope, 'act', { steps: [{ ref: label, action: 'press' }] }).finally(() => { done = true; });
    while (!done) await act(async () => { await new Promise(resolve => setTimeout(resolve, 5)); });
    const result = await operation as { ok: boolean };
    assert.equal(result.ok, true);
    await view.settle();
  }
  try {
    const fullLabel = spec.title + ': Show full response';
    const detailLabel = spec.title + ': Show measurement tolerance';
    const entries = await runTutorAgentTool(scope, 'snapshot', {}) as { label?: string }[];
    assert.ok(entries.every(entry => entry.label), 'Every exposed control must have a name');
    for (const label of [fullLabel, detailLabel]) assert.equal(entries.filter(entry => entry.label === label).length, 1, label);
    const model = '[data-model="second-order-frequency"]';
    assert.equal(view.element(model).getAttribute('data-response-view'), 'full');
    near(view.number(model, 'data-gain'), 50, 'Actual low-damping gain');
    assert.ok(view.number(model, 'data-response-y-max') > 50);
    await press(detailLabel);
    assert.equal(view.element(model).getAttribute('data-response-view'), 'tolerance');
    assert.equal(view.element(model).getAttribute('data-response-cropped'), 'true');
    near(view.number(model, 'data-gain'), 50, 'Changing view preserves the physical gain');
    assert.match(view.element('[data-response-range-note]').textContent ?? '', /selected point at 20 Hz lies outside/);
    assert.equal(view.element(`button[aria-label="${detailLabel}"]`).getAttribute('aria-pressed'), 'true');
    await press(fullLabel);
    assert.equal(view.element(model).getAttribute('data-response-view'), 'full');
    await press(detailLabel);
    await view.click('reset');
    assert.equal(view.element(model).getAttribute('data-response-view'), 'full');
    assert.equal(view.element(`button[aria-label="${fullLabel}"]`).getAttribute('aria-pressed'), 'true');
    await view.set('damping', 0);
    await view.set('frequency', 20);
    assert.equal(view.number(model, 'data-gain'), Infinity);
    assert.match(view.element('[data-response-range-note]').textContent ?? '', /unbounded at 20 Hz/);
    assert.equal(view.host.querySelector('[data-harmonic-playback]'), null);
  } finally { await view.close(); }
});

test('resolver DOM rotates on play, holds on pause, resumes, seeks, and resets without a clock leak', async () => {
  const view = await fixture(async () => (await import('../src/simulations/position')).PositionVisual, source('resolver'), { angle: 30, angularSpeed: 30 });
  try {
    const selector = '[data-model="resolver-motion"]';
    const arm = 'svg line[stroke-width="7"]';
    const initialX = view.number(arm, 'x2');
    await view.advance(5);
    near(view.time(), 0, 'Initial paused time');
    await view.click('play');
    await view.advance(10);
    assert.equal(view.playing(), true, 'Own telemetry must not pause playback');
    near(view.time(), 1, 'One second of motion');
    near(view.number(selector, 'data-angle'), 60, 'Source angle plus illustrative angular speed');
    near(view.number(arm, 'x2'), 161, 'Rotor endpoint follows cos(60 degrees)');
    assert.notEqual(view.number(arm, 'x2'), initialX);
    await view.click('pause');
    await view.advance(8);
    near(view.time(), 1, 'Pause holds physical time');
    near(view.number(arm, 'x2'), 161, 'Pause holds the visible rotor');
    await view.click('play');
    await view.advance(5);
    near(view.time(), 1.5, 'Resume continues without a jump');
    near(view.number(selector, 'data-angle'), 75, 'Rotor after resume');
    await view.set('time', 50);
    assert.equal(view.playing(), false, 'Manual seek pauses playback');
    near(view.time(), 12, 'Halfway through two revolutions');
    await view.set('angle', 90);
    near(view.time(), 0, 'Changing a physical parameter resets elapsed time');
    near(view.number(arm, 'x2'), 125, 'The paused drawing immediately reflects the new angle');
    await view.click('reset');
    near(view.time(), 0, 'Reset time');
    near(view.number(selector, 'data-angle'), 30, 'Reset returns to the initial angle');
    near(view.number('[data-time-position]', 'data-time-position'), 0, 'Shared slider resets too');
  } finally { await view.close(); }
});

test('encoder DOM rotates the code disk beneath a fixed reader and wraps the digital code', async () => {
  const spec = source('encoder', value => !['quadrature', 'incremental'].includes(String(value.data?.mode ?? 'absolute')));
  const view = await fixture(async () => (await import('../src/simulations/position')).PositionVisual, spec, { angle: 359, angularSpeed: 30, bits: 4 });
  try {
    const selector = '[data-model="encoder-motion"]';
    const disk = () => view.element('[data-encoder-disk]').getAttribute('transform');
    const reader = () => view.element('[data-encoder-reader]').outerHTML;
    const fixedReader = reader();
    assert.equal(disk(), 'rotate(-359,126,112)');
    assert.equal(view.number(selector, 'data-code'), 15);
    assert.equal(view.element('[data-encoder-disk] > g').getAttribute('transform'), 'translate(0,224) scale(1,-1)');
    await view.click('play');
    await view.advance(1);
    near(view.number(selector, 'data-angle'), 2, 'The disk passes through 360 degrees');
    assert.equal(view.number(selector, 'data-code'), 0, 'The four-bit position code wraps to zero');
    assert.equal(disk(), 'rotate(-2,126,112)', 'The code pattern rotates with the angle');
    assert.equal(reader(), fixedReader, 'The reader stays fixed while the disk rotates');
    await view.click('pause');
    await view.advance(8);
    assert.equal(disk(), 'rotate(-2,126,112)', 'Pause holds the whole code disk');
    assert.equal(reader(), fixedReader);
    await view.click('play');
    await view.advance(9);
    near(view.number(selector, 'data-angle'), 29, 'Resume continues the disk rotation');
    assert.equal(view.number(selector, 'data-code'), 1, 'Code matches floor(angle / 360 times 16)');
    assert.equal(reader(), fixedReader);
    await view.set('time', 50);
    assert.equal(view.playing(), false);
    near(view.number(selector, 'data-angle'), 359, 'Two-revolution seek preserves the source angle');
    await view.click('reset');
    assert.equal(disk(), 'rotate(-359,126,112)');
    assert.equal(view.number(selector, 'data-code'), 15);
    assert.equal(reader(), fixedReader, 'Reset does not move the reader');
  } finally { await view.close(); }
});

test('flow DOM moves visible particles, pauses them, and responds to pressure while paused', async () => {
  const spec = source('venturi');
  const initialPressure = spec.params.find(parameter => parameter.key === 'pressure')!.defaultValue;
  const view = await fixture(async () => (await import('../src/simulations/flow')).FlowVisual, spec);
  try {
    const selector = '[data-model="flow"]', particle = '[data-flow-particle="0:0"]';
    const initialX = view.number(particle, 'cx');
    const discharge = view.number(selector, 'data-flow-discharge');
    const speed = view.number(selector, 'data-flow-speed');
    await view.click('play');
    await view.advance(10);
    near(view.time(), speed, 'Flow physical time uses the disclosed display scale');
    assert.notEqual(view.number(particle, 'cx'), initialX, 'A particle visibly moves along the pipe');
    assert.equal(view.playing(), true);
    await view.click('pause');
    const stoppedX = view.number(particle, 'cx');
    await view.advance(6);
    near(view.number(particle, 'cx'), stoppedX, 'Pause holds the particle');
    await view.click('play');
    await view.advance(3);
    near(view.time(), 1.3 * speed, 'Resume continues flow');
    await view.set('time', 50);
    assert.equal(view.playing(), false);
    near(view.time(), 6 * speed, 'Seek reaches half of the 12-second display run');
    await view.set('pressure', 4 * initialPressure);
    near(view.time(), 0, 'Pressure change resets elapsed time');
    near(view.number(selector, 'data-flow-discharge'), 2 * discharge, 'Fourfold pressure doubles flow at fixed geometry');
    near(view.number(particle, 'cx'), initialX, 'Paused parameter change returns particles to their initial positions');
    await view.click('reset');
    near(view.number(selector, 'data-flow-discharge'), discharge, 'Reset restores source pressure');
    near(view.time(), 0, 'Reset restores time');
  } finally { await view.close(); }
});

test('LVDT DOM moves the core and voltage together and honors paused position edits', async () => {
  const spec = source('lvdt', value => typeof value.data?.range === 'number' && typeof value.data?.sensitivity === 'number');
  const range = Number(spec.data!.range), sensitivity = Number(spec.data!.sensitivity);
  const view = await fixture(async () => (await import('../src/simulations/position')).PositionVisual, spec, { position: 0, driveFrequency: 0.25 });
  try {
    const selector = '[data-model="lvdt-motion"]', core = 'svg rect[width="170"]';
    near(view.number(core, 'x'), 165, 'Centered core');
    await view.click('play');
    await view.advance(10);
    near(view.number(selector, 'data-position'), range, 'One second is a quarter cycle');
    near(view.number(selector, 'data-output'), sensitivity * range, 'Voltage follows the same displacement');
    near(view.number(core, 'x'), 225, 'Core reaches the positive end of its linear range');
    await view.click('pause');
    await view.advance(5);
    near(view.number(core, 'x'), 225, 'Paused core stays still');
    await view.click('play');
    await view.advance(5);
    near(view.number(selector, 'data-position'), range / Math.SQRT2, 'Core returns after the turning point');
    await view.set('time', 50);
    assert.equal(view.playing(), false);
    near(view.time(), 4, 'Seek reaches the end of the first cycle');
    await view.set('position', range / 5);
    near(view.time(), 0, 'Position edit resets phase time');
    near(view.number(selector, 'data-output'), sensitivity * range / 5, 'Paused output changes immediately');
    near(view.number(core, 'x'), 177, 'Paused SVG core follows the edited initial position');
    await view.click('reset');
    near(view.number(core, 'x'), 165, 'Reset restores the centered core');
    near(view.number(selector, 'data-output'), 0, 'Reset voltage');
  } finally { await view.close(); }
});

test('ultrasound DOM reaches the surface halfway, returns, pauses, seeks, and restarts after completion', async () => {
  const spec = source('ultrasonic');
  const emptyTime = Number(spec.data!.tEmpty ?? 0.2);
  const flightTime = emptyTime / 2;
  const view = await fixture(async () => (await import('../src/simulations/position')).UltrasonicVisual, spec, { flightTime });
  try {
    const selector = '[data-model="ultrasonic-pulse"]', pulse = '[data-ultrasonic-pulse]';
    near(view.number(pulse, 'cy'), 45, 'Pulse begins at the sensor');
    await view.click('play');
    await view.advance(10);
    near(view.time(), flightTime / 4, 'One display second is a quarter of the round trip');
    near(view.number(selector, 'data-pulse-depth'), 0.5, 'Pulse is halfway down');
    near(view.number(pulse, 'cy'), 88.75, 'The visible pulse follows the computed depth');
    await view.click('pause');
    await view.advance(5);
    near(view.number(pulse, 'cy'), 88.75, 'Pause holds the visible pulse');
    await view.click('play');
    await view.advance(5);
    near(view.number(selector, 'data-pulse-depth'), 0.75, 'Resume advances along the outgoing path');
    await view.set('time', 50);
    assert.equal(view.playing(), false);
    near(view.number(selector, 'data-pulse-depth'), 1, 'Half round-trip time reaches the liquid surface');
    assert.equal(view.element(selector).getAttribute('data-pulse-returning'), 'true');
    await view.set('flightTime', emptyTime / 4);
    near(view.time(), 0, 'Flight-time change resets the pulse');
    near(view.number(pulse, 'cy'), 45, 'Pulse returns to the sensor when its path changes');
    await view.click('reset');
    await view.click('play');
    await view.advance(42);
    near(view.time(), flightTime, 'The pulse completes the actual round-trip time');
    assert.equal(view.playing(), false, 'Playback stops at the end');
    near(view.number(selector, 'data-pulse-depth'), 0, 'Pulse returns to the sensor');
    await view.click('play');
    near(view.time(), 0, 'Play after completion restarts from zero');
    await view.advance(1);
    assert.ok(view.time() > 0, 'Restart advances again');
    await view.set('flightTime', 0);
    await view.click('play');
    await view.advance(4);
    near(view.time(), 0, 'Zero travel distance must not invent a nonzero flight duration');
    near(view.number(pulse, 'cy'), 45, 'At zero distance the echo stays at the sensor');
    assert.equal(view.playing(), false, 'The zero-distance case has no interval of flight to animate');
  } finally { await view.close(); }
});

test('real SimulationStage agent controls drive the registered resolver through the shared store', async () => {
  const spec = source('resolver');
  const initialAngle = spec.params.find(parameter => parameter.key === 'angle')!.defaultValue;
  const angularSpeed = spec.params.find(parameter => parameter.key === 'angularSpeed')!.defaultValue;
  const timeParameter = spec.params.find(parameter => parameter.key === 'time');
  assert.ok(timeParameter, 'The actual course spec must expose its time cursor');
  assert.equal(spec.defaultPlaying, false);
  const duration = 720 / angularSpeed;
  const view = await fixture(async () => (await import('../src/simulations/position')).PositionVisual, spec, {}, true);
  try {
    const model = '[data-model="resolver-motion"]';
    assert.equal(view.element('figure').getAttribute('data-playback'), 'animated');
    assert.ok(view.host.querySelector('button[data-tutor-agent-control]'), 'The actual AgentButton must be mounted');
    const slider = () => {
      const element = [...view.host.querySelectorAll('[role="slider"]')].find(value => value.getAttribute('aria-label') === spec.title + ': ' + timeParameter.label);
      assert.ok(element, 'The actual time AgentSlider must be mounted');
      return element;
    };
    slider();
    await view.advance(2);
    near(view.time(), 0, 'The real stage begins paused');
    await view.click('play');
    await view.advance(10);
    near(view.time(), 1, 'The real Play button advances the renderer clock');
    near(view.number(model, 'data-angle'), (initialAngle + angularSpeed) % 360, 'The registered resolver visibly rotates');
    near(view.read('time')!, 100 / duration, 'Clock telemetry reaches the shared store');
    assert.equal(slider().tagName, 'INPUT', 'The slider uses native range semantics');
    near(Number((slider() as HTMLInputElement).value), 100 / duration, 'The shared slider displays the current position');
    assert.equal(slider().getAttribute('aria-valuetext'), '4.167', 'The spoken value follows the native input');
    assert.equal(view.playing(), true, 'Store telemetry must not pause the actual stage');
    await view.click('pause');
    await view.advance(5);
    near(view.time(), 1, 'The actual Pause button holds time');
    await view.click('play');
    await view.advance(2);
    near(view.time(), 1.2, 'The actual Play button resumes');
    await view.set('time', 50);
    near(view.time(), duration / 2, 'External shared-store seek reaches the renderer');
    assert.equal(view.playing(), false, 'A seek updates the real stage to paused');
    await view.key(slider(), 'Home');
    near(view.time(), 0, 'Keyboard Home on the actual AgentSlider seeks to the start');
    near(view.read('time')!, 0, 'The slider writes the same shared store');
    await view.set('angle', 90);
    near(view.number('svg line[stroke-width="7"]', 'x2'), 125, 'A paused store edit updates the SVG');
    await view.click('reset');
    near(view.number(model, 'data-angle'), initialAngle, 'The actual Reset button restores source defaults');
    near(view.read('time')!, 0, 'The actual Reset button also resets the shared time cursor');
    await view.set('time', 100);
    near(view.time(), duration, 'A saved endpoint can be restored');
    await view.click('play');
    await view.advance(1);
    near(view.time(), 0.1, 'One Play click at a restored endpoint restarts the clock');
    assert.equal(view.playing(), true, 'Restart must not require a second Play click');
  } finally { await view.close(); }
});
