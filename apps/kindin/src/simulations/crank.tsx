import { useEffect, useId, useRef, useState } from 'react';
import { AgentButton, AgentSlider, MathExpression, SvgMathLabel, useLanguage, type SimulationRendererProps } from '@tutor/core';
import { advanceCrank, crankPoints, fullTurn, type CrankCursor, type CrankPlayback, type CrankPoint } from './crank-model';

const origin = [101, 129] as const;
const scale = 950;
const vectorStyles = {
  velocity: { color: 'var(--kinematic-velocity)', scale: 126, dash: undefined, symbol: '\\mathbf{v}' },
  acceleration: { color: 'var(--kinematic-acceleration)', scale: 39, dash: '5 3', symbol: '\\mathbf{a}' },
};
const project = ([x, y]: readonly [number, number]) => [origin[0] + scale * x, origin[1] - scale * y] as const;
const clean = (x: number) => Math.abs(x) < .0005 ? 0 : x;

const labelOffsets = [[-14, -17], [14, -17], [-14, 17], [14, 17], [0, -22], [0, 22]] as const;

function pointLabel(p: CrankPoint, showV: boolean, showA: boolean) {
  if (p.id === 'O') return [0, 20] as const;
  if (p.id === 'C') return [0, -28] as const;
  const kinds = (['velocity', 'acceleration'] as const).filter(kind => kind === 'velocity' ? showV : showA);
  const [x, y] = project(p.position);
  const score = ([i, j]: readonly [number, number]) => {
    if (x+i < 15 || x+i > 460 || y+j < 13 || y+j > 242) return -100;
    let clearance = 22;
    for (const kind of kinds) {
      const [vx, vy] = p[kind], s = vectorStyles[kind].scale;
      const u = vx*s, v = -vy*s, norm = u*u + v*v;
      if (norm < 1e-5) continue;
      const nearest = Math.max(0, Math.min(1, (i*u + j*v) / norm));
      clearance = Math.min(clearance, Math.hypot(i-nearest*u, j-nearest*v));
    }
    return clearance + ((p.id === 'B' ? j < 0 : j > 0) ? 1 : 0);
  };
  return labelOffsets.reduce((a, b) => score(b) > score(a) ? b : a);
}


export default function CrankSimulation({ params, playing, resetSignal, setPlaying, contextState, setContextState }: SimulationRendererProps) {
  const { t } = useLanguage();
  const omega = params.omega ?? 2;
  const playback: CrankPlayback = contextState?.playback === 'forward' ? 'forward' : 'ping-pong';
  const showV = contextState?.showVelocity === true;
  const showA = contextState?.showAcceleration === true;
  const saved = Number(contextState?.angle ?? 0);
  const cursor = useRef<CrankCursor>({ phase: saved, direction: 1 });
  const [frame, setFrame] = useState(cursor.current);
  const playingBefore = useRef(false);
  const svgRef = useRef<SVGSVGElement>(null);
  const renderOutput = useRef<HTMLOutputElement>(null);
  const directionOutput = useRef<HTMLSpanElement>(null);
  const timeline = useRef<HTMLProgressElement>(null);
  const readouts = useRef<HTMLDListElement>(null);

  useEffect(() => {
    cursor.current = { phase: 0, direction: 1 };
    setFrame(cursor.current);
  }, [resetSignal]);
  useEffect(() => {
    if (playingBefore.current && !playing) {
      setFrame(cursor.current);
      setContextState?.({ angle: cursor.current.phase });
    }
    playingBefore.current = playing;
  }, [playing, setContextState]);
  useEffect(() => {
    if (!playing) return;
    const diagram = svgRef.current;
    if (!diagram) return;
    // Resolve nodes once per mode change; update SVG and readouts without rerendering KaTeX.
    const rod = diagram.querySelector('[data-crank-rod]');
    const arm = diagram.querySelector('[data-crank-arm]');
    const block = diagram.querySelector('[data-crank-block]');
    const vectorNodes = Array.from(diagram.querySelectorAll<SVGLineElement>('[data-vector]'));
    const pointNodes = Array.from(diagram.querySelectorAll<SVGGElement>('[data-crank-point]'));
    const dataNodes = Array.from(readouts.current?.querySelectorAll<HTMLElement>('[data-crank-value]') ?? []);
    const attr = (node: Element | null, key: string, value: number | string) => node?.setAttribute(key, String(value));
    const decimal = t(',', '.');
    const format = (x: number, digits = 2) => clean(x).toFixed(digits).replace('.', decimal);
    let id = 0;
    let last: number | undefined;
    const tick = (stamp: number) => {
      const dt = last === undefined ? 0 : Math.min((stamp - last) / 1000, .08);
      last = stamp;
      const c = advanceCrank(cursor.current, dt * omega, playback);
      cursor.current = c;
      const points = crankPoints(c.phase, omega);
      const [, B, , C] = points;
      const [bx, by] = project(B.position), [cx, cy] = project(C.position);
      attr(arm, 'x2', bx); attr(arm, 'y2', by);
      attr(rod, 'x1', bx); attr(rod, 'y1', by); attr(rod, 'x2', cx); attr(rod, 'y2', cy);
      attr(block, 'x', cx - 18);
      for (const node of pointNodes) {
        const p = points.find(p => p.id === node.dataset.crankPoint)!;
        const [x, y] = project(p.position);
        const [lx, ly] = pointLabel(p, showV, showA);
        const label = node.firstElementChild?.nextElementSibling ?? null;
        attr(label, 'x', lx - 12); attr(label, 'y', ly - 11.5);
        attr(node, 'transform', `translate(${x} ${y})`);
      }
      for (const node of vectorNodes) {
        const [kind, point] = (node.dataset.vector ?? '').split(':') as [keyof typeof vectorStyles, string];
        const p = points.find(p => p.id === point)!;
        const [x, y] = project(p.position), [u, v] = p[kind];
        attr(node, 'visibility', Math.hypot(u, v) < .003 ? 'hidden' : 'visible');
        attr(node, 'x1', x); attr(node, 'y1', y);
        attr(node, 'x2', x + vectorStyles[kind].scale*u); attr(node, 'y2', y - vectorStyles[kind].scale*v);
      }
      const elapsed = c.phase / omega;
      if (renderOutput.current) renderOutput.current.textContent = `t = ${format(elapsed, 3)} s · θ = ${format(c.phase * 180 / Math.PI, 1)}° · x = ${format(C.position[0], 3)} m`;
      if (timeline.current) timeline.current.value = elapsed;
      if (directionOutput.current) directionOutput.current.textContent = c.direction > 0 ? t('Maju', 'Forward') : t('Putar balik', 'Rewind');
      for (const node of dataNodes) {
        const [kind, point] = (node.dataset.crankValue ?? '').split(':') as [keyof typeof vectorStyles, string];
        const [x, y] = points.find(p => p.id === point)![kind];
        node.textContent = `${kind === 'velocity' ? 'v' : 'a'} (${format(x)}; ${format(y)})`;
      }
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [omega, playback, playing, resetSignal, showA, showV, t]);

  const scrub = (millis: number) => {
    const phase = millis >= Math.round(fullTurn / omega * 1000)
      ? fullTurn : Math.max(0, Math.min(fullTurn, millis / 1000 * omega));
    cursor.current = { phase, direction: phase >= fullTurn ? -1 : 1 };
    setPlaying?.(false);
    setFrame(cursor.current);
    setContextState?.({ angle: phase });
  };
  const now = frame.phase / omega;
  const [O, B, G, C] = crankPoints(frame.phase, omega);
  const [bx, by] = project(B.position), [cx, cy] = project(C.position);
  const ns = useId().replace(/[^a-zA-Z0-9]/g, '');
  const format = (x: number, digits = 2) => clean(x).toFixed(digits).replace('.', t(',', '.'));
  const pair = (x: readonly [number, number]) => `(${format(x[0])}; ${format(x[1])})`;
  const xmax = Math.round(fullTurn / omega * 1000);
  const active = Object.entries(vectorStyles).filter(([key]) => key === 'velocity' ? showV : showA) as [keyof typeof vectorStyles, (typeof vectorStyles)[keyof typeof vectorStyles]][];
  const fg = 'var(--foreground)', muted = 'var(--muted-foreground)', accent = 'var(--primary)';
  return <div className="space-y-3">
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
      <div role="group" aria-label={t('Mode putar engkol', 'Crank playback mode')} className="flex flex-wrap items-center gap-1">

      <AgentButton size="xs" variant={playback === 'ping-pong' ? 'secondary' : 'ghost'} aria-pressed={playback === 'ping-pong'} onClick={() => setContextState?.({ playback: 'ping-pong' })}>
        {t('Ulang maju-mundur', 'Loop forward–backward')}
      </AgentButton>
      <AgentButton size="xs" variant={playback === 'forward' ? 'secondary' : 'ghost'} aria-pressed={playback === 'forward'} onClick={() => setContextState?.({ playback: 'forward' })}>
        {t('Ulang maju', 'Loop forward')}
      </AgentButton>
      </div>
      <div role="group" aria-label={t('Vektor engkol', 'Crank vectors')} className="flex flex-wrap items-center gap-1">
      <AgentButton size="xs" variant={showV ? 'secondary' : 'ghost'} aria-pressed={showV} onClick={() => setContextState?.({ showVelocity: !showV })}>
        {t('Kecepatan', 'Velocity')}
      </AgentButton>
      <AgentButton size="xs" variant={showA ? 'secondary' : 'ghost'} aria-pressed={showA} onClick={() => setContextState?.({ showAcceleration: !showA })}>
        {t('Percepatan', 'Acceleration')}
      </AgentButton>
      </div>
    </div>
    <svg ref={svgRef} viewBox="0 0 476 255" className="block h-auto w-full rounded-md border border-border bg-muted/35" style={{ maxHeight: 'var(--simulation-viewport-height, 58dvh)' }} role="img"
      aria-label={t('Engkol, batang penghubung, dan peluncur. B adalah pin engkol, G titik tengah batang, C pusat peluncur.', 'Crank, rod, and slider. B is the crank pin, G the rod midpoint, and C the slider centre.')}>
      <defs>
        <pattern id={ns + 'grid'} width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="var(--border)" strokeWidth=".65"/></pattern>
        <marker id={ns + 'axis'} markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0L6 3 0 6Z" fill={muted}/></marker>
        {Object.entries(vectorStyles).map(([kind, v]) => <marker key={kind} id={ns+kind} markerWidth="4.5" markerHeight="4.5" refX="4.3" refY="2.25" orient="auto"><path d="M0 0 4.5 2.25 0 4.5Z" fill={v.color}/></marker>)}
      </defs>
      <rect width="476" height="255" fill={`url(#${ns}grid)`}/>
      <path d="M21 129H455" stroke={muted} opacity=".45" strokeWidth="1" strokeDasharray="4 5"/>
      <path d="M247 151h178M247 107h178" stroke={muted} strokeWidth="1.5"/>
      <circle cx={origin[0]} cy={origin[1]} r="76" fill="none" stroke={muted} opacity=".66" strokeDasharray="3 5"/>
      <line data-crank-arm x1={origin[0]} y1={origin[1]} x2={bx} y2={by} stroke={accent} strokeWidth="11" strokeLinecap="round"/>
      <line data-crank-rod x1={bx} y1={by} x2={cx} y2={cy} stroke={fg} strokeWidth="8" strokeLinecap="round"/>
      <rect data-crank-block x={cx - 18} y={cy - 18} width="36" height="36" rx="4" fill="var(--background)" stroke={fg} strokeWidth="2"/>
      {[O, B, G, C].map((p) => {
        const [x, y] = project(p.position);
        const [lx, ly] = pointLabel(p, showV, showA);
        return <g key={p.id} data-crank-point={p.id} transform={`translate(${x} ${y})`}><circle r={p.id === 'G' ? 4.5 : 6} fill="var(--background)" stroke={fg} strokeWidth="2"/>
          <SvgMathLabel latex={p.id} x={lx} y={ly} anchor="middle" fontSize={15} width={24} height={23} color={fg}/></g>;
      })}
      {active.flatMap(([kind, style]) => [B, G, C].flatMap((p) => {
        const [u, w] = p[kind], [x, y] = project(p.position);
        return <line key={kind + p.id} data-vector={kind + ':' + p.id} visibility={Math.hypot(u, w) < .003 ? 'hidden' : 'visible'} x1={x} y1={y} x2={x + style.scale*u} y2={y - style.scale*w} stroke={style.color}
          strokeDasharray={style.dash} strokeWidth="2.8" markerEnd={`url(#${ns+kind})`}/>;
      }))}
      <path d="M421 222v-27" fill="none" stroke={muted} markerEnd={`url(#${ns+'axis'})`}/>
      <path d="M421 222h29" fill="none" stroke={muted} markerEnd={`url(#${ns+'axis'})`}/>
      <SvgMathLabel latex="x" x={458} y={222} anchor="middle" width={14} height={20} fontSize={13}/>
      <SvgMathLabel latex="y" x={421} y={190} anchor="middle" width={14} height={20} fontSize={13}/>
    </svg>
    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs text-muted-foreground">
      <output ref={renderOutput} className="font-mono tabular-nums" aria-live="off">{`t = ${format(now, 3)} s · θ = ${format(frame.phase * 180 / Math.PI, 1)}° · x = ${format(C.position[0], 3)} m`}</output>
      <span ref={directionOutput}>{playing ? frame.direction === 1 ? t('Maju', 'Forward') : t('Putar balik', 'Rewind') : t('Jeda', 'Paused')}</span>
    </div>
    {playing ? <progress ref={timeline} max={fullTurn / omega} value={now} aria-label={t('Waktu putar engkol', 'Crank playback time')} className="block h-1.5 w-full accent-primary"/>
      : <AgentSlider aria-label={t('Waktu engkol (milidetik)', 'Crank time (milliseconds)')} min={0} max={xmax} step={1}
      value={[Math.min(xmax, Math.round(now * 1000))]} onValueChange={([v]) => scrub(v)} />}
    {active.length > 0 && <>
      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
        {active.map(([kind, s]) => <span key={kind} className="inline-flex items-center gap-1.5"><span aria-hidden="true" className="w-5 border-t-2" style={{borderColor: s.color, borderTopStyle: s.dash ? 'dashed' : 'solid'}}/>
          <MathExpression latex={s.symbol}/> {kind === 'velocity' ? t('kecepatan (m/s)', 'velocity (m/s)') : t('percepatan (m/s²)', 'acceleration (m/s²)')}</span>)}
      </div>
      <dl ref={readouts} className="grid grid-cols-2 gap-x-3 gap-y-1 text-xs sm:grid-cols-4">
        {[O, B, G, C].map(p => <div key={p.id} className="border-l border-border pl-2"><dt><MathExpression latex={p.id}/></dt>
          {showV && <dd data-crank-value={'velocity:'+p.id} className="font-mono tabular-nums">{`v ${pair(p.velocity)}`}</dd>}
          {showA && <dd data-crank-value={'acceleration:'+p.id} className="font-mono tabular-nums">{`a ${pair(p.acceleration)}`}</dd>}
        </div>)}
      </dl>
    </>}
    <p className="text-xs text-muted-foreground">{t('Jeda untuk menggeser waktu. Saat animasi diputar balik, panah tetap menunjukkan turunan waktu maju dari model fisik. Panah kecepatan dan percepatan memakai skala berbeda; titik O tetap.', 'Pause to scrub time. During rewind, arrows still show forward-time derivatives of the physical model. Velocity and acceleration use different scales; O is fixed.')}</p>
  </div>;
}
