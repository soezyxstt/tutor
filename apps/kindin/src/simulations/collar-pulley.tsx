import { useEffect, useId, useRef, useState } from 'react';
import { AgentButton, AgentSlider, MathExpression, SvgMathLabel, useLanguage, type SimulationRendererProps } from '@tutor/core';
import { collarDiagram, collarState, targetTime } from './collar-pulley-model';

export default function CollarPulley({ playing, resetSignal, setPlaying, setContextState }: SimulationRendererProps) {
  const { t, locale } = useLanguage();
  const id = useId();
  const [time, setTime] = useState(0);
  const [forces, setForces] = useState(false);
  const clock = useRef(0);
  const seek = (next: number) => {
    clock.current = collarState(next).time;
    setTime(clock.current);
  };
  useEffect(() => { seek(0); }, [resetSignal]);
  useEffect(() => {
    if (!playing) return;
    const start = performance.now();
    const base = clock.current >= targetTime ? 0 : clock.current;
    let frame = 0;
    const advance = (now: number) => {
      const next = base + (now - start) / 1000;
      seek(next);
      if (next >= targetTime) setPlaying?.(false);
      else frame = requestAnimationFrame(advance);
    };
    frame = requestAnimationFrame(advance);
    return () => cancelAnimationFrame(frame);
  }, [playing, setPlaying]);
  useEffect(() => { setContextState?.({ time, showForces: forces }); }, [time, forces, setContextState]);

  const s = collarState(time);
  const d = collarDiagram(s);
  const num = new Intl.NumberFormat(locale === 'id' ? 'id-ID' : 'en', { maximumFractionDigits: 3 });
  const arrow = (path: string, kind: 'force' | 'motion') => <path d={path} fill="none" stroke={kind === 'force' ? 'var(--warning)' : 'var(--primary)'} strokeWidth="2.4" markerEnd={`url(#${id}-${kind})`} />;
  return <div data-collar-pulley className="space-y-3">
    <svg viewBox="0 0 510 323" role="img" aria-label={t('Rel collar B, katrol yang mengikuti B, dua ruas tali, katrol tetap, dan beban A.', 'Collar B on its guide with a moving pulley, two cable spans, a fixed pulley, and hanging load A.')}
      className="mx-auto block w-full max-w-[660px] rounded-md bg-surface-subtle">
      <defs>
        <marker id={`${id}-motion`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0l10 5-10 5z" fill="var(--primary)"/></marker>
        <marker id={`${id}-force`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0l10 5-10 5z" fill="var(--warning)"/></marker>
      </defs>
      <path d="M45 70h425M45 45v50M470 45v128" fill="none" stroke="var(--muted-foreground)" strokeWidth="4" strokeLinecap="round"/>
      <path d={`M${d.fixedX} ${d.fixedY}h48l6-17v34z`} stroke="var(--border)" fill="var(--surface-subtle)"/>
      <rect data-collar-b x={d.collarX-40} y="54" width="80" height="32" rx="7" fill="var(--primary)" fillOpacity=".16" stroke="var(--primary)" strokeWidth="2"/>
      <path d={`M${d.collarX} 86v${d.movingY - 86}`} stroke="var(--muted-foreground)" strokeWidth="3"/>
      <circle cx={d.collarX} cy={d.movingY} r={d.movingRadius} fill="var(--background)" stroke="var(--muted-foreground)" strokeWidth="2"/>
      <circle cx={d.fixedX} cy={d.fixedY} r={d.fixedRadius} fill="var(--background)" stroke="var(--muted-foreground)" strokeWidth="2"/>
      <g opacity=".65" stroke="var(--muted-foreground)" strokeWidth="1.35" aria-hidden="true">
        <path d={`M${d.collarX} ${d.movingY-10}v20m-10-10h20`}
          transform={`rotate(${s.xB*60/d.movingRadius*180/Math.PI} ${d.collarX} ${d.movingY})`}/>
        <path d={`M${d.fixedX} ${d.fixedY-13}v26m-13-13h26`}
          transform={`rotate(${-s.yA*60/d.fixedRadius*180/Math.PI} ${d.fixedX} ${d.fixedY})`}/>
      </g>
      <path data-collar-cable d={d.cable} stroke="var(--foreground)" strokeWidth="2" fill="none"/>
      <circle cx={d.anchorX} cy={d.upper} r="4" fill="var(--foreground)"/>
      <circle cx={d.collarX} cy={d.movingY} r="3" fill="var(--muted-foreground)"/>
      <circle cx={d.fixedX} cy={d.fixedY} r="3" fill="var(--muted-foreground)"/>
      <rect data-collar-a x={d.hangingX-21} y={d.blockTop} width="42" height="32" rx="6" fill="var(--primary)" fillOpacity=".16" stroke="var(--primary)" strokeWidth="2"/>
      <SvgMathLabel latex="B" x={d.collarX} y={71} anchor="middle" fontSize={20} width={26} height={26}/>
      <SvgMathLabel latex="A" x={d.hangingX} y={d.blockTop+16} anchor="middle" fontSize={20} width={26} height={26}/>
      <SvgMathLabel latex={String.raw`8\,\mathrm{kg}`} x={d.collarX} y={36} anchor="middle" fontSize={17} width={65} height={24}/>
      <SvgMathLabel latex={String.raw`3\,\mathrm{kg}`} x={d.hangingX} y={d.blockTop+48} anchor="middle" fontSize={17} width={60} height={24}/>
      {arrow(`M${d.collarX-41} 70h-57`, 'force')}
      <SvgMathLabel latex={String.raw`150\,\mathrm N`} x={d.collarX-66} y={48} anchor="middle" fontSize={16} width={76} height={25}/>
      {!forces && <>
        {arrow(`M${d.collarX+25} 166h-52`, 'motion')}
        {arrow(`M${d.hangingX+38} ${d.blockTop+21}v-42`, 'motion')}
        <SvgMathLabel latex="x_B" x={d.collarX} y={184} anchor="middle" fontSize={17} width={50} height={24}/>
        <SvgMathLabel latex="y_A" x={d.hangingX+55} y={d.blockTop-1} anchor="middle" fontSize={17} width={32} height={24}/>
      </>}
      {forces && <>
        {arrow(`M${d.collarX+17} ${d.upper}h58`, 'force')}
        {arrow(`M${d.collarX+17} 139h58`, 'force')}
        {arrow(`M${d.hangingX-30} ${d.blockTop+12}v-34`, 'force')}
        {arrow(`M${d.hangingX-30} ${d.blockTop+13}v36`, 'force')}
        <SvgMathLabel latex="T" x={d.collarX+85} y={d.upper} anchor="middle" fontSize={17} width={25} height={24}/>
        <SvgMathLabel latex="T" x={d.collarX+85} y={139} anchor="middle" fontSize={17} width={25} height={24}/>
        <SvgMathLabel latex="T" x={d.hangingX-47} y={d.blockTop-12} anchor="middle" fontSize={17} width={28} height={24}/>
        <SvgMathLabel latex="m_Ag" x={d.hangingX-53} y={d.blockTop+44} anchor="middle" fontSize={17} width={44} height={24}/>
      </>}
      <text x="38" y="293" className="fill-muted-foreground" fontSize="16">{t('Skema tidak berskala', 'Schematic, not to scale')}</text>
    </svg>
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
      <output className="min-w-22 text-xs tabular-nums"><MathExpression latex="t="/> {num.format(time)} s</output>
      <AgentSlider aria-label={t('Waktu gerak', 'Motion time')} className="min-w-24 flex-1" min={0} max={targetTime} step={0.001}
        value={[time]} onValueChange={([value]) => { setPlaying?.(false); seek(value); }} />
      <AgentButton size="sm" variant={forces ? 'secondary' : 'ghost'} aria-pressed={forces} onClick={() => setForces(prev => !prev)}>
        {t('Gaya', 'Forces')}
      </AgentButton>
    </div>
    <dl className="flex flex-wrap items-baseline gap-x-5 gap-y-2 border-t border-border pt-3 text-sm tabular-nums">
      <div className="flex items-baseline gap-1"><dt><MathExpression latex="v_B"/></dt><dd data-collar-vb={s.vB}>{num.format(s.vB)} m/s {t('ke kiri', 'left')}</dd></div>
      <div className="flex items-baseline gap-1"><dt><MathExpression latex="v_A"/></dt><dd data-collar-va={s.vA}>{num.format(s.vA)} m/s {t('ke atas', 'up')}</dd></div>
      <div className="flex items-baseline gap-1"><dt><MathExpression latex="T"/></dt><dd data-collar-tension={s.tension}>{num.format(s.tension)} N</dd></div>
    </dl>
    <p className="text-xs leading-relaxed text-muted-foreground">
      {t('Saat B ke kiri, kedua ruas mendatar bertambah panjang. Ruas vertikal memendek dua kali perpindahan B:', 'As B moves left, both horizontal spans lengthen. The vertical span shortens by twice B’s displacement:')}{' '}
      <MathExpression latex="y_A=2x_B"/>.{' '}
      {t('Gerak berhenti saat B mencapai kelajuan yang ditanyakan.', 'Playback stops at the requested speed of B.')}
    </p>
  </div>;
}
