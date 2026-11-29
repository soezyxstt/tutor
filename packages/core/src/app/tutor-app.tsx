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
import { readTutorRoute, tutorRouteParams, type MockMode, type TutorRoute } from '../navigation/app-route';
import { updateUrlSearchParams, useUrlSearch } from '../navigation/url-state';
import { ReferenceTablesProvider } from '../content/reference-tables';
import { lessonReferenceTableUses, lessonReferenceTableLookupUses } from '../content/reference-table-model';
import { readMockSession } from '../mock/mock-session-storage';

interface FlatEntry { moduleLabel: string; item: LessonItem }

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
  const search = useUrlSearch();
  const route = React.useMemo(() => readTutorRoute(search, course), [search, course]);
  const { view: activeView, itemId: activeItemId, mockId: activeMockId } = route;
  const [reviewGrant, setReviewGrant] = React.useState<MockReviewGrant | null>(null);
  const [, refreshAccess] = React.useReducer((version: number) => version + 1, 0);
  const activeEntry = entries.find((entry) => entry.item.id === activeItemId) ?? studyEntries[0] ?? null;
  const activeIndex = studyEntries.findIndex((entry) => entry.item.id === activeEntry?.item.id);
  const activeMock = course.mockExams?.find((exam) => exam.id === activeMockId);
  const prevItem = activeIndex > 0 ? studyEntries[activeIndex - 1].item : null;
  const nextItem = activeIndex >= 0 && activeIndex < studyEntries.length - 1 ? studyEntries[activeIndex + 1].item : null;
  const access = mockSolutionAccess(course, activeEntry?.item.id, (key) => typeof window === 'undefined' ? null : window.localStorage.getItem(key), reviewGrant, Date.now(), { examId: route.mockId, mode: route.mode, questionId: route.questionId });
  const solutionLocked = access.kind === 'locked';
  const reviewMockId = route.mockId ?? (access.kind === 'review' || access.kind === 'study' ? access.examId : null);
  const completedMock = !!activeMock && readMockSession(course.slug, activeMock).attempt?.finishedAt !== undefined;
  const referenceRestricted = activeView === 'lesson' ? solutionLocked : activeView === 'mock' && route.mode !== 'study' && !completedMock;
  const referenceQuestion = activeMock?.questions.find((question) => question.id === route.questionId) ?? activeMock?.questions[0];
  const referenceUses = referenceRestricted ? [] : activeView === 'lesson'
    ? lessonReferenceTableUses(activeEntry?.item) : activeView === 'mock' ? referenceQuestion?.referenceTables ?? [] : [];
  const referenceLookupUses = !referenceRestricted && activeView === 'lesson' ? lessonReferenceTableLookupUses(activeEntry?.item) : referenceUses;

  React.useEffect(() => {
    // A child can restore its question during this commit. Never overwrite that
    // newer URL with the route snapshot from before its effect ran.
    if (window.location.search !== search) return;
    updateUrlSearchParams(tutorRouteParams(route, entries.map((entry) => entry.item)), { history: 'replace' });
  }, [route, entries, search]);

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

  const navigate = React.useCallback((next: TutorRoute) => {
    updateUrlSearchParams(tutorRouteParams(next, entries.map((entry) => entry.item)), { clearHash: true });
  }, [entries]);
  const handleSelectItem = React.useCallback((item: LessonItem) => {
    setReviewGrant(null);
    navigate({ view: 'lesson', itemId: item.id, mockId: null, mode: null, questionId: null });
  }, [navigate]);
  const handleSelectShowcase = React.useCallback(() => {
    setReviewGrant(null);
    navigate({ view: 'showcase', itemId: null, mockId: null, mode: null, questionId: null });
  }, [navigate]);
  const handleSelectMock = React.useCallback((id: string | null) => {
    setReviewGrant(null);
    navigate({ view: 'mock', itemId: null, mockId: id, mode: null, questionId: null });
  }, [navigate]);
  const handleMockMode = (mode: MockMode) => {
    setReviewGrant(null);
    navigate({ ...route, view: 'mock', mode });
  };
  const handleMockQuestion = (questionId: string) => {
    if (!activeMock?.questions.some((question) => question.id === questionId)) return;
    updateUrlSearchParams({ question: questionId }, { history: 'replace' });
  };
  const handleReturnMock = () => {
    const exam = course.mockExams?.find((entry) => entry.id === reviewMockId);
    const questionId = route.questionId ?? exam?.questions.find((question) => question.solutionId === activeItemId)?.id ?? null;
    navigate({ view: 'mock', itemId: null, mockId: reviewMockId, mode: route.mode ?? 'exam', questionId });
  };
  const handleStudySolution = () => {
    if (access.kind !== 'locked') return;
    const exam = course.mockExams?.find((entry) => entry.id === (route.mockId ?? access.examId));
    const question = exam?.questions.find((entry) => entry.id === route.questionId && entry.solutionId === activeItemId)
      ?? exam?.questions.find((entry) => entry.solutionId === activeItemId);
    if (!exam || !question) return;
    setReviewGrant(null);
    navigate({ view: 'lesson', itemId: activeItemId, mockId: exam.id, mode: 'study', questionId: question.id });
  };
  const handleOpenSolution = (id: string, attempt?: MockAttempt) => {
    const solution = entries.find((entry) => entry.item.id === id)?.item;
    const question = activeMock?.questions.find((entry) => entry.id === route.questionId && entry.solutionId === id)
      ?? activeMock?.questions.find((entry) => entry.solutionId === id);
    if (!solution || !activeMock || !question) return;
    setReviewGrant(attempt ? { courseSlug: course.slug, examId: activeMock.id, attempt } : null);
    navigate({ view: 'lesson', itemId: solution.id, mockId: activeMock.id, mode: route.mode ?? (attempt ? 'exam' : 'study'), questionId: question.id });
    window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  };
  React.useEffect(() => {
    if (typeof document === 'undefined') return;
    const title = activeView === 'showcase' ? t('Komponen Core UI', 'Core UI components') : activeView === 'mock' ? activeMock?.title ?? t('Mock-up ujian', 'Mock exams') : activeEntry?.item.title;
    document.title = title ? `${title} · ${course.title}` : course.title;
  }, [activeEntry, activeView, activeMock, course.title, t]);
  const sectionLabel = activeView === 'showcase' ? t('Komponen Core UI', 'Core UI components') : activeView === 'mock' ? t('Mock-up ujian', 'Mock exams') : activeEntry?.moduleLabel ?? course.subtitle;

  return <ThemeProvider defaultTheme="light"><MotionProvider><TooltipProvider delayDuration={200}>
    <ReferenceTablesProvider tables={course.referenceTables ?? []} uses={referenceUses} lookupUses={referenceLookupUses} restricted={referenceRestricted} scopeKey={`${activeView}:${activeItemId ?? activeMockId}:${route.mode}:${route.questionId}`}>
    <TutorShell course={studyCourse} activeItem={activeView === 'lesson' && !solutionLocked ? activeEntry?.item ?? null : null} activeView={activeView} activeMockId={activeMockId} sectionLabel={sectionLabel} prevItem={prevItem} nextItem={nextItem} onSelectItem={handleSelectItem} onSelectMock={course.mockExams?.length ? handleSelectMock : undefined} onSelectShowcase={course.enableShowcase ? handleSelectShowcase : undefined}>
      <div className="min-w-0" data-tutor-agent-scope={activeView === 'lesson' && activeEntry && !solutionLocked ? `${course.slug}:${activeEntry.item.id}` : undefined}>
        {activeView === 'lesson' && !solutionLocked && reviewMockId && <Button variant="link" className="mb-5" onClick={handleReturnMock}>{route.mode === 'study' ? t('Kembali ke pembahasan mock-up', 'Back to mock exam solutions') : t('Kembali ke hasil mock-up', 'Back to mock exam results')}</Button>}
        {activeView === 'lesson' && !solutionLocked && activeEntry && localization.missingItemIds.includes(activeEntry.item.id) && <p role="status" className="mb-5 border-l-2 border-border pl-3 text-xs leading-relaxed text-muted-foreground">
          {localization.partiallyTranslatedItemIds.includes(activeEntry.item.id) ? t('Sebagian teks masih memakai bahasa sumber. Terjemahan lengkap belum tersedia.', 'Some text still uses the source language. A full translation is not available yet.') : localization.sourceLanguage === 'id' ? t('Materi ini tersedia dalam Bahasa Indonesia.', 'This lesson is available in Indonesian. Its English translation is not available yet.') : t('Materi ini tersedia dalam bahasa Inggris. Terjemahan Indonesia belum tersedia.', 'This lesson is available in English.')}
        </p>}
        {activeView === 'mock' && activeMockId && localization.missingMockExamIds.includes(activeMockId) && <p role="status" className="mb-5 border-l-2 border-border pl-3 text-sm text-muted-foreground">{t('Sebagian isi mock-up masih memakai bahasa sumber.', 'Some mock exam content still uses the source language.')}</p>}
        {activeView === 'showcase' ? <CoreShowcaseView /> : activeView === 'mock' ? <MockExamView course={course} examId={activeMockId} mode={route.mode} questionId={route.questionId} onModeChange={handleMockMode} onQuestionChange={handleMockQuestion} onSelectExam={handleSelectMock} onOpenSolution={handleOpenSolution} onSessionChange={refreshAccess} /> : access.kind === 'locked' ? <section className="space-y-4 py-8" data-agent-hidden>
          <h1 className="text-2xl font-semibold tracking-tight">{t('Pilih cara membuka pembahasan', 'Choose how to open solutions')}</h1>
          <p className="max-w-[60ch] text-base leading-relaxed text-muted-foreground">{t('Kerjakan mock-up lalu baca pembahasannya setelah selesai, atau langsung belajar dari pembahasan tanpa menjawab soal.', 'Take the mock exam and review solutions after finishing, or study the solutions now without answering.')}</p>
          <div className="flex flex-wrap gap-3"><Button size="lg" onClick={() => handleSelectMock(access.examId)}>{t('Buka mock-up', 'Open mock exam')}</Button><Button size="lg" variant="outline" onClick={handleStudySolution}>{t('Langsung lihat pembahasan', 'Read solution now')}</Button></div>
        </section> : activeEntry ? activeEntry.item.kind === 'problem' ? <ProblemView courseSlug={course.slug} courseTitle={course.title} courseAnalysisFormat={course.analysisFormat} problem={activeEntry.item} /> : activeEntry.item.kind === 'practice' ? <PracticeView courseSlug={course.slug} courseTitle={course.title} courseAnalysisFormat={course.analysisFormat} practice={activeEntry.item} /> : <MaterialView courseSlug={course.slug} courseTitle={course.title} courseAnalysisFormat={course.analysisFormat} material={activeEntry.item} /> : <div className="py-12 text-sm text-muted-foreground">{t('Belum ada materi atau soal pada mata kuliah ini.', 'No lessons or problems are available for this course yet.')}</div>}
      </div>
    </TutorShell>
    </ReferenceTablesProvider>
  </TooltipProvider></MotionProvider></ThemeProvider>;
}
