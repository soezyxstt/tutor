import { useMemo } from 'react';
import { text } from '../lib/i18n';
import { Playback, Svg, useClock } from './common';
import { SvgMath } from './math';
import { harmonicState } from './motion-models';
import type { Locale } from './types';

export function HarmonicPlayback({ frequency, gain, phaseRadians, locale, gainSymbol = '|G|' }: {
  frequency: number; gain: number; phaseRadians: number; locale: Locale; gainSymbol?: '|G|' | 'M';
}) {
  const valid = frequency > 0 && Number.isFinite(frequency) && Number.isFinite(gain) && Number.isFinite(phaseRadians);
  const end = valid ? 4 / frequency : 1;
  const clock = useClock(end, valid ? end / 8 : 0);
  const extent = Math.max(1, Number.isFinite(gain) ? Math.abs(gain) : 1) * 1.12;
  const x = (time: number) => 40 + 406 * time / end;
  const y = (value: number) => 85 - 55 * value / extent;
  const paths = useMemo(() => [false, true].map(output => Array.from({ length: 241 }, (_, i) => {
    const time = end * i / 240, state = harmonicState(frequency, gain, phaseRadians, time);
    return `${i ? 'L' : 'M'}${40 + 406 * i / 240},${85 - 55 * (output ? state.output : state.input) / extent}`;
  }).join(' ')), [end, frequency, gain, phaseRadians, extent]);
  const state = harmonicState(frequency, gain, phaseRadians, clock.t);
  if (!valid) return <p className="visual-note">{text(locale,
    frequency === 0 ? 'Pada masukan tetap, keluaran tunak juga tetap.' : 'Respons tunak tidak hingga; animasi gelombang tidak tersedia pada keadaan ini.',
    frequency === 0 ? 'For a constant input, the steady output is constant too.' : 'The steady response is not finite; a waveform cannot be animated in this state.',
  )}</p>;
  return <div data-model="harmonic-playback" data-harmonic-playback data-frequency={frequency} data-gain={gain} data-phase-radians={phaseRadians} data-time={clock.t} data-input={state.input} data-output={state.output}>
    <Svg label={text(locale, 'Gelombang masukan dan keluaran tunak pada waktu yang sama', 'Steady input and output waveforms at the same time')} viewBox="0 0 480 160">
      <path d="M40 20V140M40 85H450" stroke="var(--border)" fill="none" />
      <path d={paths[0]} stroke="var(--muted-foreground)" strokeWidth="1.5" strokeDasharray="5 4" fill="none" />
      <path d={paths[1]} stroke="var(--primary)" strokeWidth="2" fill="none" />
      <line x1={x(clock.t)} x2={x(clock.t)} y1="25" y2="140" stroke="var(--warning)" strokeDasharray="3 3" />
      <circle cx={x(clock.t)} cy={y(state.input)} r="4" fill="var(--muted-foreground)" />
      <circle cx={x(clock.t)} cy={y(state.output)} r="4" fill="var(--primary)" />
      <SvgMath x="48" y="18">{String.raw`u=\sin(\omega t)`}</SvgMath>
      <SvgMath x="254" y="18">{String.raw`y=${gainSymbol}\sin(\omega t+\phi)`}</SvgMath>
      <SvgMath x="456" y="149">{String.raw`t`}</SvgMath>
    </Svg>
    <Playback clock={clock} locale={locale} digits={frequency > 100 ? 6 : 3} />
    <p className="visual-note">{text(locale, 'Masukan beramplitudo satu; respons tunak, tanpa transien awal.', 'Unit-amplitude input; steady response without the initial transient.')}</p>
  </div>;
}
