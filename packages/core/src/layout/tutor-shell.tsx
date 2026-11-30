import { useLanguage } from '../i18n/language-provider';
import * as React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import {
  PageTransition,
  Sheet,
  SheetContent,
  SheetTitle,
  TUTOR_EASE,
  cn,
} from '@tutor/ui';
import type { CourseConfig, LessonItem, ProblemItem } from '../types/course';
import { useTutorStore, type ReadingFontSize } from '../store/tutor-store';
import { TutorSidebarContent } from './tutor-sidebar';
import { TutorTopbar } from './tutor-topbar';
import { QuickSearchDialog } from './quick-search-dialog';
import { CourseTour } from './course-tour';
import { resolveProblemVisualization } from '../ai/problem-visualization';
import { SelectionAiPopover } from '../ai/selection-ai-popover';

const fontSizeScale: Record<ReadingFontSize, string> = {
  sm: '[&_.tutor-prose]:text-[14.5px] [&_.tutor-math]:text-[14.5px]',
  md: '[&_.tutor-prose]:text-[15.5px] [&_.tutor-math]:text-[15.5px]',
  lg: '[&_.tutor-prose]:text-[17px] [&_.tutor-math]:text-[17px]',
};

function getPrimaryAnchorId(
  courseSlug: string,
  item: LessonItem | null
): string | null {
  if (!item) return null;
  const itemKey = `${courseSlug}:${item.id}`;
  if (item.kind === 'problem') return `${itemKey}:statement`;
  if (item.kind === 'material') return `${itemKey}:material`;
  return `${itemKey}:q:${item.questions[0]?.id ?? 'main'}`;
}

export function TutorShell({
  course,
  activeItem,
  activeView,
  activeMockId,
  sectionLabel,
  prevItem,
  nextItem,
  onSelectItem,
  onSelectShowcase,
  onSelectMock,
  children,
}: {
  course: CourseConfig;
  activeItem: LessonItem | null;
  activeView: 'lesson' | 'showcase' | 'mock';
  activeMockId?: string | null;
  sectionLabel: string;
  prevItem: LessonItem | null;
  nextItem: LessonItem | null;
  onSelectItem: (item: LessonItem) => void;
  onSelectShowcase?: () => void;
  onSelectMock?: (id: string | null) => void;
  children: React.ReactNode;
}) {
  const sidebarCollapsed = useTutorStore((s) => s.sidebarCollapsed);
  const { t } = useLanguage();
  const fontSize = useTutorStore((s) => s.fontSize);

  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [tourRequest, startTour] = React.useReducer((n: number) => n + 1, 0);
  const mainRef = React.useRef<HTMLElement | null>(null);

  const primaryAnchorId =
    activeView === 'lesson' ? getPrimaryAnchorId(course.slug, activeItem) : null;
  const tourEnabled = activeView === 'lesson' && !!activeItem && course.slug !== 'demo' && course.slug !== 'starter';

  const [isCourseGuiding, setCourseGuiding] = React.useState(false);
  const sampleProblem = React.useMemo(() => {
    const verifiedText = (item: ProblemItem) => item.sourceDetails?.originalStatus === 'verified';
    const verifiedVisual = (item: ProblemItem) => !!(resolveProblemVisualization(item) || item.visualizationPlot);
    const problems = course.modules.flatMap(module => module.items).filter((item): item is ProblemItem => item.kind === 'problem' && !item.examFacsimiles?.length);
    const active = activeItem?.kind === 'problem' && !activeItem.examFacsimiles?.length ? activeItem : undefined;
    if (active && verifiedText(active) && verifiedVisual(active)) return active;
    return problems.find(item => verifiedText(item) && verifiedVisual(item))
      ?? (active && verifiedText(active) ? active : undefined)
      ?? problems.find(verifiedText) ?? problems[0] ?? null;
  }, [activeItem, course.modules]);

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (activeView !== 'mock') setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeView]);

  React.useEffect(() => { if (activeView === 'mock') setSearchOpen(false); }, [activeView]);

  const handleSelectItem = (item: LessonItem) => {
    onSelectItem(item);
    setMobileOpen(false);
    window.scrollTo({ top: 0 });
  };

  const handleSelectShowcase = () => {
    onSelectShowcase?.();
    setMobileOpen(false);
    window.scrollTo({ top: 0 });
  };

  const handleSelectMock = (id: string | null) => {
    onSelectMock?.(id);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  };

  return (
    <div className="flex min-h-dvh w-full bg-background text-foreground">
      {/* Desktop Collapsible Sidebar — smooth motion width/opacity without text reflow */}
      <motion.aside
        aria-label={t("Navigasi mata kuliah", "Course navigation")}
        initial={false}
        animate={{
          width: sidebarCollapsed ? 0 : 256,
          opacity: sidebarCollapsed ? 0 : 1,
        }}
        transition={{ duration: 0.24, ease: TUTOR_EASE }}
        className={cn(
          'hidden shrink-0 overflow-hidden lg:sticky lg:top-0 lg:block lg:h-dvh',
          !sidebarCollapsed && 'border-r border-border'
        )}
      >
        <div className="h-full w-64">
          <TutorSidebarContent
            course={course}
            activeItemId={activeItem?.id ?? null}
            activeView={activeView}
            activeMockId={activeMockId}
            onSelectItem={handleSelectItem}
            onSelectShowcase={handleSelectShowcase}
            onSelectMock={onSelectMock ? handleSelectMock : undefined}
            onOpenSearch={() => setSearchOpen(true)}
          />
        </div>
      </motion.aside>

      {/* Mobile Sidebar Sheet */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="p-0" showClose={false} closeLabel={t('Tutup panel', 'Close panel')}>
          <SheetTitle className="sr-only">{course.title}</SheetTitle>
          <TutorSidebarContent
            course={course}
            activeItemId={activeItem?.id ?? null}
            activeView={activeView}
            activeMockId={activeMockId}
            onSelectItem={handleSelectItem}
            onSelectShowcase={handleSelectShowcase}
            onSelectMock={onSelectMock ? handleSelectMock : undefined}
            onOpenSearch={() => {
              setMobileOpen(false);
              setSearchOpen(true);
            }}
          />
        </SheetContent>
      </Sheet>

      {/* Main reading surface */}
      <div className="flex min-w-0 flex-1 flex-col">
        <TutorTopbar
          courseTitle={course.title}
          sectionLabel={sectionLabel}
          onOpenMobileMenu={() => setMobileOpen(true)}
          onOpenSearch={activeView === 'mock' ? undefined : () => setSearchOpen(true)}
          onOpenTour={tourEnabled && sampleProblem ? startTour : undefined}
        />

        <main
          ref={mainRef}
          className={cn(
            'mx-auto w-full flex-1 px-4 pt-6 pb-12 sm:px-8 sm:pt-8',
            activeView === 'mock' ? 'max-w-[88ch]' : 'max-w-[74ch]',
            fontSizeScale[fontSize]
          )}
        >
          <PageTransition
            transitionKey={
              activeView === 'showcase'
                ? 'showcase'
                : activeView === 'mock' ? `mock:${activeMockId ?? 'all'}`
                : activeItem?.id ?? 'empty'
            }
          >
            {children}
          </PageTransition>

          {/* Minimal prev / next navigation for lessons */}
          {activeView === 'lesson' && (prevItem || nextItem) && (
            <nav
              aria-label={t("Navigasi halaman", "Page navigation")}
              className="mt-4 flex items-center justify-between gap-4 border-t border-border pt-5 text-[13px]"
            >
              {prevItem ? (
                <button
                  type="button"
                  onClick={() => handleSelectItem(prevItem)}
                  className="group flex min-w-0 cursor-pointer items-center gap-2 text-left text-muted-foreground transition-colors hover:text-foreground"
                >
                  <ArrowLeft className="size-3.5 shrink-0 transition-transform group-hover:-translate-x-0.5" />
                  <span className="truncate">{prevItem.title}</span>
                </button>
              ) : (
                <span />
              )}

              {nextItem ? (
                <button
                  type="button"
                  onClick={() => handleSelectItem(nextItem)}
                  className="group flex min-w-0 cursor-pointer items-center gap-2 text-right text-muted-foreground transition-colors hover:text-foreground"
                >
                  <span className="truncate">{nextItem.title}</span>
                  <ArrowRight className="size-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
                </button>
              ) : (
                <span />
              )}
            </nav>
          )}
        </main>
      </div>

      {/* Highlight-to-Ask Inline AI Popover */}
      {activeView === 'lesson' && activeItem && !isCourseGuiding && <SelectionAiPopover
        containerRef={mainRef}
        fallbackAnchorId={primaryAnchorId}
      />}

      <CourseTour enabled={tourEnabled && !!sampleProblem} mainRef={mainRef} request={tourRequest}
        sampleId={sampleProblem?.id ?? null} activeItemId={activeItem?.id ?? null} primaryAnchorId={primaryAnchorId} onGuidanceChange={setCourseGuiding}
        onOpenProblem={id => {
          const problem = course.modules.flatMap(module => module.items).find(item => item.id === id && item.kind === 'problem');
          if (problem) handleSelectItem(problem);
        }} />

      {/* Quick Search Dialog (Ctrl+K) */}
      {activeView !== 'mock' && <QuickSearchDialog
        open={searchOpen}
        onOpenChange={setSearchOpen}
        course={course}
        onSelectItem={handleSelectItem}
      />}
    </div>
  );
}
