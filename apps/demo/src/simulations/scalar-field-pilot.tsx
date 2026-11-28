import * as React from 'react';
import {
  AgentButton,
  DiagramMathLayer,
  useLanguage,
  type DiagramMathLabel,
  type DiagramMathLayerHandle,
  type SimulationRendererProps,
} from '@tutor/core';
import { readEngineeringColors, useThemeRevision } from '@tutor/sim-2d/theme';
import { renderContourField } from '@tutor/sim-2d/contour';
import {
  SlicePlane,
  SpatialViewport,
  SurfacePlot3D,
  VectorField3D,
  type SpatialLabelData,
  type VectorFieldSample,
} from '@tutor/sim-3d';

const COLS = 36;
const ROWS = 36;

function evaluateScalar(x: number, y: number, amplitude: number, spread: number): number {
  const s2 = Math.max(0.15, spread * spread);
  return 25 + amplitude * Math.exp(-(x * x + y * y) / (2 * s2)) * Math.cos(0.9 * x);
}

function evaluateGradient(
  x: number,
  y: number,
  amplitude: number,
  spread: number,
): [number, number] {
  const eps = 1e-3;
  const dTdx =
    (evaluateScalar(x + eps, y, amplitude, spread) -
      evaluateScalar(x - eps, y, amplitude, spread)) /
    (2 * eps);
  const dTdy =
    (evaluateScalar(x, y + eps, amplitude, spread) -
      evaluateScalar(x, y - eps, amplitude, spread)) /
    (2 * eps);
  return [-dTdx, -dTdy];
}

/**
 * Phase 2 pilot simulation showcasing `@tutor/sim-2d/contour` (d3-contour) and
 * `@tutor/sim-3d` (`SpatialViewport`, `SurfacePlot3D`, `VectorField3D`, `SlicePlane`).
 * Loaded exclusively via `registerSimulation()` so heavy 3D/contour libraries
 * never enter `apps/demo`'s main bundle.
 */
export default function ScalarFieldPilot({
  params,
  spec,
  contextState,
  setContextState,
}: SimulationRendererProps) {
  const { t } = useLanguage();
  const revision = useThemeRevision();
  const amplitude = params.amplitude ?? 60;
  const spread = params.spread ?? 0.9;
  const sliceZ = params.sliceZ ?? 0;
  const view = contextState?.view === '3d' ? '3d' : '2d';
  const showSlice = contextState?.slice !== false;

  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const mathLayerRef = React.useRef<DiagramMathLayerHandle>(null);

  const grid = React.useMemo(() => {
    const out = new Float64Array(COLS * ROWS);
    for (let j = 0; j < ROWS; j++) {
      const y = -2 + (4 * j) / (ROWS - 1);
      for (let i = 0; i < COLS; i++) {
        const x = -2 + (4 * i) / (COLS - 1);
        out[j * COLS + i] = evaluateScalar(x, y, amplitude, spread);
      }
    }
    return out;
  }, [amplitude, spread]);

  React.useEffect(() => {
    if (view !== '2d') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const width = Math.max(240, rect.width);
      const height = 260;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const colors = readEngineeringColors();
      const labels: DiagramMathLabel[] = [];
      const padX = 24;
      const padTop = 12;
      const plotW = Math.max(120, width - padX * 2);
      const plotH = height - 42;

      renderContourField(
        ctx,
        grid,
        COLS,
        ROWS,
        [padX, padTop, plotW, plotH],
        {
          thresholds: 10,
          palette: 'inferno',
          unitTex: String.raw`\,^\circ\mathrm{C}`,
          labelPrefix: 'pilot',
          labelColor: colors.muted,
        },
        labels,
      );
      mathLayerRef.current?.setLabels(labels);
    };

    draw();
    const observer = new ResizeObserver(draw);
    observer.observe(canvas);
    return () => {
      observer.disconnect();
      mathLayerRef.current?.clear();
    };
  }, [grid, view, revision]);

  const surfaceFn = React.useCallback(
    (x: number, y: number) => evaluateScalar(x, y, amplitude, spread),
    [amplitude, spread],
  );

  const vectorSamples = React.useMemo<VectorFieldSample[]>(() => {
    const samples: VectorFieldSample[] = [];
    for (let iy = -2; iy <= 2; iy++) {
      for (let ix = -2; ix <= 2; ix++) {
        const x = ix * 0.75;
        const y = iy * 0.75;
        const [gx, gy] = evaluateGradient(x, y, amplitude, spread);
        samples.push({
          origin: [x * 0.9, 0.85, y * 0.9],
          vector: [gx * 0.015, 0, gy * 0.015],
        });
      }
    }
    return samples;
  }, [amplitude, spread]);

  const spatialLabels = React.useMemo<SpatialLabelData[]>(
    () => [
      { id: 'axis-x', label: 'x', tex: 'x', position: [2.1, -0.5, 0] },
      { id: 'axis-y', label: 'y', tex: 'y', position: [0, -0.5, 2.1] },
      { id: 'axis-t', label: 'T(x,y)', tex: 'T(x,y)', position: [0, 1.35, 0] },
    ],
    [],
  );

  const sliceEvaluate = React.useCallback(
    (x: number, _y: number, z: number) => evaluateScalar(x / 0.9, z / 0.9, amplitude, spread),
    [amplitude, spread],
  );

  const title = spec?.title ?? 'Pilot Medan Skalar 2D/3D';

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-1.5">
        <AgentButton
          size="xs"
          variant={view === '2d' ? 'secondary' : 'ghost'}
          aria-label={`${title}: ${t('Tampilkan kontur 2D', 'Show 2D contour')}`}
          aria-pressed={view === '2d'}
          onClick={() => setContextState?.({ view: '2d' })}
        >
          {t('Kontur 2D', '2D Contour')}
        </AgentButton>
        <AgentButton
          size="xs"
          variant={view === '3d' ? 'secondary' : 'ghost'}
          aria-label={`${title}: ${t('Tampilkan permukaan 3D', 'Show 3D surface')}`}
          aria-pressed={view === '3d'}
          onClick={() => setContextState?.({ view: '3d' })}
        >
          {t('Permukaan & Medan 3D', '3D Surface & Field')}
        </AgentButton>
        {view === '3d' && (
          <AgentButton
            size="xs"
            variant={showSlice ? 'secondary' : 'ghost'}
            aria-label={`${title}: ${t('Tampilkan bidang iris', 'Toggle slice plane')}`}
            aria-pressed={showSlice}
            onClick={() => setContextState?.({ slice: !showSlice })}
          >
            {t('Bidang Iris', 'Slice Plane')}
          </AgentButton>
        )}
      </div>

      {view === '2d' ? (
        <div className="relative">
          <canvas
            ref={canvasRef}
            className="block w-full rounded"
            style={{ height: 260 }}
            aria-label={t(
              'Peta kontur isoterm 2D dari medan suhu.',
              '2D isotherm contour map of the temperature field.',
            )}
          />
          <DiagramMathLayer
            ref={mathLayerRef}
            ariaLabel={t('Skala suhu kontur 2D', '2D contour temperature scale')}
          />
        </div>
      ) : (
        <SpatialViewport
          className="relative h-[300px] w-full overflow-hidden rounded border border-border"
          labels={spatialLabels}
          ariaLabel={t(
            'Permukaan 3D medan suhu dan vektor fluks panas. Gunakan tombol panah untuk memutar kamera.',
            '3D temperature surface and heat flux vector field. Use arrow keys to orbit the camera.',
          )}
          fallbackMessage={t(
            '3D memerlukan WebGL. Pilih Kontur 2D untuk melanjutkan.',
            '3D requires WebGL. Select 2D Contour to continue.',
          )}
        >
          <SurfacePlot3D fn={surfaceFn} palette="thermal" resolution={28} />
          <VectorField3D samples={vectorSamples} color="#0f766e" />
          {showSlice && (
            <SlicePlane
              axis="z"
              position={sliceZ}
              evaluate={sliceEvaluate}
              palette="thermal"
              opacity={0.45}
            />
          )}
        </SpatialViewport>
      )}
    </div>
  );
}
