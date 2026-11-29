export const tourSeenKey = 'tutor-course-tour-v1';
const tutorDomain = 'tutor.adihnursyam.com';

export function courseTourCookieDomain(host: string) {
  return host === tutorDomain || host.endsWith('.' + tutorDomain) ? tutorDomain : undefined;
}

export function didSeeCourseTour(view: Window) {
  try {
    if (view.localStorage.getItem(tourSeenKey) === '1') return true;
  } catch { /* Local storage is optional. */ }
  try {
    return !!courseTourCookieDomain(view.location.hostname)
      && view.document.cookie.split(';').some(part => part.trim() === tourSeenKey + '=1');
  } catch { return false; }
}

export function markCourseTourSeen(view: Window) {
  try { view.localStorage.setItem(tourSeenKey, '1'); } catch { /* Keep this visit usable. */ }
  const domain = courseTourCookieDomain(view.location.hostname);
  if (domain && view.location.protocol === 'https:') {
    try { view.document.cookie = `${tourSeenKey}=1; Domain=${domain}; Path=/; Max-Age=31536000; Secure; SameSite=Lax`; } catch { /* The local flag is enough. */ }
  }
}

export function tourSpotlight(rect: Pick<DOMRect, 'left' | 'top' | 'right' | 'bottom'>, width: number, height: number) {
  const left = Math.max(6, rect.left - 6), top = Math.max(6, rect.top - 6);
  const right = Math.min(width - 6, rect.right + 6), bottom = Math.min(height - 6, rect.bottom + 6, top + 160);
  return right > left && bottom > top ? { x: left, y: top, width: right - left, height: bottom - top } : null;
}
