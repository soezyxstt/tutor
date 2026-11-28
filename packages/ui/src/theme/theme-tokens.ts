import { useEffect, useState } from 'react';

/**
 * Resolve a CSS custom property reference like `var(--primary)` against
 * `document.documentElement`. Non-variable strings are returned unchanged.
 */
export function resolveColor(value: string, fallback?: string): string {
  const match = value.match(/^var\((--[\w-]+)\)$/);
  if (!match) return value;
  if (typeof document === 'undefined' || typeof getComputedStyle === 'undefined') {
    return fallback ?? value;
  }
  const resolved = getComputedStyle(document.documentElement)
    .getPropertyValue(match[1])
    .trim();
  return resolved || fallback || '';
}

/**
 * Re-render canvas, SVG, or WebGL views whenever the document theme changes
 * (`class`, `data-theme`, or inline `style` updates on `<html>`).
 */
export function useThemeRevision(): number {
  const [revision, update] = useState(0);
  useEffect(() => {
    if (typeof document === 'undefined' || typeof MutationObserver === 'undefined') {
      return;
    }
    const observer = new MutationObserver(() => update((value) => value + 1));
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class', 'data-theme', 'style'],
    });
    return () => observer.disconnect();
  }, []);
  return revision;
}
