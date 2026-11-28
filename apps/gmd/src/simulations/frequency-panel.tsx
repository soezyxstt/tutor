import * as React from 'react';
import { AgentButton, MathExpression, useLanguage } from '@tutor/core';
import { EngineeringPlot, type EngineeringPlotSeries } from '@tutor/sim-2d/echarts';
import type { Scene } from './scenes';
import { frequencyGainMath, frequencyKind, frequencySweep, type FrequencyValue } from './frequency-response';

interface FrequencyPanelProps {
  scene: Scene;
  params: Record<string, number>;
  minRatio: number;
  maxRatio: number;
  title: string;
  setParam?: (key: string, value: number) => void;
}

export default function FrequencyPanel({ scene, params, minRatio, maxRatio, title, setParam }: FrequencyPanelProps) {
  const { t, locale } = useLanguage();
  const sweep = React.useMemo(() => frequencySweep(scene, params, maxRatio), [scene, params, maxRatio]);
  const kind = frequencyKind(scene);
  const absorber = kind === 'absorber';
  const gainMath = frequencyGainMath(scene);
  const format = (value: number) => Number.isFinite(value)
    ? value.toLocaleString(locale === 'id' ? 'id-ID' : 'en-US', { maximumSignificantDigits: 5 })
    : Number.isNaN(value) ? t('tak terdefinisi', 'undefined') : t('tak terbatas', 'unbounded');
  const mainName = absorber ? t('Massa utama', 'Main mass') : kind === 'relative' ? t('Gerak relatif', 'Relative motion') : t('Respons', 'Response');
  const channels = [
    { key: 'main' as const, name: mainName, math: gainMath, phaseMath: String.raw`\varphi`, color: 'var(--primary)' },
    ...(absorber ? [{ key: 'absorber' as const, name: t('Penyerap', 'Absorber'), math: String.raw`kX_a/F_0`, phaseMath: String.raw`\varphi_a`, color: 'var(--muted-foreground)' }] : []),
  ];
  const makeSeries = (quantity: 'gain' | 'phase'): EngineeringPlotSeries[] => channels.flatMap(channel => {
    const value = (point: FrequencyValue | undefined) => {
      const number = point?.[quantity] ?? NaN;
      return Number.isFinite(number) ? quantity === 'phase' ? number * 180 / Math.PI : number : NaN;
    };
    const nameMath = quantity === 'gain' ? channel.math : channel.phaseMath;
    return [
      { name: channel.name, nameMath, color: channel.color, dashed: channel.key === 'absorber', data: sweep.points.map(point => [point.ratio, value(point[channel.key])]) },
      { name: `${channel.name}: ${t('titik pilihan', 'selected point')}`, nameMath, color: channel.color, type: 'scatter', data: [[sweep.selected.ratio, value(sweep.selected[channel.key])]] },
    ];
  });
  const phaseReference = kind === 'base' || kind === 'relative'
    ? t('Fase positif berarti respons tertinggal dari gerak alas.', 'Positive phase means the response lags the base motion.')
    : scene.angle
      ? t('Fase positif berarti respons tertinggal dari momen masukan.', 'Positive phase means the response lags the input torque.')
      : t('Fase positif berarti respons tertinggal dari gaya masukan.', 'Positive phase means the response lags the input force.');
  let poleIndex = 0;

  return <section className="space-y-3" aria-label={t('Penguatan dan fase terhadap frekuensi', 'Gain and phase versus frequency')} data-frequency-panel="" data-gain-max={sweep.yMax}>
    <div className="grid min-w-0 gap-3" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))' }}>
      <EngineeringPlot series={makeSeries('gain')} locale={locale} height={230} xMin={0} xMax={sweep.xMax} yMin={0} yMax={sweep.yMax}
        xLabel={t('Rasio frekuensi', 'Frequency ratio')} xMath={String.raw`r=\omega/\omega_n`}
        yLabel={t('Penguatan amplitudo', 'Amplitude gain')} yMath={absorber ? String.raw`kX/F_0,\quad kX_a/F_0` : gainMath}/>
      <EngineeringPlot series={makeSeries('phase')} locale={locale} height={230} xMin={0} xMax={sweep.xMax} yMin={0} yMax={180}
        xLabel={t('Rasio frekuensi', 'Frequency ratio')} xMath={String.raw`r=\omega/\omega_n`}
        yLabel={t('Fase tertinggal (derajat)', 'Phase lag (degrees)')} yMath={String.raw`\varphi\ ({}^\circ)`}/>
    </div>
    {absorber && <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
      <span className="inline-flex items-center gap-2"><span className="w-5 border-t-2 border-primary"/>{mainName}</span>
      <span className="inline-flex items-center gap-2"><span className="w-5 border-t-2 border-dashed border-muted-foreground"/>{t('Penyerap', 'Absorber')}</span>
      <span className="text-muted-foreground">{t('Kedua amplitudo memakai simpangan statik yang sama:', 'Both amplitudes use the same static displacement:')} <MathExpression latex={String.raw`F_0/k`}/>.</span>
    </div>}
    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 text-xs tabular-nums">
      <span>{t('Titik pilihan', 'Selected point')}</span>
      <span className="inline-flex items-baseline gap-1"><MathExpression latex="r="/>{format(sweep.selected.ratio)}</span>
      <span className="inline-flex items-baseline gap-1"><MathExpression latex={String.raw`\omega=`}/>{format(sweep.selected.omega)} <MathExpression latex={String.raw`\mathrm{rad/s}`}/></span>
    </div>
    <div className="overflow-x-auto">
      <table className="w-full text-left text-xs tabular-nums">
        <caption className="sr-only">{t('Nilai pada rasio frekuensi pilihan', 'Values at the selected frequency ratio')}</caption>
        <thead className="text-muted-foreground"><tr>
          <th scope="col" className="pb-1 pr-3 font-normal">{t('Respons', 'Response')}</th>
          <th scope="col" className="pb-1 pr-3 font-normal">{t('Penguatan', 'Gain')}</th>
          <th scope="col" className="pb-1 pr-3 font-normal">{t('Amplitudo', 'Amplitude')} <MathExpression latex={scene.angle ? String.raw`(\mathrm{rad})` : String.raw`(\mathrm m)`}/></th>
          <th scope="col" className="pb-1 font-normal">{t('Fase', 'Phase')} <MathExpression latex={String.raw`({}^\circ)`}/></th>
        </tr></thead>
        <tbody>{channels.map(channel => {
          const point = sweep.selected[channel.key]!;
          return <tr key={channel.key} data-frequency-channel={channel.key}>
            <th scope="row" className="py-1 pr-3 font-normal">{channel.name}</th>
            <td className="py-1 pr-3" data-frequency-value="gain">{format(point.gain)}</td>
            <td className="py-1 pr-3" data-frequency-value="amplitude">{format(point.amplitude)}</td>
            <td className="py-1" data-frequency-value="phase">{format(point.phase * 180 / Math.PI)}</td>
          </tr>;
        })}</tbody>
      </table>
    </div>
    <div className="flex flex-wrap gap-1">
      {sweep.features.map(feature => {
        const label = feature.kind === 'peak' ? t('Puncak', 'Peak') : feature.kind === 'zero' ? t('Antiresonansi', 'Antiresonance') : `${t('Resonansi', 'Resonance')}${absorber ? ` ${++poleIndex}` : ''}`;
        return <AgentButton key={`${feature.kind}-${feature.ratio}`} size="xs" variant="ghost"
          aria-label={`${title}: ${t('Pilih', 'Select')} ${label.toLocaleLowerCase(locale)}`}
          disabled={!setParam || feature.ratio < minRatio || feature.ratio > maxRatio}
          onClick={() => setParam?.('ratio', feature.ratio)}>
          {label} <MathExpression latex="r="/>{format(feature.ratio)}
        </AgentButton>;
      })}
    </div>
    <p className="text-xs leading-relaxed text-muted-foreground">
      {phaseReference} {kind === 'relative' && <>{t('Kurva alat ukur memakai gerak relatif', 'The sensor curve uses relative motion')} <MathExpression latex="z=x-y"/>. </>}
      {t('Arahkan penunjuk atau sentuh kurva untuk membaca nilainya. Kontrol rasio memilih titik pada kedua grafik dan animasi.', 'Point at or touch a curve to read its values. The ratio control selects a point on both plots and the animation.')}
    </p>
    {sweep.poles.length > 0
      ? <p className="text-xs leading-relaxed text-muted-foreground">{t('Tanpa redaman, amplitudo tumbuh tanpa batas saat mendekati resonansi. Kurva terputus pada frekuensi itu karena tidak ada respons tunak hingga. Fase tidak terdefinisi saat amplitudo nol atau tak terbatas.', 'Without damping, amplitude grows without bound near resonance. The curve has a gap there because no finite steady response exists. Phase is undefined at zero or unbounded amplitude.')}</p>
      : <p className="text-xs leading-relaxed text-muted-foreground">{t('Sumbu penguatan menyesuaikan seluruh kurva dan titik pilihan. Puncak hingga tetap terlihat.', 'The gain axis fits the full curve and selected point. Finite peaks remain visible.')}</p>}
  </section>;
}
