import { Children, cloneElement, isValidElement, useCallback, useEffect, useId, useMemo, useRef, useSyncExternalStore, type ReactNode, type ReactElement } from 'react';
import type { Locale, VisualSpec } from './types';
import { useSimulation } from './context';
import { createTimePositionSync } from './time-position';
import { MathExpression } from '@tutor/core';
import { InlineMathText, SvgMathBounds, texNum, texUnit } from './math';
export const pnum = (s: VisualSpec, key: string, fallback: number) => typeof s.params?.[key] === 'number' ? s.params[key] as number : fallback;
export const pstr = (s: VisualSpec, key: string, fallback: string) => typeof s.params?.[key] === 'string' ? s.params[key] as string : fallback;
export const parr = (s: VisualSpec, key: string, fallback: number[]) => Array.isArray(s.params?.[key]) ? s.params[key] as number[] : fallback;

/** Keep integration time in a ref. Publish telemetry at 10 Hz rather than re-rendering React at 60 fps. */
export function useClock(end = 10, speed = 1) {
  const { playing, resetSignal, params, setPlaying, setParam } = useSimulation();
  const clock = useMemo(() => ({ t: 0, snapshot: 0, listeners: new Set<() => void>(), ended: false }), []);
  const positionSync = useMemo(createTimePositionSync, []);
  const previousTick = useRef(0);
  const config = useRef({ end, speed, playing, setParam });
  config.current = { end, speed, playing, setParam };
  const publish = useCallback((syncPosition = true) => {
    clock.snapshot = clock.t;
    if (syncPosition) positionSync.publish(clock.t, config.current.end, position => config.current.setParam?.('time', position));
    clock.listeners.forEach(fn => fn());
  }, [clock, positionSync]);
  const subscribe = useCallback((fn: () => void) => { clock.listeners.add(fn); return () => { clock.listeners.delete(fn); }; }, [clock]);
  const t = useSyncExternalStore(subscribe, () => clock.snapshot, () => 0);
  const seek = useCallback((value: number | ((old: number) => number)) => {
    clock.t = Math.max(0, Math.min(config.current.end, typeof value === 'function' ? value(clock.t) : value));
    clock.ended = false;
    publish();
  }, [clock, publish]);
  const reset = useCallback(() => { seek(0); }, [seek]);
  useEffect(() => {
    // Let the shared cursor restore a saved position on mount/StrictMode replay.
    // The stage already resets its shared parameters when resetSignal changes.
    clock.t = 0;
    clock.ended = false;
    positionSync.forget();
    publish(false);
  }, [resetSignal, clock, positionSync, publish]);
  // Only an external seek pauses playback. Our own 10 Hz telemetry is an echo.
  useEffect(() => {
    const target = positionSync.receive(params.time, config.current.end);
    if (target !== undefined) { seek(target); setPlaying?.(false); }
  }, [params.time, seek, setPlaying, positionSync]);
  const physicsKey = JSON.stringify(Object.entries(params).filter(([key]) => key !== 'time'));
  const previousPhysics = useRef(physicsKey);
  useEffect(() => {
    if (previousPhysics.current !== physicsKey) {
      reset();
    }
    previousPhysics.current = physicsKey;
  }, [physicsKey, reset]);
  useEffect(() => {
    previousTick.current = performance.now();
    if (playing && !(speed > 0 && Number.isFinite(speed))) setPlaying?.(false);
    if (playing && (clock.ended || clock.t >= config.current.end)) { clock.t = 0; clock.ended = false; publish(); }
  }, [playing, speed, clock, publish, setPlaying]);
  useEffect(() => {
    previousTick.current = performance.now();
    const timer = window.setInterval(() => {
      const now = performance.now(), dt = Math.min((now - previousTick.current) / 1000, 0.2);
      previousTick.current = now;
      if (!config.current.playing || document.hidden || clock.ended) return;
      clock.t = Math.min(config.current.end, clock.t + dt * config.current.speed);
      if (clock.t >= config.current.end) { clock.ended = true; setPlaying?.(false); }
      publish();
    }, 100);
    return () => window.clearInterval(timer);
  }, [clock, publish, setPlaying]);
  return { t, end, speed, setT: seek, playing, setPlaying: (value: boolean) => setPlaying?.(value), reset };
}
export function Playback({ clock, locale, digits = 2 }: { clock: ReturnType<typeof useClock>; locale: Locale; digits?: number }) {
  return <p className="ipe-clock"><MathExpression latex={String.raw`t=${texNum(clock.t, locale, digits)}\,\mathrm{s}`} />{clock.speed !== 1 && clock.speed > 0 && <>{' · '}<MathExpression latex={String.raw`1\,\mathrm{s}_{\text{${locale === 'id' ? 'tayang' : 'display'}}}=${texNum(clock.speed, locale, 6)}\,\mathrm{s}_{\text{${locale === 'id' ? 'fisik' : 'physical'}}}`} /></>}</p>;
}
export function Metric({ label, value, unit }: { label: string; value: string; unit?: string }) {
  const numeric = /^[+\-−]?(?:[\d.,]+|∞)°?$/.test(value);
  const numberMath = value.replaceAll(',', '{,}').replace('−', '-').replace('∞', String.raw`\infty`).replace('°', String.raw`^{\circ}`);
  return <div className="metric"><span><InlineMathText>{label}</InlineMathText></span><strong>{numeric ? <MathExpression latex={numberMath} /> : value}{unit && <small> <MathExpression latex={texUnit(unit)} /></small>}</strong></div>;
}
export function PlotLegend({ items }: { items: { label: string; color: string; dashed?: boolean }[] }) {
  return <div className="plot-legend">{items.map(item => <span key={item.label}><svg width="20" height="10" aria-hidden="true"><line x1="0" y1="5" x2="20" y2="5" stroke={item.color} strokeWidth="2" strokeDasharray={item.dashed ? '4 3' : undefined} /></svg><InlineMathText>{item.label}</InlineMathText></span>)}</div>;
}
export function Svg({ children, label, viewBox = '0 0 500 240', className = '' }: { children: ReactNode; label: string; viewBox?: string; className?: string }) {
  const id = useId().replace(/:/g, '');
  const [left, , width] = viewBox.split(/\s+/).map(Number);
  const prefix = (nodes: ReactNode): ReactNode => Children.map(nodes, node => {
    if (!isValidElement(node)) return node;
    const el = node as ReactElement<Record<string, unknown>>;
    const props: Record<string, unknown> = {};
    for (const key of ['markerStart', 'markerEnd', 'markerMid']) {
      const value = el.props[key];
      if (typeof value === 'string') props[key] = value.replace(/url\(#(arrow-\w+)\)/g, `url(#${id}-$1)`);
    }
    if (el.props.children && typeof el.props.children !== 'string' && typeof el.props.children !== 'number') props.children = prefix(el.props.children as ReactNode);
    return cloneElement(el, props);
  });
  return <svg viewBox={viewBox} role="img" aria-label={label} className={`science-svg ${className}`}><defs>{[['green', 'var(--primary)'], ['ink', 'var(--muted-foreground)'], ['orange', 'var(--warning)']].map(([name, color]) => <marker key={name} id={`${id}-arrow-${name}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill={color} /></marker>)}</defs><SvgMathBounds.Provider value={{ left, right: left + width }}>{prefix(children)}</SvgMathBounds.Provider></svg>;
}
