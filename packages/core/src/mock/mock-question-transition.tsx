import type { ReactNode } from 'react';
import { motion, useIsPresent, useReducedMotion } from 'motion/react';
import { TUTOR_EASE } from '@tutor/ui';

export function MockQuestionTransition({ children, onReady }: { children: ReactNode; onReady?: () => void }) {
  const present = useIsPresent();
  const reduced = useReducedMotion();
  return <motion.div
    initial="initial"
    animate="enter"
    exit="exit"
    variants={{ initial: { opacity: 0, y: reduced ? 0 : 6 }, enter: { opacity: 1, y: 0 }, exit: { opacity: 0, y: reduced ? 0 : -4 } }}
    transition={{ duration: reduced ? 0 : 0.16, ease: TUTOR_EASE }}
    onAnimationComplete={(phase) => { if (phase === 'enter') onReady?.(); }}
    inert={!present || undefined}
    aria-hidden={!present || undefined}
    className="min-w-0 space-y-5"
  >{children}</motion.div>;
}
