import assert from 'node:assert/strict';
import test from 'node:test';
import { MessageChannel as NodeMessageChannel } from 'node:worker_threads';
import { JSDOM } from 'jsdom';
import fixture from './fixtures/inline-ai-stream.json';

// Replay the two declarative tool outputs and the long partial answer observed
// during GMD browser QA. No provider, credentials, or network calls are used.
test('stream presentation batches work without losing tool results, text, or lifecycle control', async t => {
  const dom = new JSDOM('<!doctype html><html><body><div id="app"></div></body></html>', {
    url: 'https://tutor.example/?lang=id', pretendToBeVisual: true,
  });
  const browser = dom.window;
  const channels = new Set<NodeMessageChannel>();
  class TestMessageChannel extends NodeMessageChannel {
    constructor() { super(); channels.add(this); }
  }
  Object.defineProperty(globalThis, 'MessageChannel', { configurable: true, value: TestMessageChannel });
  for (const name of ['window', 'document', 'navigator', 'localStorage', 'Node', 'NodeFilter', 'Element', 'ShadowRoot', 'MutationObserver', 'Event', 'EventTarget', 'CustomEvent', 'KeyboardEvent', 'MouseEvent', 'PointerEvent', 'DOMRect', 'getComputedStyle', 'requestAnimationFrame', 'cancelAnimationFrame', ...Object.getOwnPropertyNames(browser).filter(name => /^(HTML|SVG).*Element$/.test(name))]) {
    const value = name === 'window' ? browser : browser[name as keyof typeof browser];
    Object.defineProperty(globalThis, name, {
      configurable: true, writable: true,
      value: typeof value === 'function' && ['getComputedStyle', 'requestAnimationFrame', 'cancelAnimationFrame'].includes(name) ? value.bind(browser) : value,
    });
  }
  Object.assign(globalThis, {
    IS_REACT_ACT_ENVIRONMENT: true,
    ResizeObserver: class { observe() {} unobserve() {} disconnect() {} },
    CSS: { escape: (value: string) => value.replace(/[^a-zA-Z0-9_-]/g, '\\$&') },
  });
  Object.assign(browser.Element.prototype, { getAnimations: () => [], scrollIntoView() {}, checkVisibility: () => true });
  browser.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} }) as unknown as MediaQueryList;
  const originalFetch = globalThis.fetch;
  const originalTimeout = globalThis.setTimeout;
  const originalInterval = globalThis.setInterval;
  const timers = new Set<ReturnType<typeof setTimeout>>();
  globalThis.setTimeout = ((...args: Parameters<typeof setTimeout>) => {
    const timer = originalTimeout(...args); timers.add(timer); return timer;
  }) as typeof setTimeout;
  globalThis.setInterval = ((...args: Parameters<typeof setInterval>) => {
    const timer = originalInterval(...args); timers.add(timer); return timer;
  }) as typeof setInterval;
  t.after(() => {
    dom.window.close();
    for (const timer of timers) { clearTimeout(timer); clearInterval(timer); }
    for (const channel of channels) { channel.port1.close(); channel.port2.close(); }
    globalThis.fetch = originalFetch;
    globalThis.setTimeout = originalTimeout;
    globalThis.setInterval = originalInterval;
  });

  const React = await import('react');
  const { createRoot } = await import('react-dom/client');
  const { MotionConfig } = await import('motion/react');
  const { LanguageProvider } = await import('../src/i18n/language-provider');
  const { InlineAiThread } = await import('../src/ai/inline-ai-thread');
  const { useStreamDisplay } = await import('../src/ai/use-stream-display');
  const { useTutorStore } = await import('../src/store/tutor-store');
  const { formatDataStreamPart } = await import('ai');
  const sleep = (ms: number) => new Promise(resolve => originalTimeout(resolve, ms));
  const host = browser.document.getElementById('app')!;
  const waitFor = async (condition: () => boolean, label: string) => {
    for (let attempt = 0; attempt < 100; attempt++) {
      if (condition()) return;
      await React.act(async () => { await sleep(10); });
    }
    assert.ok(condition(), label);
  };

  await t.test('a burst updates the display in batches and completion/reset flush immediately', async () => {
    const seen: number[] = [];
    function Probe({ value, streaming }: { value: number; streaming: boolean }) {
      const display = useStreamDisplay(value, streaming);
      React.useEffect(() => { seen.push(display); }, [display]);
      return <output>{display}</output>;
    }
    const root = createRoot(host);
    try {
      await React.act(async () => { root.render(<React.StrictMode><Probe value={0} streaming /></React.StrictMode>); });
      for (let value = 1; value <= 30; value++) {
        await React.act(async () => { root.render(<React.StrictMode><Probe value={value} streaming /></React.StrictMode>); });
      }
      assert.ok(seen.length < 15, `The display followed ${seen.length} of 30 rapid SDK updates.`);
      await React.act(async () => { await sleep(125); });
      assert.equal(host.textContent, '30', 'The most recent chunk must reach the next display frame.');
      await React.act(async () => { root.render(<React.StrictMode><Probe value={31} streaming /></React.StrictMode>); });
      await React.act(async () => { root.render(<React.StrictMode><Probe value={32} streaming={false} /></React.StrictMode>); });
      assert.equal(host.textContent, '32', 'Completion must show the final value without waiting for a frame.');
      await React.act(async () => { root.render(<React.StrictMode><Probe value={33} streaming /></React.StrictMode>); });
      await React.act(async () => { root.render(<React.StrictMode><Probe value={0} streaming={false} /></React.StrictMode>); });
      await React.act(async () => { await sleep(125); });
      assert.equal(host.textContent, '0', 'A pending frame must not restore text after reset.');
    } finally { await React.act(async () => { root.unmount(); }); }
  });

  type Request = { body: { messages: { parts?: { type: string; toolInvocation?: { toolName: string; state: string; result?: unknown } }[] }[] }; signal?: AbortSignal; controller: ReadableStreamDefaultController<Uint8Array> };
  for (const ending of ['complete', 'error', 'stop', 'navigate', 'unmount'] as const) {
    await t.test(`two tools followed by long text retain control on ${ending}`, async () => {
      const requests: Request[] = [];
      globalThis.fetch = async (_url, options) => {
        let controller!: ReadableStreamDefaultController<Uint8Array>;
        const body = new ReadableStream<Uint8Array>({ start(value) { controller = value; } });
        const signal = options?.signal ?? undefined;
        signal?.addEventListener('abort', () => {
          try { controller.error(new DOMException('The request was stopped.', 'AbortError')); } catch { /* Stream already closed. */ }
        }, { once: true });
        requests.push({ body: JSON.parse(String(options?.body)), signal, controller });
        return new Response(body, { headers: { 'content-type': 'text/plain; charset=utf-8', 'x-vercel-ai-data-stream': 'v1' } });
      };
      const itemKey = `gmd:stream-${ending}`, anchorId = `${itemKey}:statement`;
      const root = createRoot(host);
      let mounted = true;
      const encoder = new TextEncoder();
      const enqueue = async (request: Request, value: string) => {
        await React.act(async () => { request.controller.enqueue(encoder.encode(value)); });
      };
      try {
        await React.act(async () => {
          root.render(<LanguageProvider><MotionConfig reducedMotion="always"><div data-tutor-agent-scope={itemKey}>
            <InlineAiThread anchorId={anchorId} anchorLabel="Soal" courseSlug="gmd" itemKey={itemKey} itemTitle="Rotor tak seimbang" />
          </div></MotionConfig></LanguageProvider>);
        });
        await React.act(async () => { useTutorStore.getState().openInlineAi(anchorId, { draftPrompt: 'Jelaskan model dan simbol pada soal.' }); });
        await waitFor(() => requests.length === 1, 'The draft must submit exactly once.');
        // Both calls arrive in one burst. A display throttle must not delay the
        // actual tool results used by useChat's automatic continuation.
        await enqueue(requests[0], fixture.tools.map((call, index) => formatDataStreamPart('tool_call', { toolCallId: `tool-${index}`, ...call })).join(''));
        await React.act(async () => {
          requests[0].controller.enqueue(encoder.encode(formatDataStreamPart('finish_message', { finishReason: 'tool-calls', usage: { promptTokens: 1, completionTokens: 1 } })));
          requests[0].controller.close();
        });
        await waitFor(() => requests.length === 2, 'Completed tools must start one continuation.');
        const tools = requests[1].body.messages.flatMap(message => message.parts ?? []).filter(part => part.type === 'tool-invocation').map(part => part.toolInvocation!);
        assert.deepEqual(tools.map(tool => [tool.toolName, tool.state]), [['showFormulaBreakdown', 'result'], ['showStepDerivation', 'result']]);
        assert.ok(tools.every(tool => tool.result), 'The next request must include both actual tool results.');

        const marker = `AKHIR TEKS ${ending}`;
        const answer = `${fixture.answer}\n\n${marker}`;
        for (let offset = 0; offset < answer.length; offset += 211) await enqueue(requests[1], formatDataStreamPart('text', answer.slice(offset, offset + 211)));

        if (ending === 'complete') {
          await React.act(async () => {
            requests[1].controller.enqueue(encoder.encode(formatDataStreamPart('finish_message', { finishReason: 'stop', usage: { promptTokens: 1, completionTokens: 1 } })));
            requests[1].controller.close();
          });
        } else if (ending === 'error') {
          await React.act(async () => { requests[1].controller.error(new Error('Stream interrupted after partial text.')); });
        } else if (ending === 'stop') {
          const stop = host.querySelector<HTMLButtonElement>('[aria-label="Hentikan jawaban"]');
          assert.ok(stop);
          await React.act(async () => { stop.click(); });
          assert.equal(requests[1].signal?.aborted, true, 'Stop must cancel the actual request.');
        } else if (ending === 'navigate') {
          await React.act(async () => {
            root.render(<LanguageProvider><MotionConfig reducedMotion="always"><div data-tutor-agent-scope="gmd:next-lesson">
              <InlineAiThread anchorId="gmd:next-lesson:statement" anchorLabel="Soal" courseSlug="gmd" itemKey="gmd:next-lesson" itemTitle="Soal berikutnya" />
            </div></MotionConfig></LanguageProvider>);
          });
          assert.equal(requests[1].signal?.aborted, true, 'Changing lessons must cancel the previous anchor request.');
          await waitFor(() => !host.querySelector(`[data-inline-ai="${anchorId}"]`), 'The previous lesson thread must leave the new lesson.');
          assert.equal(requests.length, 2, 'Navigation must not restart the previous prompt.');
          return;
        } else {
          await React.act(async () => { root.unmount(); });
          mounted = false;
          assert.equal(requests[1].signal?.aborted, true, 'Leaving the lesson must cancel the active request.');
          await sleep(125);
          assert.equal(host.textContent, '');
          return;
        }
        await waitFor(() => !host.querySelector('[aria-label="Hentikan jawaban"]'), 'The stream must leave the busy state.');
        assert.ok(host.textContent?.includes(marker), 'Keep the last received text on completion, error, or stop.');
        for (const tool of fixture.tools) assert.ok(host.textContent?.includes(tool.args.title), 'Retain both tool explanations.');
        assert.equal(host.querySelector('.katex-error, [data-math-error]'), null);
        assert.ok(host.querySelectorAll('math').length > 25, 'The long answer and tools must render real mathematical content.');
        assert.equal(!!host.querySelector('[role="alert"]'), ending === 'error');
        const reset = host.querySelector<HTMLButtonElement>('[aria-label="Mulai ulang diskusi"]');
        assert.ok(reset);
        await React.act(async () => { reset.click(); await sleep(125); });
        assert.ok(!host.textContent?.includes(marker), 'Reset must not restore a pending frame.');
        assert.equal(requests.length, 2, 'Neither completion nor reset may restart the conversation.');
      } finally {
        if (mounted) await React.act(async () => { root.unmount(); });
      }
    });
  }
});
