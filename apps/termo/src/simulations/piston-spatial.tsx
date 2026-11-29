import * as React from 'react';
import { Color, DoubleSide, SRGBColorSpace } from 'three';
import { AgentButton, MathExpression, SvgMathLabel, useLanguage, type SimulationRendererProps } from '@tutor/core';
import { resolveColor, useThemeRevision } from '@tutor/ui';
import { SpatialViewport } from '@tutor/sim-3d/viewport';
import type { SpatialLabelData } from '@tutor/sim-3d/spatial-labels';
import { pistonTemperatureColor, polytropicPiston } from './piston-model';

const SCALE = 10;
const BASE = -1.6;
const CYLINDER_HEIGHT = 3.25;
const plot = { left: 60, top: 36, width: 315, height: 150 };
const plotX = (ratio: number) => plot.left + (ratio - 0.5) / 2.5 * plot.width;
const plotY = (pressure: number) => plot.top + plot.height * (1 - pressure / 300);

function PistonScene({ state, cutaway }: { state: ReturnType<typeof polytropicPiston>; cutaway: boolean }) {
  const foreground = resolveColor('var(--foreground)');
  const border = resolveColor('var(--muted-foreground)');
  const primary = resolveColor('var(--primary)');
  const gasColor = new Color().setRGB(...pistonTemperatureColor(state.temperature), SRGBColorSpace);
  const height = state.height * SCALE;
  const pistonY = BASE + height;
  const start = cutaway ? Math.PI / 2 : 0;
  const span = cutaway ? 1.5 * Math.PI : Math.PI * 2;
  return <group>
    <mesh position={[0, BASE + height / 2, 0]}>
      <cylinderGeometry args={[1, 1, height, 64, 1, false, start, span]} />
      <meshBasicMaterial color={gasColor} side={DoubleSide} toneMapped={false} />
    </mesh>
    {cutaway && <>
      <mesh position={[0.5, BASE + height / 2, 0]}>
        <planeGeometry args={[1, height]} />
        <meshBasicMaterial color={gasColor} side={DoubleSide} toneMapped={false} />
      </mesh>
      <mesh position={[0, BASE + height / 2, 0.5]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[1, height]} />
        <meshBasicMaterial color={gasColor} side={DoubleSide} toneMapped={false} />
      </mesh>
    </>}
    <mesh position={[0, BASE + CYLINDER_HEIGHT / 2, 0]}>
      <cylinderGeometry args={[1.025, 1.025, CYLINDER_HEIGHT, 64, 1, true, start, span]} />
      <meshStandardMaterial color={foreground} transparent opacity={cutaway ? 0.18 : 0.10} side={DoubleSide} depthWrite={false} roughness={0.65} />
    </mesh>
    <mesh position={[0, BASE - 0.075, 0]}>
      <cylinderGeometry args={[1.08, 1.08, 0.15, 64]} />
      <meshStandardMaterial color={border} metalness={0.4} roughness={0.45} />
    </mesh>
    <mesh position={[0, BASE + CYLINDER_HEIGHT, 0]} rotation={[Math.PI / 2, 0, cutaway ? Math.PI / 2 : 0]}>
      <torusGeometry args={[1.025, 0.025, 8, 64, span]} />
      <meshStandardMaterial color={border} />
    </mesh>
    <mesh position={[0, pistonY + 0.065, 0]}>
      <cylinderGeometry args={[1.0, 1.0, 0.13, 64]} />
      <meshStandardMaterial color={primary} metalness={0.4} roughness={0.4} />
    </mesh>
    <mesh position={[0, pistonY + 0.62, 0]}>
      <cylinderGeometry args={[0.09, 0.09, 1.0, 20]} />
      <meshStandardMaterial color={border} metalness={0.55} roughness={0.3} />
    </mesh>
    <mesh position={[0, pistonY + 1.15, 0]}>
      <boxGeometry args={[0.65, 0.10, 0.18]} />
      <meshStandardMaterial color={border} metalness={0.4} roughness={0.4} />
    </mesh>
  </group>;
}

export default function PistonSpatial({ params, setParam, contextState, setContextState }: SimulationRendererProps) {
  const { t, locale } = useLanguage();
  useThemeRevision();
  const ratio = params.volumeRatio ?? 1.5;
  const exponent = params.exponent ?? 1;
  const state = polytropicPiston(ratio, exponent);
  const cutaway = contextState?.cutaway !== false;
  const plotArea = React.useRef<HTMLDivElement>(null);
  const [plotWidth, setPlotWidth] = React.useState(400);
  React.useEffect(() => {
    if (!plotArea.current) return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry.contentRect.width > 0) setPlotWidth(entry.contentRect.width);
    });
    observer.observe(plotArea.current);
    return () => observer.disconnect();
  }, []);
  const plotFont = 14 * 400 / plotWidth;
  const format = (value: number, digits = 2) => new Intl.NumberFormat(locale === 'en' ? 'en-US' : 'id-ID', { maximumFractionDigits: digits }).format(Math.abs(value) < 1e-12 ? 0 : value);
  const point = (value: number) => [plotX(value), plotY(polytropicPiston(value, exponent).pressure)];
  const curve = Array.from({ length: 101 }, (_, index) => {
    const [x, y] = point(0.5 + index / 100 * 2.5);
    return (index ? 'L' : 'M') + x.toFixed(3) + ',' + y.toFixed(3);
  }).join(' ');
  const process = Array.from({ length: 61 }, (_, index) => {
    const [x, y] = point(1 + index / 60 * (ratio - 1));
    return (index ? 'L' : 'M') + x.toFixed(3) + ',' + y.toFixed(3);
  }).join(' ');
  const area = process + 'L' + plotX(ratio) + ',' + (plot.top + plot.height) + 'L' + plotX(1) + ',' + (plot.top + plot.height) + 'Z';
  const gradientColors = [150, 400, 650, 900].map(temperature =>
    'rgb(' + pistonTemperatureColor(temperature).map(value => Math.round(value * 255)).join(',') + ')');
  const labels: SpatialLabelData[] = [
    { id: 'gas', label: t('Gas di bawah piston', 'Gas beneath the piston'), tex: 'm=\\mathrm{konstan}', position: [0.45, BASE + state.height * SCALE / 2, 0.10] },
    { id: 'boundary', label: t('Batas piston', 'Piston boundary'), tex: 'V=Ah', position: [1.20, BASE + state.height * SCALE + 0.12, 0] },
    { id: 'axis', label: t('Tinggi gas', 'Gas height'), tex: 'h', position: [1.28, BASE + state.height * SCALE / 2, 0] },
  ];
  if (locale === 'en') labels[0].tex = 'm=\\mathrm{constant}';
  return <div className="space-y-3" data-piston-spatial="" data-volume-ratio={ratio} data-exponent={exponent}>
    <div className="flex flex-wrap items-center gap-2">
      <AgentButton variant="outline" size="xs" aria-pressed={cutaway} onClick={() => setContextState?.({ cutaway: !cutaway })}>
        {t('Potongan terbuka', 'Open cutaway')}
      </AgentButton>
      {[
        [0, t('Isobarik', 'Isobaric')],
        [1, t('Isotermal', 'Isothermal')],
        [1.4, t('Adiabatik reversibel', 'Reversible adiabatic')],
      ].map(([value, label]) => <AgentButton key={value} variant="ghost" size="xs" aria-pressed={exponent === value} onClick={() => setParam?.('exponent', Number(value))}>{label}</AgentButton>)}
    </div>
    <div className="grid items-center gap-3 xl:grid-cols-[1.05fr_1fr]">
      <SpatialViewport className="relative h-[var(--simulation-viewport-height,290px)] w-full rounded-md bg-surface-subtle sm:h-[var(--simulation-viewport-height,330px)] [&:has(>[role=status])]:h-[140px]"
        cameraPosition={[4.4, 2.4, 6.7]} fov={40} minDistance={5} maxDistance={12}
        ariaLabel={t('Piston-silinder 3D. Tombol panah memutar kamera; Home mengembalikan sudut pandang.', '3D piston and cylinder. Arrow keys orbit the camera; Home restores the view.')}
        mathLayerAriaLabel={t('Label piston-silinder', 'Piston and cylinder labels')}
        fallbackMessage={t('3D tidak tersedia. Grafik tekanan dan volume, kontrol, serta neraca energi di bawah tetap dapat digunakan.', '3D is unavailable. The pressure-volume plot, controls, and energy balance below remain available.')}
        labels={labels}>
        <PistonScene state={state} cutaway={cutaway} />
      </SpatialViewport>
      <div ref={plotArea} className="min-w-0 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
          <span className="font-medium">{t('Lintasan dan keadaan terpilih', 'Path and selected state')}</span>
          <MathExpression latex={'pV^n=\\mathrm{konstan}'.replace('konstan', locale === 'en' ? 'constant' : 'konstan')} />
        </div>
        <svg viewBox="0 0 400 260" className="w-full" role="img"
          aria-label={t('Diagram tekanan-volume dengan luas kerja dari keadaan 1 ke keadaan 2. Pilih volume dengan slider atau klik grafik.', 'Pressure-volume plot with work area from state 1 to state 2. Select volume with the slider or click the plot.')}
          onPointerDown={event => {
            const bounds = event.currentTarget.getBoundingClientRect();
            const x = (event.clientX - bounds.left) * 400 / bounds.width;
            const next = Math.min(3, Math.max(0.5, 0.5 + (x - plot.left) / plot.width * 2.5));
            setParam?.('volumeRatio', Math.round(next * 100) / 100);
          }}>
          {[0, 100, 200, 300].map(pressure => <g key={pressure}>
            <line x1={plot.left} x2={plot.left + plot.width} y1={plotY(pressure)} y2={plotY(pressure)} stroke="var(--border)" strokeDasharray="3 4" />
            <text x={plot.left - 8} y={plotY(pressure)} dominantBaseline="middle" textAnchor="end" fontSize={plotFont} fill="var(--muted-foreground)">{pressure}</text>
          </g>)}
          {[0.5, 1, 2, 3].map(volumeRatio => <g key={volumeRatio}>
            <line x1={plotX(volumeRatio)} x2={plotX(volumeRatio)} y1={plot.top} y2={plot.top + plot.height} stroke="var(--border)" strokeDasharray="3 4" />
            <text x={plotX(volumeRatio)} y={plot.top + plot.height + 25} dominantBaseline="middle" textAnchor="middle" fontSize={plotFont} fill="var(--muted-foreground)">{format(volumeRatio * 3)}</text>
          </g>)}
          <path d={area} fill="var(--primary)" opacity={0.12} />
          <path d={curve} fill="none" stroke="var(--muted-foreground)" strokeWidth={1.5} strokeDasharray="4 4" />
          <path d={process} fill="none" stroke="var(--primary)" strokeWidth={3} />
          <line x1={plotX(ratio)} x2={plotX(ratio)} y1={plotY(state.pressure)} y2={plot.top + plot.height} stroke="var(--primary)" strokeDasharray="3 3" />
          <circle cx={plotX(1)} cy={plotY(100)} r={4} fill="var(--background)" stroke="var(--foreground)" strokeWidth={1.5} />
          <circle cx={plotX(ratio)} cy={plotY(state.pressure)} r={5} fill="var(--primary)" stroke="var(--background)" strokeWidth={1.5} />
          <text x={plotX(1) - 9} y={plotY(100) - 9} fontSize={plotFont} fill="var(--foreground)">1</text>
          <text x={plotX(ratio) + (ratio > 2.9 ? -15 : 9)} y={plotY(state.pressure) - 9} fontSize={plotFont} fill="var(--foreground)">2</text>
          <SvgMathLabel x={plot.left} y={16} latex={'p\\;(\\mathrm{kPa})'} height={40} width={230} fontSize={plotFont} />
          <SvgMathLabel x={215} y={241} latex={'V\\;(\\mathrm L)'} anchor="middle" height={38} fontSize={plotFont} />
        </svg>
        <div className="grid grid-cols-3 gap-2">
          {[
            ['p', state.pressure, 'kPa'],
            ['V', state.volume * 1000, 'L'],
            ['T', state.temperature, 'K'],
          ].map(([symbol, value, unit]) => <div key={symbol} className="text-xs">
            <MathExpression latex={String(symbol)} /> <output className="font-mono font-medium">{format(Number(value))}</output> <span className="text-muted-foreground">{unit}</span>
          </div>)}
        </div>
        <div className="flex items-center gap-2 text-[11px] text-muted-foreground" aria-label={t('Skala warna suhu gas seragam', 'Uniform gas temperature color scale')}>
          <span>150 K</span>
          <div className="h-2 flex-1 rounded-full" style={{ background: 'linear-gradient(90deg,' + gradientColors.join(',') + ')' }} />
          <span>900 K</span>
        </div>
      </div>
    </div>
    <div className="grid grid-cols-3 gap-3 border-t border-border pt-3" data-pressure={state.pressure} data-volume={state.volume} data-temperature={state.temperature}
      data-work={state.work} data-internal-energy={state.internalEnergy} data-heat={state.heat}>
      {[
        ['W_{1\\to2}', t('Kerja keluar', 'Work out'), state.work],
        ['\\Delta U', t('Perubahan energi', 'Energy change'), state.internalEnergy],
        ['Q_{1\\to2}', t('Kalor masuk', 'Heat in'), state.heat],
      ].map(([latex, label, value]) => <div key={latex}>
        <div className="text-[11px] text-muted-foreground">{label}</div>
        <div className="text-xs"><MathExpression latex={String(latex)} /></div>
        <output className="font-mono text-sm font-medium">{format(Number(value), 4)}</output> <span className="text-[11px] text-muted-foreground">kJ</span>
      </div>)}
    </div>
    <p className="text-xs leading-relaxed text-muted-foreground">
      {ratio < 1 ? t('Kompresi: kerja keluar bernilai negatif.', 'Compression: work out is negative.') : ratio > 1 ? t('Ekspansi: kerja keluar bernilai positif.', 'Expansion: work out is positive.') : t('Keadaan 2 sama dengan keadaan 1; perubahan energi dan perpindahan bersih nol.', 'State 2 equals state 1; energy change and net transfers are zero.')}
      {' '}<MathExpression latex={'Q_{1\\to2}=\\Delta U+W_{1\\to2}'} />.
    </p>
  </div>;
}
