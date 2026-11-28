import type { CourseConfig } from '@tutor/core';
import archivedQuestionIds from './content/legacy-question-ids.json';

// Exact IDs from the preserved Perpan archive's content/*.json (275 questions).
// New or arbitrary fragments must not become redirects.
const archivedIds = new Set(archivedQuestionIds);
const mockFragment = /^(?:mc(?:0[1-9]|[1-3][0-9]|40)|es0[1-8])$/;
const mockPaths = new Set(['/mock-up3', '/mock-up3/', '/mock-up3.html']);
type LegacyRoute = { kind: 'replace-url' | 'open-archive'; href: string };

export function resolveLegacyHeatLink(href: string, course: Pick<CourseConfig, 'modules' | 'mockExams'>): LegacyRoute | null {
  const url = new URL(href);
  if (!url.hash || url.searchParams.has('item')) return null;
  let id: string;
  try { id = decodeURIComponent(url.hash.slice(1)); } catch { return null; }

  // Static redirects retain the old fragment at /?mock=all. Keep old mock
  // deep links in their archive rather than bypassing the new exam review gate.
  const redirectedMock = url.pathname === '/' && url.searchParams.size === 1 && url.searchParams.get('mock') === 'all';
  const originalMock = mockPaths.has(url.pathname) && url.search === '';
  if ((redirectedMock || originalMock) && mockFragment.test(id)) {
    return { kind: 'open-archive', href: 'https://perpan.pages.dev/mock-up3#' + id };
  }

  // A current query or another path belongs to the current app, not this bridge.
  if (url.pathname !== '/' || url.search !== '' || !archivedIds.has(id)) return null;
  const mockSolutions = new Set((course.mockExams ?? []).flatMap(exam => exam.questions.flatMap(question => question.solutionId ? [question.solutionId] : [])));
  const item = course.modules.flatMap(module => module.items).find(candidate =>
    candidate.id === 'ht-' + id && candidate.kind === 'problem' && candidate.exam && !mockSolutions.has(candidate.id));
  if (!item) return { kind: 'open-archive', href: 'https://perpan.pages.dev/#' + id };
  url.hash = '';
  url.searchParams.set('item', item.slug);
  return { kind: 'replace-url', href: url.href };
}

/** Returns true only when navigation leaves this app. Call before mounting Tutor. */
export function applyLegacyHeatLink(course: Pick<CourseConfig, 'modules' | 'mockExams'>): boolean {
  if (typeof window === 'undefined') return false;
  const route = resolveLegacyHeatLink(window.location.href, course);
  if (!route) return false;
  if (route.kind === 'replace-url') {
    window.history.replaceState(window.history.state, '', route.href);
    return false;
  }
  window.location.replace(route.href);
  return true;
}
