import * as React from 'react';
import { InteractiveVisualFrame } from '../../simulation/interactive-visual-frame';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { useTheme } from '@tutor/ui';
import { AgentButton, AgentSlider } from '../agent-controls';
import { useLanguage } from '../../i18n/language-provider';
import { MathMarkdown } from '../../content/math-markdown';
import { compileMathExpression } from './safe-math';
import { formatNumeric, InteractiveParameterControls } from './interactive-controls';
import type { RenderInteractiveSimulationInput } from './tools';
import { fitSimulationArrow, simulationViewport } from './simulation-viewport';
import { SimulationLabel, simulationMathMarkdown } from './simulation-labels';

const COLOR_VARIABLES = { primary: '--primary', success: '--success', warning: '--warning', destructive: '--destructive' };
const DEFAULT_COLORS = ['primary', 'success', 'warning', 'destructive'] as const;
function seriesColor(color: keyof typeof COLOR_VARIABLES | undefined, index: number) {
  return color ?? DEFAULT_COLORS[index % DEFAULT_COLORS.length];
}

/** Expression-based 2D simulation. Only the declared math language runs here.
 * Canvas and clock refs animate at frame rate; React publishes time at 4 Hz. */
export default function InteractiveSimulationBlock({ data }: { data: RenderInteractiveSimulationInput }) {
  const { t } = useLanguage();
  const { resolvedTheme } = useTheme();
  const defaults = React.useMemo(() => Object.fromEntries((data.sliders ?? []).map((slider) => [slider.key, slider.defaultValue])), [data.sliders]);
  const [params, setParams] = React.useState<Record<string, number>>(defaults);
  const [playing, setPlaying] = React.useState(false);
  const playingRef = React.useRef(false);
  const [displayTime, setDisplayTime] = React.useState(0);
  const clock = React.useRef(0);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const readoutRefs = React.useRef<(HTMLSpanElement | null)[]>([]);
  const [unavailable, setUnavailable] = React.useState(false);
  const compiled = React.useMemo(() => ({
    particles: data.particles.map((particle) => ({ ...particle, x: compileMathExpression(particle.xExpression), y: compileMathExpression(particle.yExpression) })),
    vectors: (data.vectors ?? []).map((vector) => ({ ...vector, ox: compileMathExpression(vector.originX), oy: compileMathExpression(vector.originY), x: compileMathExpression(vector.xExpression), y: compileMathExpression(vector.yExpression) })),
    readouts: (data.readouts ?? []).map((readout) => ({ ...readout, fn: compileMathExpression(readout.expression) })),
  }), [data.particles, data.vectors, data.readouts]);
  const paths = React.useMemo(() => compiled.particles.map((particle) => particle.trail ? Array.from({ length: 241 }, (_, index) => {
    const time = data.duration * index / 240;
    const variables = { ...params, t: time };
    return { time, x: particle.x(variables), y: particle.y(variables) };
  }) : []), [compiled.particles, params, data.duration]);

  const axisScale = data.axisScale ?? (data.particles.every(particle => particle.xExpression.trim() === 't') ? 'independent' : 'equal');

  const draw = React.useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext('2d');
    if (!context) return;
    const rect = canvas.getBoundingClientRect();
    const width = Math.max(1, rect.width);
    const height = Math.max(1, rect.height);
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    const nextWidth = Math.round(width * dpr);
    const nextHeight = Math.round(height * dpr);
    if (canvas.width !== nextWidth || canvas.height !== nextHeight) { canvas.width = nextWidth; canvas.height = nextHeight; }
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    const styles = getComputedStyle(document.documentElement);
    const color = (name: keyof typeof COLOR_VARIABLES = 'primary') => styles.getPropertyValue(COLOR_VARIABLES[name]).trim();
    const muted = styles.getPropertyValue('--muted-foreground').trim();
    const border = styles.getPropertyValue('--border').trim();
    context.fillStyle = styles.getPropertyValue('--surface-subtle').trim();
    context.fillRect(0, 0, width, height);
    const viewport = simulationViewport(width, height, data.xDomain, data.yDomain, axisScale);
    if (!viewport) return;
    const { bounds: { left, top, right, bottom }, toX: x, toY: y } = viewport;
    const plotWidth = right - left, plotHeight = bottom - top;
    const xTicks = plotWidth < 160 ? plotWidth < 70 ? 0 : 2 : 4;
    const yTicks = plotHeight < 90 ? plotHeight < 30 ? 0 : 2 : 4;
    context.font = '11px ui-monospace, monospace';
    context.lineWidth = 1;
    context.strokeStyle = border;
    context.strokeRect(left, top, plotWidth, plotHeight);
    context.fillStyle = muted;
    for (let index = 0; xTicks > 0 && index <= xTicks; index++) {
      const horizontal = left + plotWidth * index / xTicks;
      if (index > 0 && index < xTicks) {
        context.beginPath(); context.moveTo(horizontal, top); context.lineTo(horizontal, bottom); context.stroke();
      }
      context.textAlign = 'center'; context.textBaseline = 'top';
      context.fillText(formatNumeric(data.xDomain[0] + (data.xDomain[1] - data.xDomain[0]) * index / xTicks), horizontal, bottom + 9, 48);
    }
    for (let index = 0; yTicks > 0 && index <= yTicks; index++) {
      const vertical = top + plotHeight * index / yTicks;
      if (index > 0 && index < yTicks) {
        context.beginPath(); context.moveTo(left, vertical); context.lineTo(right, vertical); context.stroke();
      }
      context.textAlign = 'right'; context.textBaseline = 'middle';
      context.fillText(formatNumeric(data.yDomain[1] - (data.yDomain[1] - data.yDomain[0]) * index / yTicks), left - 9, vertical, 37);
    }

    // A few pixels outside the plot keep boundary markers and arrowheads
    // intact without taking pixels reserved for tick labels.
    const drawingBounds = { left: left - 7, right: right + 7, top: top - 7, bottom: bottom + 7 };
    let clipped = false;
    context.save();
    context.beginPath(); context.rect(drawingBounds.left, drawingBounds.top, plotWidth + 14, plotHeight + 14); context.clip();
    const variables = { ...params, t: clock.current };
    compiled.particles.forEach((particle, index) => {
      const trail = paths[index];
      const particleColor = color(seriesColor(particle.color, index));
      context.strokeStyle = particleColor; context.lineWidth = 1.5; context.globalAlpha = 0.6;
      context.beginPath();
      let started = false;
      for (const point of trail) {
        if (point.time > clock.current) break;
        if (!Number.isFinite(point.x) || !Number.isFinite(point.y)) { started = false; continue; }
        if (!started) context.moveTo(x(point.x), y(point.y));
        else context.lineTo(x(point.x), y(point.y));
        started = true;
      }
      context.stroke(); context.globalAlpha = 1;
      const px = particle.x(variables); const py = particle.y(variables);
      if (!Number.isFinite(px) || !Number.isFinite(py)) return;
      context.fillStyle = particleColor;
      context.beginPath(); context.arc(x(px), y(py), 6, 0, 2 * Math.PI); context.fill();
    });
    for (const [index, vector] of compiled.vectors.entries()) {
      const ox = vector.ox(variables); const oy = vector.oy(variables);
      const vx = vector.x(variables); const vy = vector.y(variables);
      if (![ox, oy, vx, vy].every(Number.isFinite)) continue;
      const sx = x(ox); const sy = y(oy); const ex = x(ox + vx); const ey = y(oy + vy);
      const arrow = fitSimulationArrow({ x: sx, y: sy }, { x: ex, y: ey }, { left: left - 3, right: right + 3, top: top - 3, bottom: bottom + 3 });
      if (!arrow) continue;
      clipped ||= arrow.clipped;
      const vectorColor = color(seriesColor(vector.color, data.particles.length + index));
      context.strokeStyle = vectorColor; context.fillStyle = vectorColor; context.lineWidth = 2;
      context.setLineDash(arrow.clipped ? [4, 3] : []);
      context.beginPath(); context.moveTo(sx, sy); context.lineTo(arrow.x, arrow.y); context.stroke();
      context.setLineDash([]);
      const head = Math.min(8, arrow.length);
      context.beginPath(); context.moveTo(arrow.x, arrow.y);
      context.lineTo(arrow.x - head * Math.cos(arrow.angle - 0.4), arrow.y - head * Math.sin(arrow.angle - 0.4));
      context.lineTo(arrow.x - head * Math.cos(arrow.angle + 0.4), arrow.y - head * Math.sin(arrow.angle + 0.4));
      context.closePath(); context.fill();
    }
    context.restore();
    if (canvas.hasAttribute('data-shortened-vectors') !== clipped) canvas.toggleAttribute('data-shortened-vectors', clipped);
    compiled.readouts.forEach((readout, index) => {
      const output = readoutRefs.current[index];
      if (output) {
        const value = readout.fn(variables);
        const formatted = Number.isFinite(value) ? formatNumeric(value) : t('Tidak terdefinisi', 'Undefined');
        if (output.textContent !== formatted) output.textContent = formatted;
        const unit = output.nextElementSibling;
        if (unit instanceof HTMLElement && unit.hidden === Number.isFinite(value)) unit.hidden = !Number.isFinite(value);
      }
    });
  }, [axisScale, compiled, data.particles.length, data.xDomain, data.yDomain, params, paths, t]);
  const drawRef = React.useRef(draw);
  drawRef.current = draw;

  React.useEffect(() => {
    if (!canvasRef.current?.getContext('2d')) { setUnavailable(true); return; }
    const observer = new ResizeObserver(() => drawRef.current());
    observer.observe(canvasRef.current);
    return () => observer.disconnect();
  }, []);
  React.useEffect(() => {
    const frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [draw, resolvedTheme]);
  React.useEffect(() => {
    if (!playing) return;
    playingRef.current = true;
    let previous: number | null = null;
    let frame = 0;
    const tick = (now: number) => {
      if (!playingRef.current) return;
      if (previous !== null) clock.current = Math.min(data.duration, clock.current + Math.min((now - previous) / 1000, 0.1));
      previous = now;
      drawRef.current();
      if (clock.current >= data.duration) { playingRef.current = false; setPlaying(false); setDisplayTime(data.duration); return; }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    const timer = window.setInterval(() => setDisplayTime(clock.current), 250);
    return () => { cancelAnimationFrame(frame); window.clearInterval(timer); };
  }, [playing, data.duration]);

  return <InteractiveVisualFrame label={data.title} kind="simulation" enabled={!unavailable}>
    {({titleId,fullscreenButton})=><section className="my-3 mx-auto w-full min-w-0 max-w-screen-xl space-y-3 border-y border-border/80 py-3" aria-labelledby={titleId}>
    <div className="flex min-w-0 items-center justify-between gap-3">
      <h4 id={titleId} className="min-w-0 break-words text-sm font-semibold text-foreground"><SimulationLabel text={data.title} /></h4>
      <div className="flex shrink-0 gap-1">
        <AgentButton variant="ghost" size="xs" aria-label={playing ? t(`Jeda ${data.title}`, `Pause ${data.title}`) : t(`Putar ${data.title}`, `Play ${data.title}`)} disabled={unavailable} onClick={() => {
          if (clock.current >= data.duration) { clock.current = 0; setDisplayTime(0); }
          if (playing) setDisplayTime(clock.current);
          playingRef.current = !playing;
          setPlaying(!playing);
        }}>{playing ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}{playing ? t('Jeda', 'Pause') : t('Putar', 'Play')}</AgentButton>
        <AgentButton variant="icon" size="icon-xs" aria-label={t(`Ulangi ${data.title}`, `Reset ${data.title}`)} onClick={() => { playingRef.current = false; setPlaying(false); clock.current = 0; setDisplayTime(0); setParams(defaults); drawRef.current(); }}><RotateCcw className="size-3.5" /></AgentButton>
        {fullscreenButton}
      </div>
    </div>
    <MathMarkdown content={simulationMathMarkdown(data.description)} className="text-[13px] text-muted-foreground" />
    {unavailable ? <p role="status" className="text-sm text-destructive">{t('Peramban ini belum dapat menggambar simulasi.', 'This browser could not draw the simulation.')}</p> : <div className="min-w-0 space-y-1.5">
      <div className="min-w-0 [overflow-wrap:anywhere] text-xs text-muted-foreground"><SimulationLabel text={data.yLabel ?? 'y'} /></div>
      <canvas data-axis-scale={axisScale} ref={canvasRef} role="img" aria-label={`${data.title}. ${t('Kontrol waktu dan parameter berada di bawah gambar.', 'Time and parameter controls follow the image.')}`} className="block h-[var(--simulation-viewport-height,230px)] w-full rounded-sm sm:h-[var(--simulation-viewport-height,260px)]" />
      <div className="min-w-0 [overflow-wrap:anywhere] text-right text-xs text-muted-foreground"><SimulationLabel text={data.xLabel ?? 'x'} /></div>
    </div>}
    {/* Keep names in a wrapping text legend. Drawing them beside moving points
        makes every label collide when signals share the same initial value. */}
    <ul aria-label={t('Keterangan simulasi', 'Simulation legend')} className="flex min-w-0 flex-wrap gap-x-4 gap-y-1.5 text-[13px] text-muted-foreground">
      {data.particles.map((particle, index) => <li key={`particle-${index}`} className="flex min-w-0 max-w-full items-start gap-1.5">
        <span aria-hidden="true" className="mt-1 size-2.5 shrink-0 rounded-full" style={{ backgroundColor: `var(${COLOR_VARIABLES[seriesColor(particle.color, index)]})` }} />
        <span className="min-w-0 break-words"><SimulationLabel text={particle.label} /></span>
      </li>)}
      {(data.vectors ?? []).map((vector, index) => <li key={`vector-${index}`} className="flex min-w-0 max-w-full items-start gap-1.5">
        <svg aria-hidden="true" viewBox="0 0 16 12" className="mt-1 h-3 w-4 shrink-0" style={{ color: `var(${COLOR_VARIABLES[seriesColor(vector.color, data.particles.length + index)]})` }}><path d="M1 6h13m-4-4 4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
        <span className="min-w-0 break-words"><SimulationLabel text={vector.label} /></span>
      </li>)}
      {!!compiled.vectors.length && <li className="min-w-0 max-w-full break-words text-xs">{t('Panah putus-putus berlanjut di luar rentang gambar.', 'Dashed arrows continue beyond the drawing range.')}</li>}
    </ul>
    <div className="flex min-w-0 items-center gap-3">
      <span className="shrink-0 font-mono text-xs tabular-nums">t = {displayTime.toFixed(2)} s</span>
      <AgentSlider aria-label={t(`${data.title}: waktu`, `${data.title}: time`)} min={0} max={data.duration} step={0.01} value={[displayTime]} onValueChange={([next]) => { if (Number.isFinite(next)) { playingRef.current = false; setPlaying(false); clock.current = next; setDisplayTime(next); drawRef.current(); } }} className="min-w-0 flex-1" />
    </div>
    {compiled.readouts.length > 0 && <dl className="flex flex-wrap gap-x-5 gap-y-2 text-[13px]">{compiled.readouts.map((readout, index) => {
      const value = readout.fn({ ...params, t: displayTime });
      return <div key={index} className="flex min-w-0 max-w-full flex-wrap gap-x-2"><dt className="min-w-0 break-words text-muted-foreground"><SimulationLabel text={readout.label} /></dt><dd className="min-w-0 break-words"><output aria-label={readout.label} aria-live="off" className="text-foreground"><span ref={(element) => { readoutRefs.current[index] = element; }} className="font-mono tabular-nums">{Number.isFinite(value) ? formatNumeric(value) : t('Tidak terdefinisi', 'Undefined')}</span>{readout.unit && <span hidden={!Number.isFinite(value)} className="ms-1"><SimulationLabel text={readout.unit} /></span>}</output></dd></div>;
    })}</dl>}
    <InteractiveParameterControls mathLabels title={data.title} sliders={data.sliders} params={params} onChange={setParams} />
  </section>}
  </InteractiveVisualFrame>;
}
