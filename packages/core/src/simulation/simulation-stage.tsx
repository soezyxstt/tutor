import { useLanguage } from '../i18n/language-provider';
import * as React from 'react';
import { BotMessageSquare, Maximize2, Minimize2, Pause, Play, RotateCcw } from 'lucide-react';
import { Button, Skeleton } from '@tutor/ui';
import { AgentButton, AgentSlider } from '../ai/agent-controls';
import type { SimulationSpec } from '../types/course';
import { useTutorStore } from '../store/tutor-store';
import { clearSimulationContextState, getSimulationComponent, updateSimulationContextState, useSimulationContextState } from './simulation-registry';
import type { SimulationContextState } from './simulation-registry';

export function SimulationStage({
  courseSlug,
  spec,
  aiAnchorId,
}: {
  courseSlug: string;
  spec: SimulationSpec;
  aiAnchorId?: string;
}) {
  const simKey = `${courseSlug}:${spec.id}`;
  const contextState = useSimulationContextState(simKey);
  const setContextState = React.useCallback((patch: SimulationContextState) => updateSimulationContextState(simKey, patch), [simKey]);
  React.useEffect(() => () => clearSimulationContextState(simKey), [simKey]);
  const { t } = useLanguage();
  const storedParams = useTutorStore((s) => s.simParams[simKey]);
  const setSimParam = useTutorStore((s) => s.setSimParam);
  const resetSimParams = useTutorStore((s) => s.resetSimParams);
  const openInlineAi = useTutorStore((s) => s.openInlineAi);

  const [playing, setPlaying] = React.useState(() => spec.playback !== false && (spec.defaultPlaying ?? true));
  const [resetSignal, setResetSignal] = React.useState(0);

  // Promote the existing renderer into the browser top layer. Portaling a second
  // renderer would recreate WebGL and register a second set of tutor controls.
  const dialog = React.useRef<HTMLDialogElement>(null);
  const trigger = React.useRef<HTMLElement | null>(null);
  const transition = React.useRef<Animation | null>(null);
  const closing = React.useRef(false);
  const [inlineHeight, setInlineHeight] = React.useState(0);
  const titleId = React.useId();
  const [expanded, setExpanded] = React.useState(false);
  React.useEffect(() => {
    if (!expanded) return;
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    return () => { document.documentElement.style.overflow = previous; };
  }, [expanded]);

  function animateDialog(element: HTMLDialogElement, entering: boolean) {
    const current = transition.current && getComputedStyle(element);
    const from = current ? { opacity: current.opacity, transform: current.transform } : undefined;
    transition.current?.cancel();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !element.animate) return;
    const shown = { opacity: 1, transform: 'translateY(0)' };
    const hidden = { opacity: 0, transform: 'translateY(8px)' };
    const animation = element.animate(entering ? [hidden, shown] : [from ?? shown, hidden], {
      duration: entering ? 180 : 140,
      easing: entering ? 'ease-out' : 'ease-in',
      fill: 'both',
    });
    transition.current = animation;
    return animation;
  }

  function closeFullscreen() {
    const element = dialog.current;
    if (!element?.open || closing.current) return;
    closing.current = true;
    const animation = animateDialog(element, false);
    if (animation) {
      void animation.finished.then(() => element.close(), () => {});
    } else {
      element.close();
    }
  }

  React.useEffect(() => () => transition.current?.cancel(), []);

  const defaults = React.useMemo(() => {
    const map: Record<string, number> = {};
    for (const p of spec.params) {
      map[p.key] = p.defaultValue;
    }
    return map;
  }, [spec.params]);

  const activeParams = React.useMemo(
    () => ({ ...defaults, ...(storedParams ?? {}) }),
    [defaults, storedParams]
  );

  const SimComponent = getSimulationComponent(spec.type);
  const setParam = React.useCallback((key: string, value: number) => {
    const definition = spec.params.find((param) => param.key === key);
    if (!definition || !Number.isFinite(value)) return;
    setSimParam(simKey, key, Math.min(definition.max, Math.max(definition.min, value)));
  }, [spec.params, simKey, setSimParam]);

  return (
    <div style={expanded ? { minHeight: inlineHeight } : undefined}>
    <dialog ref={dialog} role={expanded ? 'dialog' : 'presentation'} aria-labelledby={expanded ? titleId : undefined}
      onCancel={(event) => { event.preventDefault(); closeFullscreen(); }}
      onClose={() => {
        transition.current?.cancel();
        transition.current = null;
        closing.current = false;
        setExpanded(false);
        trigger.current?.focus({ preventScroll: true });
      }}
      className={expanded
        ? 'fixed inset-0 m-0 block h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain border-0 bg-background p-4 text-foreground sm:p-8 backdrop:bg-transparent'
        : 'static m-0 block w-full min-w-0 max-w-none overflow-visible border-0 bg-transparent p-0 text-inherit'}
      style={expanded ? { '--simulation-viewport-height': 'clamp(240px, 62dvh, 760px)' } as React.CSSProperties : undefined}>
    <figure data-simulation-id={spec.id} data-playback={spec.playback === false ? 'static' : 'animated'} className={expanded ? "mx-auto grid w-full max-w-screen-xl content-center gap-4 sm:min-h-[calc(100dvh-4rem)]" : "space-y-3 border-y border-border py-4"}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <figcaption id={titleId} className="min-w-0 text-sm font-medium text-foreground">
          {spec.title}
        </figcaption>

        <div className="flex shrink-0 items-center gap-1">
          {spec.playback !== false && <AgentButton
            variant="icon"
            size="icon-sm"
            aria-label={`${spec.title}: ${playing ? t('Jeda simulasi', 'Pause simulation') : t('Jalankan simulasi', 'Play simulation')}`}
            title={playing ? t('Jeda', 'Pause') : t('Jalankan', 'Play')}
            onClick={() => setPlaying((p) => !p)}
          >
            {playing ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
          </AgentButton>}
          <AgentButton
            variant="icon"
            size="icon-sm"
            aria-label={`${spec.title}: ${t('Reset parameter simulasi', 'Reset simulation parameters')}`}
            title={t("Reset parameter", "Reset parameters")}
            onClick={() => {
              clearSimulationContextState(simKey);
              resetSimParams(simKey, defaults);
              setResetSignal((n) => n + 1);
            }}
          >
            <RotateCcw className="size-3.5" />
          </AgentButton>
          {SimComponent && <AgentButton variant="icon" size="icon-sm"
            aria-label={spec.title + ': ' + (expanded ? t('Keluar dari layar penuh', 'Exit fullscreen') : t('Buka layar penuh', 'Open fullscreen'))}
            title={expanded ? t('Keluar dari layar penuh', 'Exit fullscreen') : t('Buka layar penuh', 'Open fullscreen')}
            aria-haspopup="dialog" aria-expanded={expanded}
            onClick={(event) => {
              const element = dialog.current;
              if (!element) return;
              if (element.open) { closeFullscreen(); return; }
              setInlineHeight(element.offsetHeight);
              trigger.current = event.currentTarget;
              element.showModal();
              animateDialog(element, true);
              setExpanded(true);
              trigger.current.focus({ preventScroll: true });
            }}>
            {expanded ? <Minimize2 className="size-3.5" /> : <Maximize2 className="size-3.5" />}
          </AgentButton>}
          {aiAnchorId && (
            <Button
              variant="ghost"
              size="xs"
              onClick={() => {
                if (dialog.current?.open) {
                  trigger.current = null;
                  dialog.current.close();
                }
                openInlineAi(aiAnchorId, {
                  draftPrompt: t(`Bantu saya memahami pengaruh parameter pada simulasi "${spec.title}".`, `Help me understand how the parameters affect "${spec.title}".`),
                });
              }}
            >
              <BotMessageSquare className="size-3 text-primary" />
              <span>{t("Uji via AI", "Ask AI")}</span>
            </Button>
          )}
        </div>
      </div>

      {/* Lazy-loaded canvas/3D viewport */}
      <div className="overflow-hidden rounded-md">
        {SimComponent ? (
          <React.Suspense
            fallback={
              <div className="space-y-2 bg-surface-subtle p-4">
                <Skeleton className="h-3 w-48" />
                <Skeleton className="h-[180px] w-full" />
              </div>
            }
          >
            <SimComponent
              key={spec.id}
              spec={spec}
              params={activeParams}
              playing={spec.playback !== false && playing}
              resetSignal={resetSignal}
              setParam={setParam}
              setPlaying={setPlaying}
              contextState={contextState}
              setContextState={setContextState}
            />
          </React.Suspense>
        ) : (
          <div className="flex h-[180px] items-center justify-center bg-surface-subtle text-xs text-muted-foreground">
            {t('Simulasi ini belum tersedia.', 'This simulation is not available yet.')}
          </div>
        )}
      </div>

      {/* Responsive parameter sliders */}
      <div className="grid grid-cols-1 gap-x-6 gap-y-3 pt-1 sm:grid-cols-3">
        {spec.params.map((p) => {
          const val = activeParams[p.key] ?? p.defaultValue;
          return (
            <div key={p.key} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">{p.label}</span>
                <span className="font-mono font-medium text-foreground">
                  {new Intl.NumberFormat(undefined, { maximumFractionDigits: 8 }).format(val)}
                  {p.unit ? ` ${p.unit}` : ''}
                </span>
              </div>
              <AgentSlider
                aria-label={`${spec.title}: ${p.label}`}
                value={[val]}
                min={p.min}
                max={p.max}
                step={p.step}
                onValueChange={([next]) => {
                  if (typeof next === 'number') {
                    setParam(p.key, next);
                  }
                }}
              />
            </div>
          );
        })}
      </div>

      {spec.caption && (
        <p className="text-xs leading-relaxed text-muted-foreground">
          {spec.caption}
        </p>
      )}
    </figure>
    </dialog>
    </div>
  );
}
