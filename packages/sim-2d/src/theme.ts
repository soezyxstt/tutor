import { resolveColor, useThemeRevision } from '@tutor/ui';

export { resolveColor, useThemeRevision };

export interface EngineeringColors {
  ink: string;
  muted: string;
  line: string;
  surface: string;
  accent: string;
  inertia: string;
}

/**
 * Read theme-adaptive engineering diagram colors from CSS custom properties on
 * `document.documentElement`.
 */
export function readEngineeringColors(): EngineeringColors {
  return {
    ink: resolveColor('var(--foreground)', '#1c1917'),
    muted: resolveColor('var(--muted-foreground)', '#57534e'),
    line: resolveColor('var(--border)', '#d6d3d1'),
    surface: resolveColor('var(--surface-subtle)', '#f5f5f4'),
    accent: resolveColor('var(--primary)', '#216750'),
    inertia: resolveColor('var(--muted-foreground)', '#57534e'),
  };
}
