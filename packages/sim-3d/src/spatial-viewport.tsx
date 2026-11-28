import {
  Component,
  Suspense,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import type { OrbitControls as OrbitType } from 'three-stdlib';
import { DiagramMathLayer, type DiagramMathLayerHandle } from '@tutor/core';
import { resolveColor, useThemeRevision } from '@tutor/ui';
import { supportsWebGL2 } from './capabilities';
import { SpatialLabels, type SpatialLabelData } from './spatial-labels';

export interface SpatialViewportProps {
  children: ReactNode;
  labels?: SpatialLabelData[];
  ariaLabel: string;
  mathLayerAriaLabel?: string;
  fallbackMessage?: string;
  caption?: ReactNode;
  className?: string;
  cameraPosition?: [number, number, number];
  fov?: number;
  minDistance?: number;
  maxDistance?: number;
  enablePan?: boolean;
  frameloop?: 'always' | 'demand' | 'never';
}

function DefaultWebGLFallback({ message }: { message: string }) {
  return (
    <div
      role="status"
      style={{
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
        textAlign: 'center',
        fontSize: 13,
        lineHeight: 1.7,
        color: 'var(--muted-foreground)',
      }}
    >
      {message}
    </div>
  );
}

class CanvasErrorBoundary extends Component<
  { children: ReactNode; fallbackMessage: string },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (
      <DefaultWebGLFallback message={this.props.fallbackMessage} />
    ) : (
      this.props.children
    );
  }
}

/**
 * Shared accessible 3D viewport with WebGL2 capability guard, error boundary,
 * keyboard camera orbit (`Arrow*` + `Home`), theme-adaptive background,
 * `frameloop="demand"` default, and sibling `DiagramMathLayer` projection.
 */
export function SpatialViewport({
  children,
  labels = [],
  ariaLabel,
  mathLayerAriaLabel = '3D model mathematical labels',
  fallbackMessage = '3D memerlukan WebGL. Pilih 2D untuk melanjutkan.',
  caption,
  className,
  cameraPosition = [3.4, 2.5, 5.8],
  fov = 39,
  minDistance = 3,
  maxDistance = 10,
  enablePan = false,
  frameloop = 'demand',
}: SpatialViewportProps) {
  useThemeRevision();
  const [webGLAvailable] = useState(supportsWebGL2);
  const background = resolveColor('var(--surface-subtle)');
  const foreground = resolveColor('var(--foreground)');
  const controls = useRef<OrbitType>(null);
  const mathLayer = useRef<DiagramMathLayerHandle>(null);

  return (
    <div
      className={className}
      tabIndex={0}
      role="group"
      aria-label={ariaLabel}
      onKeyDown={(e) => {
        const c = controls.current;
        if (!c) return;
        if (
          ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home'].includes(
            e.key,
          )
        ) {
          e.preventDefault();
          if (e.key === 'Home') {
            c.reset();
            return;
          }
          c.setAzimuthalAngle(
            c.getAzimuthalAngle() +
              (e.key === 'ArrowLeft' ? -0.2 : e.key === 'ArrowRight' ? 0.2 : 0),
          );
          c.setPolarAngle(
            Math.max(
              0.2,
              Math.min(
                Math.PI - 0.2,
                c.getPolarAngle() +
                  (e.key === 'ArrowUp'
                    ? -0.15
                    : e.key === 'ArrowDown'
                      ? 0.15
                      : 0),
              ),
            ),
          );
          c.update();
        }
      }}
    >
      {webGLAvailable ? (
        <CanvasErrorBoundary fallbackMessage={fallbackMessage}>
          <Canvas
            fallback={<DefaultWebGLFallback message={fallbackMessage} />}
            camera={{ position: cameraPosition, fov }}
            dpr={[1, 1.7]}
            frameloop={frameloop}
          >
            <color attach="background" args={[background]} />
            <ambientLight intensity={1.6} />
            <directionalLight position={[3, 5, 4]} intensity={2.2} />
            <Suspense fallback={null}>
              {children}
              <SpatialLabels
                labels={labels}
                layer={mathLayer}
                foreground={foreground}
              />
            </Suspense>
            <OrbitControls
              ref={controls}
              enablePan={enablePan}
              minDistance={minDistance}
              maxDistance={maxDistance}
            />
          </Canvas>
          <DiagramMathLayer ref={mathLayer} ariaLabel={mathLayerAriaLabel} />
          {labels.length > 0 && (
            <span className="sr-only">
              {labels.map(({ label }) => label).join('; ')}
            </span>
          )}
          {caption}
        </CanvasErrorBoundary>
      ) : (
        <DefaultWebGLFallback message={fallbackMessage} />
      )}
    </div>
  );
}
