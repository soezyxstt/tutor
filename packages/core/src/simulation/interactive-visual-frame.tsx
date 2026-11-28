import * as React from 'react';
import { Maximize2, Minimize2 } from 'lucide-react';
import { Button } from '@tutor/ui';
import { useLanguage } from '../i18n/language-provider';

type FrameRenderProps = {
  expanded: boolean;
  titleId: string;
  fullscreenButton: React.ReactNode;
  /** Close synchronously without restoring focus, so an external action can take focus. */
  dismissForAction: () => void;
};

type VisualKind = 'lesson' | 'plot' | 'scene-3d' | 'simulation' | 'custom';
const scrollLocks = new WeakMap<Document, { count: number; previous: string }>();

function lockDocument(doc: Document) {
  let lock = scrollLocks.get(doc);
  if (!lock) {
    lock = { count: 0, previous: doc.documentElement.style.overflow };
    scrollLocks.set(doc, lock);
    doc.documentElement.style.overflow = 'hidden';
  }
  lock.count += 1;
  return () => {
    if (--lock.count === 0) {
      doc.documentElement.style.overflow = lock.previous;
      scrollLocks.delete(doc);
    }
  };
}

/**
 * Enlarge a visual without replacing or moving its DOM underneath React.
 * The same native dialog remains in flow when closed and enters the top layer
 * when opened. Canvas identity, player time, camera and UI SDK controls survive.
 * Viewports can grow using --simulation-viewport-height with an inline fallback.
 */
export function InteractiveVisualFrame({
  label,
  kind = 'custom',
  enabled = true,
  children,
}: {
  label: string;
  kind?: VisualKind;
  enabled?: boolean;
  children: (frame: FrameRenderProps) => React.ReactNode;
}) {
  const { t } = useLanguage();
  const titleId = React.useId();
  const dialog = React.useRef<HTMLDialogElement>(null);
  const trigger = React.useRef<HTMLButtonElement | null>(null);
  const transition = React.useRef<Animation | null>(null);
  const closing = React.useRef(false);
  const releaseScroll = React.useRef<null | (() => void)>(null);
  const [inlineHeight, setInlineHeight] = React.useState(0);
  const [expanded, setExpanded] = React.useState(false);

  function animate(element: HTMLDialogElement, entering: boolean) {
    const view = element.ownerDocument.defaultView;
    const previous = transition.current ? view?.getComputedStyle(element) : undefined;
    const from = previous ? { opacity: previous.opacity, transform: previous.transform } : undefined;
    transition.current?.cancel();
    transition.current = null;
    if (view?.matchMedia?.('(prefers-reduced-motion: reduce)').matches || typeof element.animate !== 'function') return;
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

  function close() {
    const element = dialog.current;
    if (!element?.open || closing.current) return;
    closing.current = true;
    const animation = animate(element, false);
    if (animation) void animation.finished.then(() => { if (element.open) element.close(); }, () => {});
    else element.close();
  }

  function dismissForAction() {
    const element = dialog.current;
    if (!element?.open) return;
    closing.current = true;
    trigger.current = null;
    transition.current?.cancel();
    element.close();
  }

  function toggle(event: React.MouseEvent<HTMLButtonElement>) {
    const element = dialog.current;
    if (!element || closing.current) return;
    if (element.open) { close(); return; }
    if (typeof element.showModal !== 'function') return;
    const height = element.offsetHeight;
    element.showModal();
    setInlineHeight(height);
    trigger.current = event.currentTarget;
    releaseScroll.current = lockDocument(element.ownerDocument);
    setExpanded(true);
    animate(element, true);
    trigger.current.focus({ preventScroll: true });
  }

  React.useEffect(() => () => {
    transition.current?.cancel();
    releaseScroll.current?.();
    releaseScroll.current = null;
  }, []);

  const action = expanded ? t('Keluar dari layar penuh', 'Exit fullscreen') : t('Buka layar penuh', 'Open fullscreen');
  const canOpen = typeof HTMLDialogElement !== 'undefined' && typeof HTMLDialogElement.prototype.showModal === 'function';
  const fullscreenButton = enabled && canOpen ? (
    <Button
      type="button" variant="icon" size="icon-sm" className="shrink-0"
      aria-label={`${label}: ${action}`} title={action} aria-haspopup="dialog"
      aria-expanded={expanded} data-visual-fullscreen-toggle="" onClick={toggle}
    >
      {expanded ? <Minimize2 aria-hidden="true" className="size-3.5" /> : <Maximize2 aria-hidden="true" className="size-3.5" />}
    </Button>
  ) : null;

  return <div data-visual-frame={kind} className="min-w-0" style={expanded ? { minHeight: inlineHeight } : undefined}>
    <dialog ref={dialog} role={expanded ? 'dialog' : 'presentation'} aria-labelledby={expanded ? titleId : undefined}
      data-visual-expanded={expanded ? 'true' : undefined}
      onCancel={(event) => { event.preventDefault(); close(); }}
      onClose={() => {
        transition.current?.cancel();
        transition.current = null;
        closing.current = false;
        releaseScroll.current?.();
        releaseScroll.current = null;
        setExpanded(false);
        trigger.current?.focus({ preventScroll: true });
        trigger.current = null;
      }}
      className={expanded
        ? 'fixed inset-0 m-0 block h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain border-0 bg-background p-4 text-foreground sm:p-8 backdrop:bg-transparent'
        : 'static m-0 block w-full min-w-0 max-w-none overflow-visible border-0 bg-transparent p-0 text-inherit'}
      style={expanded ? { '--simulation-viewport-height': 'clamp(240px, 62dvh, 760px)' } as React.CSSProperties : undefined}
    >
      {children({ expanded, titleId, fullscreenButton, dismissForAction })}
    </dialog>
  </div>;
}
