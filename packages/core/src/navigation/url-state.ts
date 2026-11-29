import * as React from 'react';

export type UrlHistoryMode = 'push' | 'replace';
export type UrlParamPatch = Readonly<Record<string, string | null | undefined>>;
export interface UrlUpdateOptions {
  history?: UrlHistoryMode;
  /** Clear an old lesson anchor only when moving to a different page. */
  clearHash?: boolean;
}

const URL_CHANGE_EVENT = 'tutor:url-change';

/** Repeated values are ambiguous, even when one of them would be valid. */
export function singleSearchParam(params: URLSearchParams, key: string): string | null {
  const values = params.getAll(key);
  return values.length === 1 ? values[0] : null;
}

/** Patch only keys owned by this control; retain other controls and link anchors. */
export function patchUrlSearchParams(href: string, patch: UrlParamPatch, options: Pick<UrlUpdateOptions, 'clearHash'> = {}): string {
  const url = new URL(href);
  for (const [key, value] of Object.entries(patch)) {
    if (value === undefined) continue;
    if (value === null) url.searchParams.delete(key);
    else url.searchParams.set(key, value);
  }
  if (options.clearHash) url.hash = '';
  return url.href;
}

/** History writes never scroll, lose history.state, or emit an event for a no-op. */
export function updateUrlSearchParams(patch: UrlParamPatch, options: UrlUpdateOptions = {}): void {
  if (typeof window === 'undefined') return;
  const next = patchUrlSearchParams(window.location.href, patch, options);
  if (next === window.location.href) return;
  window.history[options.history === 'replace' ? 'replaceState' : 'pushState'](window.history.state, '', next);
  window.dispatchEvent(new window.Event(URL_CHANGE_EVENT));
}

function subscribeUrlSearch(onChange: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  window.addEventListener('popstate', onChange);
  window.addEventListener(URL_CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener('popstate', onChange);
    window.removeEventListener(URL_CHANGE_EVENT, onChange);
  };
}

function getUrlSearch(): string {
  return typeof window === 'undefined' ? '' : window.location.search;
}

/** All selects, tabs and routes share the same browser history subscription. */
export function useUrlSearch(): string {
  return React.useSyncExternalStore(subscribeUrlSearch, getUrlSearch, () => '');
}

/**
 * A bounded navigation value for controlled Select/Tabs/ToggleGroup components.
 * Do not use this hook for answers, drafts, credentials, or personal form input.
 */
export function useUrlState<T extends string>(
  key: string,
  values: readonly T[],
  fallback: T,
  options: Pick<UrlUpdateOptions, 'history'> = {},
): readonly [T, (next: string) => void] {
  const search = useUrlSearch();
  const params = new URLSearchParams(search);
  const raw = singleSearchParam(params, key);
  const valid = raw !== null && values.includes(raw as T);
  const value = valid ? raw as T : fallback;
  const needsNormalization = params.has(key) && (!valid || value === fallback);

  React.useEffect(() => {
    if (needsNormalization && getUrlSearch() === search) updateUrlSearchParams({ [key]: null }, { history: 'replace' });
  }, [key, search, needsNormalization]);

  const onChange = React.useCallback((next: string) => {
    if (!values.includes(next as T)) return;
    updateUrlSearchParams({ [key]: next === fallback ? null : next }, options);
  }, [key, values, fallback, options.history]);
  return [value, onChange] as const;
}
