import * as React from 'react';
import { DiagramMathLayer, MathExpression, useLanguage, type DiagramMathLabel, type DiagramMathLayerHandle, type SimulationRendererProps } from '@tutor/core';
import { resolveColor, useThemeRevision } from '@tutor/ui';
import { advanceThermalTime, lumpedState, plateFlux, TRANSIENT_END, wallState } from './thermal-models';

const number = (value: number, digits = 2) => Number.isFinite(value) ? value.toFixed(digits) : '—';
const clampTime = (time: number) => Math.max(0, Math.min(TRANSIENT_END, time));

export default function ThermalLab({ spec, params, playing, resetSignal, setParam, setPlaying }: SimulationRendererProps) {
  const { t, locale } = useLanguage();
  const theme = useThemeRevision();
  const model = String(spec?.data?.model ?? 'conduction');
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const labelsRef = React.useRef<DiagramMathLayerHandle>(null);
  const temperatureOutput = React.useRef<HTMLOutputElement>(null);
  const timeOutput = React.useRef<HTMLOutputElement>(null);
  const readoutRef = React.useRef<HTMLDivElement>(null);
  const state = React.useRef({ time: clampTime(params.time ?? 0), published: params.time ?? 0, resetSignal });
  const current = React.useRef({ params, playing, setParam, setPlaying });
  current.current = { params, playing, setParam, setPlaying };
  const invalidate = React.useRef<() => void>(() => {});

  React.useEffect(() => {
    if (model === 'transient' && params.time !== undefined && params.time !== state.current.published) {
      state.current.time = clampTime(params.time);
      state.current.published = params.time;
    }
    invalidate.current();
  }, [params, model]);

  React.useEffect(() => {
    if (state.current.resetSignal !== resetSignal) {
      state.current.resetSignal = resetSignal;
      state.current.time = 0;
      state.current.published = 0;
      if (model === 'transient') {
        current.current.playing = false;
        current.current.setPlaying?.(false);
      }
      invalidate.current();
    }
  }, [resetSignal, model]);

  React.useEffect(() => {
    if (model !== 'transient') return;
    if (playing && state.current.time >= TRANSIENT_END) {
      state.current.time = 0;
      state.current.published = 0;
      current.current.setParam?.('time', 0);
    }
    if (!playing) {
      const time = Math.round(state.current.time);
      state.current.published = time;
      current.current.setParam?.('time', time);
    }
    invalidate.current();
  }, [playing, model]);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    let frame = 0;
    let previousTime = 0;
    let lastPaint = 0;
    let lastPublished = 0;
    let disposed = false;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const colors = {
      foreground: resolveColor('var(--foreground)', '#23262b'),
      muted: resolveColor('var(--muted-foreground)', '#596573'),
      background: resolveColor('var(--surface-subtle)', '#f4f6f8'),
      primary: resolveColor('var(--primary)', '#1d4e89'),
      warm: resolveColor('var(--warning)', '#7a4608'),
      border: resolveColor('var(--border)', '#bdc4cd'),
    };
    const publishTime = () => {
      const time = Math.round(state.current.time);
      if (time === state.current.published) return;
      state.current.published = time;
      current.current.setParam?.('time', time);
    };
    const arrow = (x1: number, y: number, x2: number, color = colors.primary) => {
      if (Math.abs(x2 - x1) < 1) return;
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x1, y); ctx.lineTo(x2, y); ctx.stroke();
      const direction = Math.sign(x2 - x1);
      ctx.beginPath(); ctx.moveTo(x2, y); ctx.lineTo(x2 - direction * 7, y - 4); ctx.lineTo(x2 - direction * 7, y + 4); ctx.closePath(); ctx.fill();
    };
    const draw = (now: number) => {
      frame = 0;
      if (disposed) return;
      const { params: p } = current.current;
      const running = model === 'transient' && current.current.playing && !document.hidden;
      if (running) {
        state.current.time = advanceThermalTime(state.current.time, previousTime ? Math.min((now - previousTime) / 1000, 0.1) : 0);
      }
      previousTime = running ? now : 0;
      if (running && now - lastPublished >= 500) { publishTime(); lastPublished = now; }
      if (state.current.time >= TRANSIENT_END && current.current.playing && model === 'transient') {
        current.current.playing = false;
        publishTime();
        current.current.setPlaying?.(false);
      }
      if (!reduced.matches || !running || now - lastPaint >= 250) {
        lastPaint = now;
        const rect = canvas.getBoundingClientRect();
        const width = Math.max(1, rect.width);
        const height = Math.max(1, rect.height);
        const dpr = window.devicePixelRatio || 1;
        if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
          canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
        }
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, width, height);
        ctx.fillStyle = colors.background; ctx.fillRect(0, 0, width, height);
        ctx.font = '12px sans-serif'; ctx.textAlign = 'center';
        const labels: DiagramMathLabel[] = [];
        const label = (id: string, tex: string, x: number, y: number, align: 'left' | 'center' | 'right' = 'center') => {
          labels.push({ id, tex, x, y, align, verticalAlign: 'middle', fontSize: 13, color: colors.foreground });
        };
        const left = 48, right = width - 26, top = 180, bottom = height - 35;
        const axes = (ymin: number, ymax: number, xmax: number) => {
          ctx.strokeStyle = colors.border; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(left, top); ctx.lineTo(left, bottom); ctx.lineTo(right, bottom); ctx.stroke();
          ctx.fillStyle = colors.muted;
          ctx.textAlign = 'right'; ctx.fillText(number(ymax, 0), left - 8, top + 4); ctx.fillText(number(ymin, 0), left - 8, bottom + 4);
          ctx.textAlign = 'center'; ctx.fillText('0', left, bottom + 17); ctx.fillText(String(xmax), right, bottom + 17);
          label('temperature-axis', String.raw`T\;(^\circ\mathrm C)`, left - 20, top - 17, 'left');
          return { x: (fraction: number) => left + fraction * (right - left), y: (temperature: number) => bottom - (temperature - ymin) / (ymax - ymin) * (bottom - top) };
        };
        if (model === 'conduction') {
          const k = p.k ?? 1.5, length = p.length ?? 0.1, delta = p.deltaT ?? 80;
          const first = 20 + delta, second = 20;
          const gradient = ctx.createLinearGradient(left, 0, right, 0);
          gradient.addColorStop(0, delta >= 0 ? colors.warm : colors.primary);
          gradient.addColorStop(1, delta >= 0 ? colors.primary : colors.warm);
          ctx.globalAlpha = 0.17; ctx.fillStyle = gradient; ctx.fillRect(left, 42, right - left, 72); ctx.globalAlpha = 1;
          ctx.strokeStyle = colors.foreground; ctx.lineWidth = 1.5; ctx.strokeRect(left, 42, right - left, 72);
          if (delta !== 0) arrow(delta > 0 ? left + 16 : right - 16, 83, delta > 0 ? right - 16 : left + 16);
          label('first', String.raw`T_1`, left, 25); label('second', String.raw`T_2`, right, 25);
          label('flux', String.raw`q_x^{\prime\prime}`, width / 2, 62);
          label('thickness', String.raw`L`, width / 2, 134);
          ctx.strokeStyle = colors.muted; ctx.beginPath(); ctx.moveTo(left, 126); ctx.lineTo(right, 126); ctx.stroke();
          const scale = axes(Math.min(first, second) - 5, Math.max(first, second) + 5, 1);
          ctx.strokeStyle = colors.primary; ctx.lineWidth = 2.5; ctx.beginPath();
          ctx.moveTo(scale.x(0), scale.y(first)); ctx.lineTo(scale.x(1), scale.y(wallState(k, length, delta, 1).temperature)); ctx.stroke();
          label('position-axis', String.raw`x/L`, width / 2, bottom + 18);
        } else if (model === 'transient') {
          const h = p.h ?? 50, k = p.k ?? 20, initial = p.initial ?? 100, ambient = p.ambient ?? 20;
          const value = lumpedState(h, k, initial, ambient, state.current.time);
          const center = width / 2;
          ctx.fillStyle = initial >= ambient ? colors.warm : colors.primary;
          ctx.globalAlpha = 0.08 + value.ratio * 0.22;
          ctx.beginPath(); ctx.arc(center, 72, 34, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
          ctx.strokeStyle = value.valid ? colors.foreground : colors.warm; ctx.lineWidth = 2; ctx.stroke();
          if (initial !== ambient) {
            const cooling = initial > ambient;
            arrow(cooling ? center - 43 : center - 87, 72, cooling ? center - 87 : center - 43);
            arrow(cooling ? center + 43 : center + 87, 72, cooling ? center + 87 : center + 43);
          }
          label('sphere-temperature', String.raw`T(t)`, center, 72);
          label('ambient', String.raw`T_\infty,\ h`, center, 22);
          label('radius', String.raw`r=10\,\mathrm{mm}`, center, 126);
          const scale = axes(Math.min(initial, ambient) - 5, Math.max(initial, ambient) + 5, TRANSIENT_END);
          ctx.strokeStyle = colors.border; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(left, scale.y(ambient)); ctx.lineTo(right, scale.y(ambient)); ctx.stroke(); ctx.setLineDash([]);
          ctx.strokeStyle = colors.primary; ctx.lineWidth = 2.5; ctx.beginPath();
          for (let i = 0; i <= 100; i++) {
            const temperature = lumpedState(h, k, initial, ambient, TRANSIENT_END * i / 100).temperature;
            if (i === 0) ctx.moveTo(scale.x(0), scale.y(temperature)); else ctx.lineTo(scale.x(i / 100), scale.y(temperature));
          }
          ctx.stroke();
          const x = scale.x(state.current.time / TRANSIENT_END), y = scale.y(value.temperature);
          ctx.strokeStyle = colors.warm; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x, top); ctx.lineTo(x, bottom); ctx.stroke();
          ctx.fillStyle = colors.primary; ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2); ctx.fill();
          label('time-axis', String.raw`t\;(\mathrm s)`, width / 2, bottom + 18);
          if (temperatureOutput.current) temperatureOutput.current.textContent = `${number(value.temperature)} °C`;
          if (timeOutput.current) timeOutput.current.textContent = `${number(state.current.time, 1)} s`;
          if (readoutRef.current) {
            readoutRef.current.dataset.physicalTime = String(state.current.time);
            readoutRef.current.dataset.temperature = String(value.temperature);
          }
        } else {
          const first = p.T1 ?? 700, second = p.T2 ?? 300, epsilon = p.epsilon ?? 0.8;
          const x1 = width * 0.22, x2 = width * 0.78;
          ctx.fillStyle = first >= second ? colors.warm : colors.primary; ctx.globalAlpha = 0.35; ctx.fillRect(x1 - 7, 45, 14, 167);
          ctx.fillStyle = first >= second ? colors.primary : colors.warm; ctx.fillRect(x2 - 7, 45, 14, 167); ctx.globalAlpha = 1;
          ctx.strokeStyle = colors.foreground; ctx.lineWidth = 2; ctx.strokeRect(x1 - 7, 45, 14, 167); ctx.strokeRect(x2 - 7, 45, 14, 167);
          const flux = plateFlux(first, second, epsilon);
          if (flux !== 0) [98, 135, 172].forEach(y => arrow(flux > 0 ? x1 + 18 : x2 - 18, y, flux > 0 ? x2 - 18 : x1 + 18));
          label('first', String.raw`T_1,\ \varepsilon`, x1, 25);
          label('second', String.raw`T_2,\ \varepsilon`, x2, 25);
          label('view-factor', String.raw`F_{12}=1`, width / 2, 239);
          label('flux', String.raw`q_{1\to2}^{\prime\prime}`, width / 2, 70);
          ctx.fillStyle = colors.muted; ctx.textAlign = 'center';
          ctx.fillText(t('Panah menunjukkan fluks bersih.', 'Arrows show the net flux.'), width / 2, 279);
        }
        labelsRef.current?.setLabels(labels);
      }
      if (model === 'transient' && current.current.playing && !document.hidden) frame = requestAnimationFrame(draw);
    };
    const requestDraw = () => { if (!frame && !disposed) frame = requestAnimationFrame(draw); };
    const visibility = () => { previousTime = 0; requestDraw(); };
    invalidate.current = requestDraw;
    const resize = new ResizeObserver(requestDraw); resize.observe(canvas);
    document.addEventListener('visibilitychange', visibility);
    reduced.addEventListener('change', requestDraw);
    requestDraw();
    return () => {
      disposed = true; cancelAnimationFrame(frame); resize.disconnect();
      document.removeEventListener('visibilitychange', visibility);
      reduced.removeEventListener('change', requestDraw);
      invalidate.current = () => {};
    };
  }, [model, theme, t]);

  const lumped = lumpedState(params.h ?? 50, params.k ?? 20, params.initial ?? 100, params.ambient ?? 20, state.current.time);
  const wall = wallState(params.k ?? 1.5, params.length ?? 0.1, params.deltaT ?? 80);
  const flux = plateFlux(params.T1 ?? 700, params.T2 ?? 300, params.epsilon ?? 0.8);
  return <div data-thermal-lab={model} lang={locale} className="space-y-3 bg-surface-subtle p-3">
    <div className="relative h-[330px] w-full">
      <canvas ref={canvasRef} className="block size-full" aria-label={model === 'conduction' ? t('Dinding dan profil suhu linear. Nilai hasil tercantum di bawah.', 'Wall and linear temperature profile. Results appear below.') : model === 'transient' ? t('Bola dan kurva suhu terhadap waktu. Nilai saat ini tercantum di bawah.', 'Sphere and temperature versus time. Current values appear below.') : t('Dua pelat dan arah fluks radiasi bersih. Nilai hasil tercantum di bawah.', 'Two plates and the net radiation flux direction. Results appear below.')} />
      <DiagramMathLayer ref={labelsRef} ariaLabel={t('Label skema dan grafik', 'Schematic and chart labels')} />
    </div>
    <div className="overflow-x-auto text-sm">
      <MathExpression latex={model === 'conduction' ? String.raw`q_x^{\prime\prime}=\frac{k\Delta T}{L},\quad T(x)=T_1-\Delta T\frac{x}{L}` : model === 'transient' ? String.raw`T(t)=T_\infty+(T_i-T_\infty)e^{-t/\tau}` : String.raw`q_{1\to2}^{\prime\prime}=\frac{\sigma(T_1^4-T_2^4)}{2/\varepsilon-1}`} />
    </div>
    <div ref={readoutRef} className="grid grid-cols-2 gap-3 text-xs" aria-live={model === 'transient' ? 'off' : 'polite'}>
      {model === 'transient' ? <>
        <div><p className="text-muted-foreground">{t('Suhu benda', 'Solid temperature')}</p><output ref={temperatureOutput} className="font-mono text-sm">{number(lumped.temperature)} °C</output></div>
        <div><p className="text-muted-foreground">{t('Waktu fisik', 'Physical time')}</p><output ref={timeOutput} className="font-mono text-sm">{number(state.current.time, 1)} s</output></div>
        <div><p className="text-muted-foreground">{t('Konstanta waktu', 'Time constant')}</p><output className="font-mono text-sm">{number(lumped.tau)} s</output></div>
        <div><p className="text-muted-foreground">{t('Bilangan Biot', 'Biot number')}</p><output className="font-mono text-sm">{number(lumped.biot, 4)}</output></div>
      </> : model === 'conduction' ? <>
        <div><p className="text-muted-foreground">{t('Fluks arah +x', 'Flux in the +x direction')}</p><output className="font-mono text-sm">{number(wall.flux)} W/m²</output></div>
        <div><p className="text-muted-foreground">{t('Gradien suhu', 'Temperature gradient')}</p><output className="font-mono text-sm">{number(wall.gradient)} K/m</output></div>
      </> : <>
        <div><p className="text-muted-foreground">{t('Fluks bersih dari pelat 1 ke 2', 'Net flux from plate 1 to 2')}</p><output className="font-mono text-sm">{number(flux)} W/m²</output></div>
        <div><p className="text-muted-foreground">{t('Emisivitas efektif pasangan pelat', 'Effective emissivity of the plate pair')}</p><output className="font-mono text-sm">{number((params.epsilon ?? 0.8) / (2 - (params.epsilon ?? 0.8)), 3)}</output></div>
      </>}
    </div>
    {model === 'transient' && <p className={`text-xs leading-relaxed ${lumped.valid ? 'text-muted-foreground' : 'text-warning'}`}>
      {lumped.valid ? t('Bi < 0,1: model suhu seragam memenuhi syarat. Kurva memakai solusi eksponensial tepat dari neraca energi lumped.', 'Bi < 0.1: the lumped model meets its validity condition. The curve uses the exact exponential solution of the lumped energy balance.') : t('Bi ≥ 0,1: suhu di dalam benda dapat berbeda. Kurva ini hanya hasil model lumped dan tidak cukup untuk memprediksi suhu benda ini.', 'Bi ≥ 0.1: temperature may vary inside the solid. This curve only shows the lumped model and is not an adequate prediction for this solid.')}
    </p>}
    <p className="text-xs leading-relaxed text-muted-foreground">{model === 'transient' ? t('Mengubah h mengubah laju respons; mengubah k menguji syarat Bi. Benda menerima panas bila fluida lebih panas. Animasi tidak mulai sendiri.', 'Changing h changes the response rate; changing k tests the Bi condition. The solid gains heat when the fluid is hotter. Playback starts only when you choose it.') : model === 'conduction' ? t('Ubah satu nilai, lalu bandingkan fluks. Balik tanda ΔT untuk membalik arah panas. Skema dinding tidak memakai skala panjang.', 'Change one value and compare the flux. Reverse ΔT to reverse heat flow. The wall schematic is not drawn to length scale.') : t('Pada suhu sama, fluks bersih nol. Emisivitas 1 memberi batas benda hitam. Balik urutan suhu untuk membalik arah fluks.', 'At equal temperatures, net flux is zero. Emissivity 1 gives the blackbody limit. Reverse the temperature order to reverse the flux.')}</p>
  </div>;
}
