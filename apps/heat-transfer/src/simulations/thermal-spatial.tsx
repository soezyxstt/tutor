import * as React from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { BufferGeometry, Color, DoubleSide, EdgesGeometry, Mesh, SRGBColorSpace, Vector3 } from 'three';
import { AgentButton, MathExpression, SvgMathLabel, useLanguage, type SimulationRendererProps } from '@tutor/core';
import { resolveColor, useThemeRevision } from '@tutor/ui';
import { SpatialViewport } from '@tutor/sim-3d/viewport';
import type { SpatialLabelData } from '@tutor/sim-3d/spatial-labels';
import { annulusSurface, brickSurface, sphereSurfaces } from './spatial-geometry';
import { createThermalField, type ThermalField, type ThermalFieldFrame } from './spatial-field';
import { advanceBrickTime, thermalColor, THERMAL_PALETTE, type Point3, type ThermalSpatialKind } from './spatial-models';

type FrameRef = React.RefObject<ThermalFieldFrame>;
const PLOT = { left: 76, top: 40, width: 300, height: 130 };

function FieldSurface({ geometry, field, frame, neutral, outline, unknown = false }: {
  geometry: BufferGeometry; field: ThermalField; frame: FrameRef; neutral: string; outline: string; unknown?: boolean;
}) {
  const lastVersion = React.useRef(-1);
  const edges = React.useMemo(() => new EdgesGeometry(geometry, 28), [geometry]);
  const neutralColor = React.useMemo(() => new Color(neutral), [neutral]);
  const color = React.useMemo(() => new Color(), []);
  React.useEffect(() => { lastVersion.current = -1; }, [neutral, geometry, field]);
  React.useEffect(() => () => edges.dispose(), [edges]);
  useFrame(() => {
    if (lastVersion.current === frame.current.version) return;
    const positions = geometry.getAttribute('position');
    const colors = geometry.getAttribute('color');
    for (let i = 0; i < positions.count; i += 1) {
      const temperature = unknown ? undefined : frame.current.temperature([positions.getX(i), positions.getY(i), positions.getZ(i)]);
      if (temperature === undefined) color.copy(neutralColor);
      else {
        const [r, g, b] = thermalColor(temperature, ...field.temperatureRange);
        color.setRGB(r, g, b, SRGBColorSpace);
      }
      colors.setXYZ(i, color.r, color.g, color.b);
    }
    colors.needsUpdate = true;
    lastVersion.current = frame.current.version;
  });
  return <group>
    <mesh geometry={geometry}>
      <meshBasicMaterial vertexColors side={DoubleSide} toneMapped={false} polygonOffset polygonOffsetFactor={1} />
    </mesh>
    <lineSegments geometry={edges}>
      <lineBasicMaterial color={outline} transparent opacity={0.35} />
    </lineSegments>
  </group>;
}

function Probe({ frame, scale, color, border }: { frame: FrameRef; scale: number; color: string; border: string }) {
  const marker = React.useRef<Mesh>(null);
  useFrame(() => {
    if (marker.current) marker.current.position.set(...frame.current.probePoint.map(value => value * scale) as Point3);
  });
  return <mesh ref={marker} renderOrder={3}>
    <sphereGeometry args={[0.035, 16, 12]} />
    <meshBasicMaterial color={color} depthTest={false} />
    <mesh scale={1.35} renderOrder={2}>
      <sphereGeometry args={[0.035, 16, 12]} />
      <meshBasicMaterial color={border} depthTest={false} />
    </mesh>
  </mesh>;
}

function ThermalScene({ field, frame, cutaway, wake, theme }: {
  field: ThermalField; frame: FrameRef; cutaway: boolean; wake: React.RefObject<() => void>; theme: number;
}) {
  const invalidate = useThree(state => state.invalidate);
  const foreground = resolveColor('var(--foreground)');
  const primary = resolveColor('var(--primary)');
  const neutral = resolveColor('var(--muted-foreground)');
  const background = resolveColor('var(--background)');
  const geometry = React.useMemo(() => {
    if (field.kind === 'sphere') return sphereSurfaces(field.outerRadius, cutaway);
    if (field.kind === 'wire') return [annulusSurface(field.innerRadius, field.outerRadius, field.outerRadius * 2.4, cutaway)];
    return [brickSurface(field.halfLengths, cutaway)];
  }, [field.kind, field.outerRadius, field.innerRadius, field.halfLengths, cutaway]);
  const core = React.useMemo(() => field.kind === 'wire'
    ? annulusSurface(0, field.innerRadius, field.outerRadius * 2.4, cutaway) : undefined,
  [field.kind, field.innerRadius, field.outerRadius, cutaway]);
  React.useEffect(() => { wake.current = invalidate; invalidate(); return () => { wake.current = () => {}; }; }, [invalidate, wake]);
  React.useEffect(() => { invalidate(); }, [theme, field, cutaway, invalidate]);
  React.useEffect(() => () => { geometry.forEach(value => value.dispose()); core?.dispose(); }, [geometry, core]);
  const direction = React.useMemo(() => new Vector3(1, 0, 0), []);
  const origin = React.useMemo(() => new Vector3(1.33, 0, 0), []);
  return <>
    <group scale={field.scale}>
      {geometry.map(item => <FieldSurface key={item.uuid} geometry={item} field={field} frame={frame} neutral={neutral} outline={foreground} />)}
      {core && <FieldSurface geometry={core} field={field} frame={frame} neutral={neutral} outline={foreground} unknown />}
    </group>
    <Probe frame={frame} scale={field.scale} color={primary} border={background} />
    {field.kind !== 'brick' && <arrowHelper args={[direction, origin, 0.4, new Color(foreground), 0.10, 0.055]} />}
  </>;
}

function spatialLabels(field: ThermalField, en: boolean): SpatialLabelData[] {
  if (field.kind === 'sphere') return [
    { id: 'center', label: en ? 'Center' : 'Pusat', tex: 'r=0', position: [0, -0.22, 0] },
    { id: 'surface', label: en ? 'Surface' : 'Permukaan', tex: 'T_s=' + (field.surfaceTemperature ?? 20) + '^\\circ\\mathrm C', position: [1.10, 0.52, 0] },
    { id: 'radial', label: en ? 'Radial direction' : 'Arah radial', tex: '+r', position: [1.75, 0.16, 0] },
  ];
  if (field.kind === 'wire') return [
    { id: 'unknown-core', label: en ? 'Wire conductivity is not supplied' : 'Konduktivitas kawat tidak tersedia', tex: 'k_w\\;?', position: [0, 1.66, 0] },
    { id: 'plastic', label: en ? 'Plastic conductivity' : 'Konduktivitas plastik', tex: 'k_p=0.15\\;\\mathrm{W/(m\\,K)}', position: [0, -1.68, 0] },
    { id: 'ambient', label: en ? 'Ambient air temperature' : 'Suhu udara', tex: 'T_\\infty=30^\\circ\\mathrm C', position: [1.66, 0.48, 0] },
  ];
  return [
    { id: 'center', label: en ? 'Center' : 'Pusat', tex: 'O', position: [0, -0.14, 0] },
    { id: 'x-axis', label: en ? 'x surface' : 'Muka x', tex: 'x=L_x', position: [0.62, 0, 0] },
    { id: 'corner', label: en ? 'Corner' : 'Sudut', tex: 'A', position: [-0.45, 0.87, 1.5] },
    { id: 'z-axis', label: en ? 'z surface' : 'Muka z', tex: 'z=L_z', position: [0, -0.18, 1.72] },
  ];
}

export default function ThermalSpatial({ spec, params, playing, resetSignal, setParam, setPlaying, contextState, setContextState }: SimulationRendererProps) {
  const { t, locale } = useLanguage();
  const theme = useThemeRevision();
  const kind = String(spec?.data?.model ?? 'sphere') as ThermalSpatialKind;
  const field = React.useMemo(() => createThermalField(kind, params, spec?.data),
    [kind, spec?.data, params.generation, params.conductivity, params.thickness, params.convection]);
  const clock = React.useRef({ time: params.time ?? 0, published: params.time ?? 0, reset: resetSignal });
  const frame = React.useRef<ThermalFieldFrame>({ ...field.sample(clock.current.time, params.probe ?? 40), version: 0 });
  const wake = React.useRef<() => void>(() => {});
  const profilePath = React.useRef<SVGPathElement>(null);
  const probeDot = React.useRef<SVGCircleElement>(null);
  const probeLine = React.useRef<SVGLineElement>(null);
  const strips = React.useRef<(SVGRectElement | null)[]>([]);
  const outputs = React.useRef<(HTMLOutputElement | null)[]>([]);
  const readout = React.useRef<HTMLDivElement>(null);
  const probeCoordinate = React.useRef<HTMLOutputElement>(null);
  const profileArea = React.useRef<HTMLDivElement>(null);
  const [profileWidth, setProfileWidth] = React.useState(400);
  React.useEffect(() => {
    if (!profileArea.current) return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry.contentRect.width > 0) setProfileWidth(entry.contentRect.width);
    });
    observer.observe(profileArea.current);
    return () => observer.disconnect();
  }, []);
  // The SVG scales with its panel. Keep every tick at 14 CSS px after that scale.
  const plotFont = 14 * 400 / profileWidth;
  const format = React.useMemo(() => new Intl.NumberFormat(locale === 'en' ? 'en-US' : 'id-ID', { maximumFractionDigits: 2 }), [locale]);
  const cutaway = contextState?.cutaway !== false;
  const labels = React.useMemo(() => spatialLabels(field, locale === 'en'), [field, locale]);

  const paint = React.useCallback((time: number, probe: number) => {
    const next = { ...field.sample(time, probe), version: frame.current.version + 1 };
    frame.current = next;
    const y = (temperature: number) => PLOT.top + PLOT.height * (1 - (temperature - field.temperatureRange[0]) / (field.temperatureRange[1] - field.temperatureRange[0]));
    profilePath.current?.setAttribute('d', Array.from(next.profile, (temperature, index) =>
      (index ? 'L' : 'M') + (PLOT.left + PLOT.width * index / (next.profile.length - 1)).toFixed(2) + ',' + y(temperature).toFixed(2)).join(' '));
    const x = PLOT.left + PLOT.width * probe / 100;
    probeDot.current?.setAttribute('cx', String(x));
    probeDot.current?.setAttribute('cy', String(y(next.values[0])));
    probeLine.current?.setAttribute('x1', String(x));
    probeLine.current?.setAttribute('x2', String(x));
    strips.current.forEach((strip, index) => {
      const temperature = next.profile[Math.min(80, index * 2)];
      const rgb = thermalColor(temperature, ...field.temperatureRange).map(value => Math.round(value * 255));
      strip?.setAttribute('fill', 'rgb(' + rgb.join(',') + ')');
    });
    outputs.current.forEach((output, index) => { if (output) output.textContent = format.format(next.values[index]); });
    if (probeCoordinate.current) probeCoordinate.current.textContent = format.format(next.probeCoordinate);
    if (readout.current) {
      readout.current.dataset.physicalTime = String(time);
      readout.current.dataset.probeTemperature = String(next.values[0]);
      readout.current.dataset.centerTemperature = String(next.values[1]);
      readout.current.dataset.boundaryTemperature = String(next.values[2]);
    }
    wake.current();
  }, [field, format]);
  const current = React.useRef({ paint, params, setParam, setPlaying });
  current.current = { paint, params, setParam, setPlaying };

  React.useEffect(() => {
    if (params.time !== undefined && params.time !== clock.current.published) {
      clock.current.time = params.time;
      clock.current.published = params.time;
    }
    paint(clock.current.time, params.probe ?? 40);
  }, [params, paint]);
  React.useEffect(() => {
    if (resetSignal === clock.current.reset) return;
    const initialTime = spec?.params.find(param => param.key === 'time')?.defaultValue ?? 0;
    clock.current = { time: initialTime, published: initialTime, reset: resetSignal };
    current.current.setPlaying?.(false);
    current.current.paint(initialTime, current.current.params.probe ?? 40);
  }, [resetSignal, spec]);
  React.useEffect(() => {
    if (kind !== 'brick') return;
    const publish = () => {
      const time = Math.round(clock.current.time * 100) / 100;
      if (time !== clock.current.published) {
        clock.current.published = time;
        current.current.setParam?.('time', time);
      }
    };
    if (!playing) { publish(); return; }
    if (clock.current.time >= 3600) {
      clock.current.time = 0;
      publish();
    }
    let request = 0;
    let previous = performance.now();
    let lastPaint = 0;
    let lastPublish = 0;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const tick = (now: number) => {
      if (document.hidden) { current.current.setPlaying?.(false); return; }
      clock.current.time = advanceBrickTime(clock.current.time, Math.min((now - previous) / 1000, 0.1));
      previous = now;
      if (now - lastPaint >= (reduced.matches ? 250 : 33) || clock.current.time === 3600) {
        current.current.paint(clock.current.time, current.current.params.probe ?? 40);
        lastPaint = now;
      }
      if (now - lastPublish >= 500) { publish(); lastPublish = now; }
      if (clock.current.time >= 3600) { publish(); current.current.setPlaying?.(false); return; }
      request = requestAnimationFrame(tick);
    };
    const pauseWhenHidden = () => {
      if (document.hidden) { publish(); current.current.setPlaying?.(false); }
    };
    document.addEventListener('visibilitychange', pauseWhenHidden);
    request = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(request); document.removeEventListener('visibilitychange', pauseWhenHidden); publish(); };
  }, [playing, kind]);

  const initial = frame.current;
  const setTime = (time: number) => {
    setPlaying?.(false);
    clock.current.time = time;
    clock.current.published = time;
    setParam?.('time', time);
    paint(time, params.probe ?? 40);
  };
  const coordinateName = kind === 'brick' ? 'x' : 'r';
  const valueLabels = kind === 'brick'
    ? [t('Probe', 'Probe'), t('Pusat O', 'Center O'), t('Sudut A', 'Corner A'), t('Waktu', 'Time')]
    : kind === 'wire'
      ? [t('Probe', 'Probe'), t('Antarmuka', 'Interface'), t('Sisi luar', 'Outer surface'), t('Daya tetap', 'Fixed power')]
      : [t('Probe', 'Probe'), t('Suhu pusat', 'Center temperature'), t('Kalor total', 'Total heat'), t('Fluks di probe', 'Flux at probe')];
  return <div className="space-y-3" data-thermal-spatial={kind}>
    <div className="flex flex-wrap items-center gap-2">
      <AgentButton variant="outline" size="xs" aria-pressed={cutaway} onClick={() => setContextState?.({ cutaway: !cutaway })}>
        {t('Potongan terbuka', 'Open cutaway')}
      </AgentButton>
      {kind === 'wire' && <>
        <AgentButton variant="ghost" size="xs" onClick={() => setParam?.('thickness', 2)}>{t('Tebal 2×', 'Double thickness')}</AgentButton>
        <AgentButton variant="ghost" size="xs" onClick={() => setParam?.('thickness', 5.25)}>{t('Radius kritis', 'Critical radius')}</AgentButton>
      </>}
      {kind === 'brick' && <>
        <AgentButton variant="ghost" size="xs" onClick={() => setTime(0)}>{t('Awal pemanasan', 'Initial state')}</AgentButton>
        <AgentButton variant="ghost" size="xs" onClick={() => setTime(1800)}>{t('Saat 30 menit', 'At 30 minutes')}</AgentButton>
      </>}
    </div>
    <div className="grid min-w-0 items-center gap-3 xl:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
      <SpatialViewport
        className="relative h-[var(--simulation-viewport-height,260px)] min-w-0 w-full rounded-md bg-surface-subtle sm:h-[var(--simulation-viewport-height,310px)] [&:has(>[role=status])]:h-[140px]"
        ariaLabel={t('Medan suhu 3D. Tombol panah memutar kamera; Home mengembalikan sudut pandang.', '3D temperature field. Arrow keys orbit the camera; Home restores the view.')}
        mathLayerAriaLabel={t('Label model panas 3D', '3D thermal model labels')}
        fallbackMessage={t('3D tidak tersedia pada perangkat ini. Profil, warna suhu, probe, dan angka di bawah tetap dapat digunakan.', '3D is unavailable on this device. The profile, temperature strip, probe, and values below remain available.')}
        labels={labels} cameraPosition={kind === 'brick' ? [4.4, 3.1, 5.4] : [4.0, 2.6, 5.2]} fov={40} minDistance={3.5} maxDistance={10}>
        <ThermalScene field={field} frame={frame} cutaway={cutaway} wake={wake} theme={theme} />
      </SpatialViewport>
      <div ref={profileArea} className="min-w-0 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
          <span className="font-medium">{t('Profil pada garis probe', 'Profile along the probe line')}</span>
          <span className="font-mono"><MathExpression latex={coordinateName + '='} /> <output ref={probeCoordinate}>{format.format(initial.probeCoordinate)}</output> mm</span>
        </div>
        <svg viewBox="0 0 400 276" className="w-full overflow-visible" role="img"
          aria-label={t('Profil suhu dan penampang warna. Atur posisi dengan slider Probe; klik kurva untuk memilih posisi.', 'Temperature profile and color section. Use the Probe slider or click the plot to choose a position.')}
          onPointerDown={event => {
            const bounds = event.currentTarget.getBoundingClientRect();
            const x = (event.clientX - bounds.left) * 400 / bounds.width;
            setParam?.('probe', Math.round(Math.min(100, Math.max(0, (x - PLOT.left) / PLOT.width * 100))));
          }}>
          {[0, 0.5, 1].map(fraction => <g key={fraction}>
            <line x1={PLOT.left} x2={PLOT.left + PLOT.width} y1={PLOT.top + fraction * PLOT.height} y2={PLOT.top + fraction * PLOT.height} stroke="var(--border)" strokeDasharray="3 4" />
            <text x={PLOT.left - 9} y={PLOT.top + fraction * PLOT.height} dominantBaseline="middle" textAnchor="end" fill="var(--muted-foreground)" fontSize={plotFont}>
              {format.format(field.temperatureRange[1] - fraction * (field.temperatureRange[1] - field.temperatureRange[0]))}
            </text>
          </g>)}
          <SvgMathLabel x={PLOT.left} y={18} latex={'T\\;({}^\\circ\\mathrm C)'} fontSize={plotFont} height={40} width={240} />
          <line x1={PLOT.left} y1={PLOT.top + PLOT.height} x2={PLOT.left + PLOT.width} y2={PLOT.top + PLOT.height} stroke="var(--muted-foreground)" />
          <path ref={profilePath} fill="none" stroke="var(--primary)" strokeWidth={2.5} />
          <line ref={probeLine} y1={PLOT.top} y2={229} stroke="var(--foreground)" strokeDasharray="3 4" />
          <circle ref={probeDot} r={4.5} fill="var(--primary)" stroke="var(--background)" strokeWidth={1.5} />
          {Array.from({ length: 40 }, (_, index) => <rect key={index} ref={node => { strips.current[index] = node; }}
            x={PLOT.left + index * PLOT.width / 40} y={215} width={PLOT.width / 40 + 0.3} height={14} />)}
          <text x={PLOT.left} y={193} dominantBaseline="middle" textAnchor="middle" fontSize={plotFont} fill="var(--muted-foreground)">{format.format(field.coordinateRange[0])}</text>
          <text x={PLOT.left + PLOT.width} y={193} dominantBaseline="middle" textAnchor="middle" fontSize={plotFont} fill="var(--muted-foreground)">{format.format(field.coordinateRange[1])}</text>
          <SvgMathLabel x={220} y={251} anchor="middle" latex={field.coordinateTex} width={340} height={50} fontSize={plotFont} />
        </svg>
        <div className="flex items-center gap-2 text-[11px] text-muted-foreground" aria-label={t('Skala warna suhu tetap', 'Fixed temperature color scale')}>
          <span>{format.format(field.temperatureRange[0])} °C</span>
          <div className="h-2 flex-1 rounded-full" style={{ background: 'linear-gradient(90deg,' + THERMAL_PALETTE.join(',') + ')' }} />
          <span>{format.format(field.temperatureRange[1])} °C</span>
        </div>
      </div>
    </div>
    <div ref={readout} className="grid grid-cols-2 gap-x-4 gap-y-2 border-t border-border pt-3 sm:grid-cols-4" aria-live="off">
      {field.valueTex.map((latex, index) => <div key={index} className="min-w-0">
        <div className="flex flex-wrap items-center gap-x-1 text-[11px] text-muted-foreground">
          <span>{valueLabels[index]}</span>
          {kind !== 'brick' || index === 0 ? <MathExpression latex={latex} /> : null}
        </div>
        <div className="whitespace-nowrap font-mono text-sm font-medium">
          <output ref={node => { outputs.current[index] = node; }}>{format.format(initial.values[index])}</output>
          <span className="ml-1 text-xs font-normal text-muted-foreground">{field.valueUnits[index]}</span>
        </div>
      </div>)}
    </div>
    {kind === 'wire' && <p className="text-xs leading-relaxed text-muted-foreground">
      {t('Logam berwarna netral: suhu di dalam kawat memerlukan konduktivitas yang tidak diberikan soal.', 'The metal is neutral: the wire interior temperature requires the conductivity missing from the exam.')}
    </p>}
  </div>;
}
