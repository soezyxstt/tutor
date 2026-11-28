import * as React from 'react';
import { LanguageProvider, useLanguage, resolveCourseLocale } from '../i18n';
import { Button, MotionProvider, ThemeProvider, TooltipProvider } from '@tutor/ui';
import type { CourseConfig, LessonItem } from '../types/course';
import { TutorShell } from '../layout/tutor-shell';
import { ProblemView } from '../content/problem-view';
import { MaterialView } from '../content/material-view';
import { PracticeView } from '../content/practice-view';
import { CoreShowcaseView } from '../showcase/core-showcase-view';
import { MockExamView } from '../mock/mock-exam-view';
import { courseWithoutMockSolutions, mockSolutionAccess, type MockReviewGrant } from '../mock/mock-access';
import { mockStorageKey, type MockAttempt } from '../mock/mock-attempt';
import { initializeTutorAgent } from '../ai/agent-runtime';

interface FlatEntry { moduleLabel: string; item: LessonItem }
type AppView = 'lesson' | 'showcase' | 'mock';

function getInitialRoute(entries: FlatEntry[], course: CourseConfig, studyEntries: FlatEntry[]): { view: AppView; itemId: string | null; mockId: string | null } {
  const fallback = { view: 'lesson' as AppView, itemId: studyEntries[0]?.item.id ?? null, mockId: null };
  if (typeof window === 'undefined') return fallback;
  const params = new URLSearchParams(window.location.search);
  if (params.has('mock') && course.mockExams?.length) {
    return { ...fallback, view: 'mock', mockId: course.mockExams.find((exam) => exam.id === params.get('mock'))?.id ?? null };
  }
  if (params.get('view') === 'components' && course.enableShowcase) return { ...fallback, view: 'showcase' };
  const found = entries.find((entry) => entry.item.slug === params.get('item') || entry.item.id === params.get('item'));
  return found ? { ...fallback, itemId: found.item.id } : fallback;
}

export function TutorApp({ course }: { course: CourseConfig }) {
  return <LanguageProvider><LocalizedTutorApp source={course} /></LanguageProvider>;
}

function LocalizedTutorApp({ source }: { source: CourseConfig }) {
  React.useEffect(() => { initializeTutorAgent(); }, []);
  const { locale, t } = useLanguage();
  const localization = React.useMemo(() => resolveCourseLocale(source, locale), [source, locale]);
  const { course } = localization;
  const entries = React.useMemo<FlatEntry[]>(() => course.modules.flatMap((mod) => mod.items.map((item) => ({ moduleLabel: mod.code ? `${mod.code} · ${mod.title}` : mod.title, item }))), [course.modules]);
  const studyCourse = React.useMemo(() => courseWithoutMockSolutions(course), [course]);
  const studyEntries = React.useMemo<FlatEntry[]>(() => studyCourse.modules.flatMap((mod) => mod.items.map((item) => ({ moduleLabel: mod.code ? `${mod.code} · ${mod.title}` : mod.title, item }))), [studyCourse.modules]);
  const initial = React.useMemo(() => getInitialRoute(entries, course, studyEntries), [entries, course, studyEntries]);
  const [activeView, setActiveView] = React.useState<AppView>(initial.view);
  const [activeItemId, setActiveItemId] = React.useState<string | null>(initial.itemId);
  const [activeMockId, setActiveMockId] = React.useState<string | null>(initial.mockId);
  const [returnMockId, setReturnMockId] = React.useState<string | null>(null);
  const [reviewGrant, setReviewGrant] = React.useState<MockReviewGrant | null>(null);
  const [, refreshAccess] = React.useReducer((version: number) => version + 1, 0);
  const activeEntry = entries.find((entry) => entry.item.id === activeItemId) ?? studyEntries[0] ?? null;
  const activeIndex = studyEntries.findIndex((entry) => entry.item.id === activeEntry?.item.id);
  const activeMock = course.mockExams?.find((exam) => exam.id === activeMockId);
  const prevItem = activeIndex > 0 ? studyEntries[activeIndex - 1].item : null;
  const nextItem = activeIndex >= 0 && activeIndex < studyEntries.length - 1 ? studyEntries[activeIndex + 1].item : null;
  const access = mockSolutionAccess(course, activeEntry?.item.id, (key) => typeof window === 'undefined' ? null : window.localStorage.getItem(key), reviewGrant);
  const solutionLocked = access.kind === 'locked';
  const reviewMockId = returnMockId ?? (access.kind === 'review' ? access.examId : null);

  React.useEffect(() => {
    if (activeView !== 'lesson' || access.kind === 'lesson') return;
    const keys = new Set((course.mockExams ?? []).map((exam) => mockStorageKey(course.slug, exam.id)));
    const sync = (event: StorageEvent) => { if (event.key === null || keys.has(event.key)) refreshAccess(); };
    const refresh = () => refreshAccess();
    window.addEventListener('storage', sync);
    window.addEventListener('focus', refresh);
    document.addEventListener('visibilitychange', refresh);
    const timer = solutionLocked ? window.setInterval(refresh, 1000) : undefined;
    return () => {
      window.removeEventListener('storage', sync);
      window.removeEventListener('focus', refresh);
      document.removeEventListener('visibilitychange', refresh);
      if (timer !== undefined) window.clearInterval(timer);
    };
  }, [activeView, access.kind, solutionLocked, course.slug, course.mockExams]);

  const syncUrl = React.useCallback((nextView: AppView, item?: LessonItem, mockId?: string | null) => {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    url.hash = '';
    url.searchParams.delete('view');
    url.searchParams.delete('item');
    url.searchParams.delete('mock');
    if (nextView === 'showcase') url.searchParams.set('view', 'components');
    else if (nextView === 'mock') url.searchParams.set('mock', mockId ?? 'all');
    else if (item) url.searchParams.set('item', item.slug);
    window.history.replaceState({}, '', url.toString());
  }, []);
  const handleSelectItem = React.useCallback((item: LessonItem) => {
    setActiveView('lesson'); setActiveItemId(item.id); setReturnMockId(null); setReviewGrant(null); syncUrl('lesson', item);
  }, [syncUrl]);
  const handleSelectShowcase = React.useCallback(() => { setActiveView('showcase'); setReturnMockId(null); setReviewGrant(null); syncUrl('showcase'); }, [syncUrl]);
  const handleSelectMock = React.useCallback((id: string | null) => { setActiveView('mock'); setActiveMockId(id); setReturnMockId(null); setReviewGrant(null); syncUrl('mock', undefined, id); }, [syncUrl]);
  const handleOpenSolution = (id: string, attempt: MockAttempt) => {
    const solution = entries.find((entry) => entry.item.id === id)?.item;
    if (!solution) return;
    handleSelectItem(solution);
    setReturnMockId(activeMockId);
    if (activeMockId) setReviewGrant({ courseSlug: course.slug, examId: activeMockId, attempt });
    window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  };
  React.useEffect(() => {
    const sync = () => {
      const route = getInitialRoute(entries, course, studyEntries);
      setActiveView(route.view); setActiveItemId(route.itemId); setActiveMockId(route.mockId); setReturnMockId(null); setReviewGrant(null);
    };
    window.addEventListener('popstate', sync);
    return () => window.removeEventListener('popstate', sync);
  }, [entries, course, studyEntries]);
  React.useEffect(() => {
    if (typeof document === 'undefined') return;
    const title = activeView === 'showcase' ? t('Komponen Core UI', 'Core UI components') : activeView === 'mock' ? activeMock?.title ?? t('Mock-up ujian', 'Mock exams') : activeEntry?.item.title;
    document.title = title ? `${title} · ${course.title}` : course.title;
  }, [activeEntry, activeView, activeMock, course.title, t]);
  const sectionLabel = activeView === 'showcase' ? t('Komponen Core UI', 'Core UI components') : activeView === 'mock' ? t('Mock-up ujian', 'Mock exams') : activeEntry?.moduleLabel ?? course.subtitle;

  return <ThemeProvider defaultTheme="light"><MotionProvider><TooltipProvider delayDuration={200}>
    <TutorShell course={studyCourse} activeItem={activeView === 'lesson' && !solutionLocked ? activeEntry?.item ?? null : null} activeView={activeView} activeMockId={activeMockId} sectionLabel={sectionLabel} prevItem={prevItem} nextItem={nextItem} onSelectItem={handleSelectItem} onSelectMock={course.mockExams?.length ? handleSelectMock : undefined} onSelectShowcase={course.enableShowcase ? handleSelectShowcase : undefined}>
      <div className="min-w-0" data-tutor-agent-scope={activeView === 'lesson' && activeEntry && !solutionLocked ? `${course.slug}:${activeEntry.item.id}` : undefined}>
        {activeView === 'lesson' && !solutionLocked && reviewMockId && <Button variant="link" className="mb-5" onClick={() => handleSelectMock(reviewMockId)}>{t('Kembali ke hasil mock-up', 'Back to mock exam results')}</Button>}
        {activeView === 'lesson' && !solutionLocked && activeEntry && localization.missingItemIds.includes(activeEntry.item.id) && <p role="status" className="mb-5 border-l-2 border-border pl-3 text-xs leading-relaxed text-muted-foreground">
          {localization.partiallyTranslatedItemIds.includes(activeEntry.item.id) ? t('Sebagian teks masih memakai bahasa sumber. Terjemahan lengkap belum tersedia.', 'Some text still uses the source language. A full translation is not available yet.') : localization.sourceLanguage === 'id' ? t('Materi ini tersedia dalam Bahasa Indonesia.', 'This lesson is available in Indonesian. Its English translation is not available yet.') : t('Materi ini tersedia dalam bahasa Inggris. Terjemahan Indonesia belum tersedia.', 'This lesson is available in English.')}
        </p>}
        {activeView === 'mock' && activeMockId && localization.missingMockExamIds.includes(activeMockId) && <p role="status" className="mb-5 border-l-2 border-border pl-3 text-sm text-muted-foreground">{t('Sebagian isi mock-up masih memakai bahasa sumber.', 'Some mock exam content still uses the source language.')}</p>}
        {activeView === 'showcase' ? <CoreShowcaseView /> : activeView === 'mock' ? <MockExamView course={course} examId={activeMockId} onSelectExam={handleSelectMock} onOpenSolution={handleOpenSolution} /> : access.kind === 'locked' ? <section className="space-y-4 py-8" data-agent-hidden>
          <h1 className="text-2xl font-semibold tracking-tight">{t('Pembahasan tersedia setelah ujian selesai', 'Solutions unlock after the exam')}</h1>
          <p className="max-w-[60ch] text-base leading-relaxed text-muted-foreground">{t('Selesaikan mock-up yang memuat soal ini untuk membuka pembahasan dan Tutor AI.', 'Finish the mock exam containing this question to open its worked solution and the AI tutor.')}</p>
          <Button size="lg" onClick={() => handleSelectMock(access.examId)}>{t('Buka mock-up', 'Open mock exam')}</Button>
        </section> : activeEntry ? activeEntry.item.kind === 'problem' ? <ProblemView courseSlug={course.slug} courseTitle={course.title} courseAnalysisFormat={course.analysisFormat} problem={activeEntry.item} /> : activeEntry.item.kind === 'practice' ? <PracticeView courseSlug={course.slug} courseTitle={course.title} courseAnalysisFormat={course.analysisFormat} practice={activeEntry.item} /> : <MaterialView courseSlug={course.slug} courseTitle={course.title} courseAnalysisFormat={course.analysisFormat} material={activeEntry.item} /> : <div className="py-12 text-sm text-muted-foreground">{t('Belum ada materi atau soal pada mata kuliah ini.', 'No lessons or problems are available for this course yet.')}</div>}
      </div>
    </TutorShell>
  </TooltipProvider></MotionProvider></ThemeProvider>;
}
