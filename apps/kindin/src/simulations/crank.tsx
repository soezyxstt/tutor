import { useEffect, useId, useRef } from 'react';
import { AgentSlider, SvgMathLabel, useLanguage, type SimulationRendererProps } from '@tutor/core';
import { sliderCrank } from './crank-model';

export default function CrankSimulation({ params, playing, resetSignal, setPlaying, contextState, setContextState }: SimulationRendererProps) {
  const { t } = useLanguage();
  const omega = params.omega ?? 2;
  const angle = Number(contextState?.angle ?? 0);
  const theta = useRef(angle);
  const pin = useRef<SVGGElement>(null), block = useRef<SVGGElement>(null), arm = useRef<SVGLineElement>(null), rod = useRef<SVGLineElement>(null), readout = useRef<HTMLOutputElement>(null);
  const ns = useId().replace(/[^a-zA-Z0-9]/g, '');
  const sep = t(',', '.');
  function paint(rad: number) {
    const f = sliderCrank(rad, omega);
    const bx = 84 + 920 * f.bx, by = 111 - 920 * f.by, x = 84 + 920 * f.x;
    pin.current?.setAttribute('transform', `translate(${bx} ${by})`);
    block.current?.setAttribute('transform', `translate(${x} 111)`);
    arm.current?.setAttribute('x2', String(bx));
    arm.current?.setAttribute('y2', String(by));
    rod.current?.setAttribute('x1', String(bx));
    rod.current?.setAttribute('y1', String(by));
    rod.current?.setAttribute('x2', String(x));
    if (readout.current) {
      const d = (n: number, digits: number) => n.toFixed(digits).replace('.', sep);
      readout.current.textContent = `θ = ${d(rad * 180 / Math.PI, 0)}° · x = ${d(f.x, 3)} m · v = ${d(f.v, 3)} m/s · a = ${d(f.a, 3)} m/s²`;
    }
  }
  const repaint = useRef(paint); repaint.current = paint;
  useEffect(() => { theta.current = 0; repaint.current(0); setContextState?.({ angle: 0 }); }, [resetSignal, setContextState]);
  const wasPlaying = useRef(false);
  useEffect(() => {
    if (!playing && wasPlaying.current) setContextState?.({ angle: theta.current });
    else if (!playing) { theta.current = angle; repaint.current(angle); }
    wasPlaying.current = playing;
  }, [angle, omega, sep, playing, setContextState]);
  useEffect(() => {
    if (!playing) return;
    let frame = 0, last: number | undefined;
    const loop = (now: number) => {
      if (last !== undefined) theta.current = (theta.current + Math.min((now - last) / 1000, .05) * omega) % (2 * Math.PI);
      last = now;
      repaint.current(theta.current);
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(frame); };
  }, [playing, omega]);
  const changeAngle = (v: number) => {
    setPlaying?.(false);
    const rad = v * Math.PI / 180;
    theta.current = rad; repaint.current(rad); setContextState?.({ angle: rad });
  };
  const fg = 'var(--foreground)', muted = 'var(--muted-foreground)', accent = 'var(--primary)';
  return <div className="space-y-3">
    <svg viewBox="0 0 430 217" className="w-full rounded-md bg-muted/40" role="img" aria-label={t('Engkol berputar dan batang penghubung mendorong peluncur mendatar.', 'The crank rotates and the connecting rod drives a horizontal slider.')}>
      <defs><pattern id={ns} width="18" height="18" patternUnits="userSpaceOnUse"><path d="M18 0H0V18" fill="none" stroke="var(--border)" strokeWidth="1"/></pattern></defs>
      <rect width="430" height="217" fill={`url(#${ns})`}/>
      <path d="M32 111H410" stroke={muted} strokeWidth="1" strokeDasharray="4 5"/>
      <path d="M214 140h196M214 82h196" stroke={muted} strokeWidth="1.5"/>
      <circle cx="84" cy="111" r="73.6" fill="none" stroke={muted} strokeDasharray="3 5"/>
      <line ref={arm} x1="84" y1="111" x2="157.6" y2="111" stroke={accent} strokeWidth="11" strokeLinecap="round"/>
      <line ref={rod} x1="157.6" y1="111" x2="378.4" y2="111" stroke={fg} strokeWidth="8" strokeLinecap="round"/>
      <g ref={pin} transform="translate(157.6 111)"><circle r="7" fill="var(--background)" stroke={fg} strokeWidth="2"/><SvgMathLabel latex="B" x={0} y={-16} anchor="middle" fontSize={16} width={30} height={24} color={fg}/></g>
      <g ref={block} transform="translate(378.4 111)"><rect x="-17" y="-20" width="34" height="40" rx="4" fill="var(--background)" stroke={fg} strokeWidth="2"/><circle r="3.5" fill={fg}/><SvgMathLabel latex="C" x={0} y={-33} width={30} height={24} anchor="middle" fontSize={16} color={fg}/></g>
      <circle cx="84" cy="111" r="6" fill="var(--background)" stroke={fg} strokeWidth="2"/>
      <SvgMathLabel latex="O" x={82} y={130} width={30} height={24} anchor="middle" fontSize={16} color={fg}/>
    </svg>
    <output ref={readout} className="block font-mono text-xs tabular-nums" aria-live="off"/>
    <AgentSlider disabled={playing} aria-label={t('Sudut engkol ketika dijeda', 'Crank angle while paused')} min={0} max={360} step={1} value={[Math.round(angle * 180 / Math.PI)]} onValueChange={([v])=>changeAngle(v)} />
    <p className="text-xs text-muted-foreground">{t('Putar untuk melihat gerak atau geser sudut untuk membandingkan posisi. Angka berasal dari cabang peluncur di kanan pin B, bukan interpolasi gambar.', 'Play to see the motion or scrub the angle to compare positions. Readings come from the branch where the slider stays right of pin B, not from interpolated artwork.')}</p>
  </div>;
}
