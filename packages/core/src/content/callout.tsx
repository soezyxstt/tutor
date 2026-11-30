import type { ReactNode } from 'react';
import { cn } from '@tutor/ui';

export type CalloutTone = 'note' | 'formula' | 'answer' | 'tip' | 'warning';

const toneStyles: Record<CalloutTone, { border: string; bg: string; label: string }> = {
  note: {
    border: 'border-l-border',
    bg: 'bg-muted/35',
    label: 'text-muted-foreground',
  },
  formula: {
    border: 'border-l-primary',
    bg: 'bg-primary/[0.04]',
    label: 'text-primary',
  },
  answer: {
    border: 'border-l-success',
    bg: 'bg-success/[0.05]',
    label: 'text-success',
  },
  tip: {
    border: 'border-l-primary/70',
    bg: 'bg-primary/[0.035]',
    label: 'text-primary',
  },
  warning: {
    border: 'border-l-warning',
    bg: 'bg-warning/[0.06]',
    label: 'text-warning',
  },
};

export function Callout({
  tone = 'note',
  label,
  children,
  className,
}: {
  tone?: CalloutTone;
  label?: string;
  children: ReactNode;
  className?: string;
}) {
  const style = toneStyles[tone];
  return (
    <aside
      data-slot="callout"
      className={cn(
        'border-l-2 py-2 pr-3.5 pl-4',
        style.border,
        style.bg,
        className
      )}
    >
      {label && (
        <div className={cn('mb-1.5 text-xs font-semibold', style.label)}>
          {label}
        </div>
      )}
      <div className="min-w-0">{children}</div>
    </aside>
  );
}
