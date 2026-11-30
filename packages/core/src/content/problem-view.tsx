import * as React from 'react';
import { useLanguage } from '../i18n/language-provider';
import { Bookmark, BotMessageSquare, CheckCircle2, Circle } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger, Button, cn } from '@tutor/ui';
import type { EngineeringFormat, ProblemItem } from '../types/course';
import { useTutorStore } from '../store/tutor-store';
import { MathMarkdown } from './math-markdown';
import { ExamQuestion, verifiedExamText } from './exam-question';
import { Callout } from './callout';
import { StepDisclosure } from './step-disclosure';
import { SimulationStage } from '../simulation/simulation-stage';
import { InlineAiThread } from '../ai/inline-ai-thread';
import { ProblemVisualizationContext, resolveProblemVisualization } from '../ai/problem-visualization';
import { ReferenceTableUses } from './reference-tables';

export function ProblemView({ courseSlug, courseTitle, courseAnalysisFormat, problem }: {
  courseSlug: string;
  courseTitle?: string;
  courseAnalysisFormat?: EngineeringFormat;
  problem: ProblemItem;
}) {
  const itemKey = `${courseSlug}:${problem.id}`;
  const { t } = useLanguage();
  const statementAnchor = `${itemKey}:statement`;
  const setupAnchor = `${itemKey}:setup`;
  const resultAnchor = `${itemKey}:result`;
  const articleRef = React.useRef<HTMLElement>(null);
  const [activeSection, setActiveSection] = React.useState('question');
  const itemFormat = problem.analysisFormat;
  const analysisFormat = itemFormat === 'thermal-fluid' && courseAnalysisFormat !== 'thermal-fluid'
    ? courseAnalysisFormat ?? 'general' : itemFormat ?? courseAnalysisFormat ?? 'general';
  const mechanics = analysisFormat === 'mechanics';
  const thermalFluid = analysisFormat === 'thermal-fluid';
  const mathematics = analysisFormat === 'mathematics';
  const separateExamQuestion = thermalFluid && !!(problem.exam || problem.sourceDetails || problem.examFacsimiles?.length || problem.examFigures?.length);
  const needsFbd = analysisFormat === 'mechanics' && !problem.theoryOnly;
  const diagramLabel = needsFbd
    ? t('Skema dan diagram benda bebas', 'Schematic and free-body diagram')
    : mathematics ? t('Visual pendukung', 'Supporting visual') : t('Skema dan simulasi', 'Diagram and simulation');
  const simulations = [
    ...(problem.simulation ? [problem.simulation] : []),
    ...(problem.simulations ?? []),
  ];
  const resolvedVisualization = resolveProblemVisualization(problem);
  const diagramsSource = { href: `#${itemKey}:diagrams`, kind: 'diagram' as const };
  const sourceVisual = simulations.some(simulation => simulation.playback === true) ? diagramsSource
    : problem.examFigures?.length || problem.examFacsimiles?.length
      ? { href: `#${itemKey}:source-figure`, kind: 'figure' as const }
      : simulations.length ? diagramsSource
        : problem.sourceDetails?.url ? { href: problem.sourceDetails.url, kind: 'paper' as const } : { href: `#${itemKey}:analysis`, kind: 'solution' as const };
  const references = problem.sourceDetails?.references
    ?? (problem.sourceDetails?.reference ? [problem.sourceDetails.reference] : []);
  const hasNotes = !!(problem.given?.length || problem.asked || problem.assumptions?.length || problem.referenceTables?.length);
  const hasSetup = hasNotes || simulations.length > 0;
  const setupLabel = mechanics && simulations.length ? t('Diagram', 'Diagrams')
    : mechanics ? t('Catatan pembahasan', 'Solution notes') : t('Data dan model', 'Data and model');
  const sectionId = (section: string) => `${itemKey}:${section}`;
  const sections = [
    { id: 'question', label: thermalFluid && !separateExamQuestion ? t('Diketahui', 'KNOWN') : t('Soal', 'Problem') },
    ...(separateExamQuestion ? [{ id: 'known', label: t('Diketahui', 'KNOWN') }] : []),
    ...(thermalFluid ? [
      { id: 'find', label: t('Dicari', 'FIND') },
      { id: 'schematic', label: t('Skema', 'SCHEMATIC') },
      { id: 'given', label: t('Data soal', 'GIVEN DATA') },
      { id: 'models', label: t('Model & asumsi', 'ENGINEERING MODELS') },
    ] : !mathematics && hasSetup ? [{ id: 'setup', label: setupLabel }] : []),
    { id: 'analysis', label: thermalFluid ? t('Analisis', 'ANALYSIS') : mathematics ? t('Pembahasan', 'Solution') : t('Analisis', 'Analysis') },
  ];

  React.useEffect(() => {
    setActiveSection('question');
    const article = articleRef.current;
    if (!article) return;
    const view = article.ownerDocument.defaultView;
    if (!view) return;
    const nodes = [...article.querySelectorAll<HTMLElement>('[data-reading-section]')];
    let frame = 0;
    const update = () => {
      frame = 0;
      // A section stays current while the reading position is inside it,
      // rather than depending on which observer entry happened to change.
      const line = Math.max(128, Math.min(192, view.innerHeight * 0.22));
      let current = 'question';
      for (const node of nodes) {
        if (node.getBoundingClientRect().top > line) break;
        current = node.dataset.readingSection ?? current;
      }
      setActiveSection(current);
    };
    const schedule = () => {
      if (!frame) frame = view.requestAnimationFrame(update);
    };
    update();
    view.addEventListener('scroll', schedule, { passive: true, capture: true });
    view.addEventListener('resize', schedule, { passive: true });
    return () => {
      view.removeEventListener('scroll', schedule, true);
      view.removeEventListener('resize', schedule);
      if (frame) view.cancelAnimationFrame(frame);
    };
  }, [itemKey, analysisFormat, separateExamQuestion, hasSetup]);

  const isCompleted = useTutorStore((s) => !!s.completedIds[itemKey]);
  const isBookmarked = useTutorStore((s) => !!s.bookmarkedIds[itemKey]);
  const toggleComplete = useTutorStore((s) => s.toggleComplete);
  const toggleBookmark = useTutorStore((s) => s.toggleBookmark);
  const openInlineAi = useTutorStore((s) => s.openInlineAi);
  const problemContext = [
    verifiedExamText(problem) ?? problem.statement, problem.known, ...(problem.given ?? []), problem.asked,
    ...(problem.assumptions ?? []), ...(problem.sourceNotes ?? []),
    ...references.map((reference) => `${reference.title}; ${t('halaman PDF', 'PDF pages')} ${reference.pages?.join(', ') ?? ''}; ${reference.url}`),
  ].filter(Boolean).join('\n\n');

  const givenData = <ul className="space-y-1.5">
    {problem.given?.map((given, index) => <li key={index} className="flex min-w-0 items-start gap-2">
      <span aria-hidden="true" className="mt-2.5 size-1 shrink-0 rounded-full bg-muted-foreground" />
      <MathMarkdown content={given} className="min-w-0 text-sm" />
    </li>)}
  </ul>;
  const assumptions = problem.assumptions?.map((assumption, index) =>
    <MathMarkdown key={index} content={assumption} className="text-sm" />);
  const setupNotes = <>
    <ReferenceTableUses uses={problem.referenceTables} />
    {(!!problem.given?.length || problem.asked) && (
      <dl className="grid min-w-0 gap-4 sm:grid-cols-2 sm:gap-6">
        {!!problem.given?.length && <div className="min-w-0">
          <dt className="mb-2 text-sm font-semibold">{t('Data dari soal', 'Problem data')}</dt>
          <dd>{givenData}</dd>
        </div>}
        {problem.asked && <div className="min-w-0 sm:border-l sm:border-border sm:pl-6">
          <dt className="mb-2 text-sm font-semibold">{t('Besaran yang dicari', 'Target quantities')}</dt>
          <dd><MathMarkdown content={problem.asked} className="text-sm" /></dd>
        </div>}
      </dl>
    )}
    {!!problem.assumptions?.length && <div className="space-y-2 border-l-2 border-primary/50 pl-3.5">
      <h3 className="text-sm font-semibold">{t('Model, asumsi, dan batas', 'Model, assumptions, and limits')}</h3>
      {assumptions}
    </div>}
  </>;
  const diagrams = simulations.length > 0 && <div id={`${itemKey}:diagrams`} className="scroll-mt-28 space-y-2">
    {needsFbd && simulations.length > 1 && <h3 className="text-sm font-semibold">{diagramLabel}</h3>}
    <Accordion key={itemKey} type="multiple" defaultValue={needsFbd ? simulations.map(simulation => simulation.id) : [simulations[0].id]}>
    {simulations.map((simulation) => {
      const simAnchor = `${itemKey}:simulation:${simulation.id}`;
      return <AccordionItem key={simulation.id} value={simulation.id} className="last:border-0">
        <AccordionTrigger className="py-2.5 text-sm">{simulations.length > 1 ? simulation.title : diagramLabel}</AccordionTrigger>
        <AccordionContent>
          <div data-ai-anchor={simAnchor}>
            <SimulationStage courseSlug={courseSlug} spec={simulation} aiAnchorId={simAnchor} />
            <InlineAiThread anchorId={simAnchor} anchorLabel={simulation.title}
              courseSlug={courseSlug} courseTitle={courseTitle} itemKey={itemKey} itemTitle={problem.title}
              contextText={problemContext} simulation={simulation} stepCount={problem.steps.length} analysisFormat={analysisFormat} theoryOnly={problem.theoryOnly} />
          </div>
        </AccordionContent>
      </AccordionItem>;
    })}
    </Accordion>
  </div>;
  const setupAi = <InlineAiThread anchorId={setupAnchor} anchorLabel={mathematics ? t('Catatan penyelesaian', 'Solution notes') : t('Data dan model', 'Data and model')}
    courseSlug={courseSlug} courseTitle={courseTitle} itemKey={itemKey} itemTitle={problem.title}
    contextText={problemContext} simulation={simulations[0]} stepCount={problem.steps.length} analysisFormat={analysisFormat} theoryOnly={problem.theoryOnly} />;

  const result = (
    <section id={sectionId('result')} data-problem-review aria-labelledby={sectionId('result-heading')}
      data-ai-anchor={resultAnchor} className="mt-6 scroll-mt-28 space-y-4 border-t border-border pt-5">
      <h4 id={sectionId('result-heading')} className="tutor-reading-title">{mathematics ? t('Jawaban dan pemeriksaan', 'Answer and checks') : t('Hasil dan pemeriksaan', 'Result and review')}</h4>
      <Callout tone="answer" label={t('Jawaban akhir', 'Final answer')}><MathMarkdown content={problem.finalAnswer} /></Callout>
      {problem.takeaway && <Callout tone="tip" label={t('Yang perlu diingat', 'What to remember')}>
        <MathMarkdown content={problem.takeaway} className="text-sm" />
      </Callout>}
      <InlineAiThread anchorId={resultAnchor} anchorLabel={mathematics ? t('Jawaban dan pemeriksaan', 'Answer and checks') : t('Hasil dan pemeriksaan', 'Result and review')}
        courseSlug={courseSlug} courseTitle={courseTitle} itemKey={itemKey} itemTitle={problem.title}
        contextText={[problemContext, problem.finalAnswer, problem.takeaway].filter(Boolean).join('\n\n')}
        simulation={simulations[0]} stepCount={problem.steps.length} analysisFormat={analysisFormat} theoryOnly={problem.theoryOnly} />
      <div className="flex items-center justify-end border-t border-border pt-3">
        <Button size="sm" variant={isCompleted ? 'secondary' : 'default'} className="min-h-9" onClick={() => toggleComplete(itemKey)}>
          <CheckCircle2 className="size-3.5" /><span>{isCompleted ? t('Sudah dipahami', 'Understood') : t('Tandai selesai', 'Mark complete')}</span>
        </Button>
      </div>
    </section>
  );

  return (
    <ProblemVisualizationContext.Provider value={{ simulation: resolvedVisualization, plot: problem.visualizationPlot, source: sourceVisual }}>
    <article ref={articleRef} className="tutor-reading-flow min-w-0 pb-6">
      <header className="space-y-2 pb-4">
        <h1 className="text-xl leading-snug font-semibold tracking-tight text-foreground sm:text-[1.6rem]">
          {problem.title}
        </h1>
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
            {problem.source && <span>{problem.source}</span>}
            {problem.source && <span aria-hidden="true">·</span>}
            <span>{problem.difficulty === 'dasar' ? t('Dasar', 'Basic') : problem.difficulty === 'menengah' ? t('Menengah', 'Intermediate') : t('Lanjut', 'Advanced')}</span>
            {!!problem.estimatedMinutes && <><span aria-hidden="true">·</span><span>{problem.estimatedMinutes} {t('mnt', 'min')}</span></>}
          </p>
          <div className="flex items-center gap-1">
            <Button variant="icon" size="icon" className={cn('min-h-9 min-w-9', isBookmarked && 'text-primary')}
              aria-label={isBookmarked ? t('Hapus simpanan', 'Remove bookmark') : t('Simpan soal', 'Save problem')}
              title={isBookmarked ? t('Tersimpan', 'Saved') : t('Simpan soal', 'Save problem')}
              onClick={() => toggleBookmark(itemKey)}>
              <Bookmark className="size-4" fill={isBookmarked ? 'currentColor' : 'none'} />
            </Button>
            <Button variant="icon" size="icon" className={cn('min-h-9 min-w-9', isCompleted && 'text-success')}
              aria-label={isCompleted ? t('Tandai belum selesai', 'Mark incomplete') : t('Tandai selesai', 'Mark complete')}
              title={isCompleted ? t('Selesai dipelajari', 'Completed') : t('Tandai selesai', 'Mark complete')}
              onClick={() => toggleComplete(itemKey)}>
              {isCompleted ? <CheckCircle2 className="size-4" /> : <Circle className="size-4" />}
            </Button>
            <Button data-tour-ai variant="ghost" size="sm" className="min-h-9" onClick={() => openInlineAi(statementAnchor)}>
              <BotMessageSquare className="size-3.5 text-primary" /><span>{t('Tanya AI', 'Ask AI')}</span>
            </Button>
          </div>
        </div>
      </header>

      <nav aria-label={t('Bagian pembahasan', 'Solution sections')}
        className="tutor-reading-nav -mx-1 flex max-w-full gap-1 overflow-x-auto border-y border-border bg-background px-1 sm:sticky sm:top-12 sm:z-20 sm:gap-4">
        {sections.map((section, index) => (
          <a key={section.id} href={`#${sectionId(section.id)}`}
            aria-current={activeSection === section.id ? 'location' : undefined}
            onClick={() => setActiveSection(section.id)}
            className={cn('shrink-0 whitespace-nowrap border-b-2 border-transparent px-2 py-2.5 text-[13px] font-medium transition-colors outline-none hover:text-primary focus-visible:ring-2 focus-visible:ring-ring',
              activeSection === section.id ? 'border-primary text-primary' : 'text-muted-foreground')}>
            <span aria-hidden="true" className="mr-1.5 font-mono text-[10px] tabular-nums opacity-70">{String(index + 1).padStart(2, '0')}</span>{section.label}
          </a>
        ))}
      </nav>

      <section id={sectionId('question')} data-reading-section="question" aria-labelledby={sectionId('question-heading')}
        data-ai-anchor={statementAnchor} className="scroll-mt-28 space-y-3 pt-5">
        <h2 id={sectionId('question-heading')} className="text-base font-semibold">{thermalFluid && !separateExamQuestion ? t('Diketahui (KNOWN)', 'KNOWN') : t('Soal', 'Problem')}</h2>
        {thermalFluid && !separateExamQuestion ? <MathMarkdown content={problem.known ?? problem.statement} /> : <ExamQuestion problem={problem} figureAnchor={`${itemKey}:source-figure`} />}
        {thermalFluid && !separateExamQuestion && <p className="text-xs text-muted-foreground">
          {t('Judul bagian ini membantu Anda mengikuti pembahasan. Untuk format jawaban ujian, ikuti petunjuk pada naskah soal.', 'These headings guide the worked solution. For your exam answer, follow the instructions on the paper.')}
        </p>}

        {(references.length > 0 || !!problem.sourceNotes?.length) && (
          <Accordion key={itemKey} type="multiple" className="border-y border-border/70">
            {references.length > 0 && (
              <AccordionItem value="course-references" className="last:border-0">
                <AccordionTrigger className="py-2.5 text-sm">{t('Rujukan materi', 'Course references')}</AccordionTrigger>
                <AccordionContent>
                  <ul className="space-y-2 text-xs text-muted-foreground">
                    {references.map((reference) => <li key={reference.url}>
                      <a href={reference.url} target="_blank" rel="noreferrer" className="text-primary underline underline-offset-4">{reference.title}</a>
                      {!!reference.pages?.length && ` · ${t('halaman PDF', 'PDF pages')} ${reference.pages.join(', ')}`}
                    </li>)}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            )}
            {!!problem.sourceNotes?.length && (
              <AccordionItem value="course-notes" className="border-0">
                <AccordionTrigger className="py-2.5 text-sm">{t('Dasar dari materi kuliah', 'Basis in the course material')}</AccordionTrigger>
                <AccordionContent className="space-y-3 text-foreground">
                  {problem.sourceNotes.map((note, index) => <MathMarkdown key={index} content={note} className="text-sm" />)}
                </AccordionContent>
              </AccordionItem>
            )}
          </Accordion>
        )}
        <InlineAiThread anchorId={statementAnchor} anchorLabel={t('Soal', 'Problem')}
          courseSlug={courseSlug} courseTitle={courseTitle} itemKey={itemKey} itemTitle={problem.title}
          contextText={problemContext} simulation={simulations[0]} stepCount={problem.steps.length} analysisFormat={analysisFormat} theoryOnly={problem.theoryOnly} />
      </section>

      {thermalFluid ? <>
        {separateExamQuestion && <section id={sectionId('known')} data-reading-section="known" aria-labelledby={sectionId('known-heading')}
          className="mt-6 scroll-mt-28 space-y-3 border-t border-border pt-5">
          <h2 id={sectionId('known-heading')} className="text-base font-semibold">{t('Diketahui (KNOWN)', 'KNOWN')}</h2>
          {problem.known && <MathMarkdown content={problem.known} />}
          <p className="text-xs text-muted-foreground">
            {t('Judul bagian ini membantu Anda mengikuti pembahasan. Untuk format jawaban ujian, ikuti petunjuk pada naskah soal.', 'These headings guide the worked solution. For your exam answer, follow the instructions on the paper.')}
          </p>
        </section>}
        <section id={sectionId('find')} data-reading-section="find" aria-labelledby={sectionId('find-heading')}
          className="mt-6 scroll-mt-28 space-y-3 border-t border-border pt-5">
          <h2 id={sectionId('find-heading')} className="text-base font-semibold">{t('Dicari (FIND)', 'FIND')}</h2>
          {problem.asked && <MathMarkdown content={problem.asked} />}
        </section>
        <section id={sectionId('schematic')} data-reading-section="schematic" aria-labelledby={sectionId('schematic-heading')}
          className="mt-6 scroll-mt-28 space-y-3 border-t border-border pt-5">
          <h2 id={sectionId('schematic-heading')} className="text-base font-semibold">{t('Skema (SCHEMATIC)', 'SCHEMATIC')}</h2>
          {diagrams}
        </section>
        <section id={sectionId('given')} data-reading-section="given" aria-labelledby={sectionId('given-heading')}
          className="mt-6 scroll-mt-28 space-y-3 border-t border-border pt-5">
          <h2 id={sectionId('given-heading')} className="text-base font-semibold">{t('Data soal (GIVEN DATA)', 'GIVEN DATA')}</h2>
          {givenData}
          <ReferenceTableUses uses={problem.referenceTables} />
        </section>
        <section id={sectionId('models')} data-reading-section="models" aria-labelledby={sectionId('models-heading')}
          data-ai-anchor={setupAnchor} className="mt-6 scroll-mt-28 space-y-3 border-t border-border pt-5">
          <h2 id={sectionId('models-heading')} className="text-base font-semibold">{t('Model dan asumsi (ENGINEERING MODELS)', 'ENGINEERING MODELS (assumptions)')}</h2>
          {assumptions}
          {setupAi}
        </section>
      </> : !mathematics && hasSetup && (
        <section id={sectionId('setup')} data-reading-section="setup" aria-labelledby={sectionId('setup-heading')}
          data-ai-anchor={setupAnchor} className="mt-6 scroll-mt-28 space-y-4 border-t border-border pt-5">
          <h2 id={sectionId('setup-heading')} className="text-base font-semibold">{setupLabel}</h2>
          {mechanics ? diagrams : setupNotes}
          {mechanics && hasNotes && <Accordion key={itemKey} type="single" collapsible className="border-y border-border/70">
            <AccordionItem value="setup-notes" className="border-0">
              <AccordionTrigger className="py-2.5 text-sm">{t('Ringkasan data dan asumsi', 'Data and assumptions summary')}</AccordionTrigger>
              <AccordionContent className="space-y-4">
                <p className="text-xs text-muted-foreground">{t('Ini catatan bantu pembahasan, bukan format jawaban ujian.', 'These are study notes, not an exam answer format.')}</p>
                {setupNotes}
              </AccordionContent>
            </AccordionItem>
          </Accordion>}
          {setupAi}
          {!mechanics && diagrams}
        </section>
      )}

      <div id={sectionId('analysis')} data-reading-section="analysis" className="scroll-mt-28">
        {mathematics && !problem.steps.length && diagrams}
        {mathematics && <ReferenceTableUses uses={problem.referenceTables} />}
        <StepDisclosure courseSlug={courseSlug} courseTitle={courseTitle} itemKey={itemKey} steps={problem.steps}
          problemTitle={problem.title} problemContext={problemContext} simulation={simulations[0]} completion={result}
          introduction={mathematics ? <>
            {!!problem.assumptions?.length && <div data-ai-anchor={setupAnchor} className="space-y-2 border-l-2 border-primary/50 pl-3.5">
              <h3 className="text-sm font-semibold">{t('Catatan penyelesaian', 'Solution notes')}</h3>
              {assumptions}
              {setupAi}
            </div>}
            {diagrams}
          </> : undefined}
          heading={thermalFluid ? t('Analisis (ANALYSIS)', 'ANALYSIS') : mathematics ? t('Pembahasan', 'Solution') : t('Analisis', 'Analysis')} analysisFormat={analysisFormat} theoryOnly={problem.theoryOnly} />
      </div>
    </article>
    </ProblemVisualizationContext.Provider>
  );
}
