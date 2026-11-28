import type { ComponentProps } from 'react';
import { cn } from '../lib/utils';
import { Collapsible as CollapsiblePrimitive } from 'radix-ui';

const Collapsible = CollapsiblePrimitive.Root;
const CollapsibleTrigger = CollapsiblePrimitive.Trigger;
function CollapsibleContent({ className, ...props }: ComponentProps<typeof CollapsiblePrimitive.Content>) {
  return <CollapsiblePrimitive.Content
    className={cn('tutor-collapsible-content overflow-hidden', className)}
    {...props}
  />;
}

export { Collapsible, CollapsibleTrigger, CollapsibleContent };
