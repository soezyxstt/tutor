import { useLanguage } from '../i18n/language-provider';
import { Bookmark, BotMessageSquare, CheckCircle2, Circle } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Badge,
  Button,
  Checkbox,
  cn,
} from '@tutor/ui';
import type { EngineeringFormat, MaterialItem } from '../types/course';
import { useTutorStore } from '../store/tutor-store';
import { MathMarkdown } from './math-markdown';
import { Callout } from './callout';
import { SimulationStage } from '../simulation/simulation-stage';
import { InlineAiThread } from '../ai/inline-ai-thread';
import { DecisionCheck } from './decision-check';
import { ReferenceTableUses } from './reference-tables';

export function MaterialView({
  courseSlug,
  courseTitle,
  courseAnalysisFormat,
  material,
}: {
  courseSlug: string;
  courseTitle?: string;
  courseAnalysisFormat?: EngineeringFormat;
  material: MaterialItem;
}) {
  const itemKey = `${courseSlug}:${material.id}`;
  const { t } = useLanguage();
  const materialAnchor = `${itemKey}:material`;
  const simAnchor = `${itemKey}:simulation`;

  const isCompleted = useTutorStore((s) => !!s.completedIds[itemKey]);
  const isBookmarked = useTutorStore((s) => !!s.bookmarkedIds[itemKey]);
  const checkedPoints = useTutorStore((s) => s.checkedPoints);
  const toggleComplete = useTutorStore((s) => s.toggleComplete);
  const toggleBookmark = useTutorStore((s) => s.toggleBookmark);
  const toggleCheckpoint = useTutorStore((s) => s.toggleCheckpoint);
  const openInlineAi = useTutorStore((s) => s.openInlineAi);
  const materialContext = [material.examHook?.prompt, material.body,
    ...(material.microUnits ?? []).flatMap((unit) => [unit.title, unit.intuition, unit.formal, unit.validityBounds]),
    material.keyFormula?.latex,
  ].filter(Boolean).join('\n\n');

  // Reuse a short, plain opening heading rather than stacking a generic
  // section title above the exact same content. Leave rich Markdown intact.
  const opening = /^\s*#{1,3}[ \t]+([\p{L}\p{N}][\p{L}\p{N} ,.:;!?()/-]{0,63})[ \t]*\r?\n/u.exec(material.body);
  const lessonBody = opening ? material.body.slice(opening[0].length) : material.body;
  const heading = {
    case: t('Mulai dari kasus', 'Start with a case'),
    concept: opening?.[1].trim() || t('Penjelasan konsep', 'Concept overview'),
    references: t('Tabel rujukan', 'Reference tables'),
    units: t('Pelajari per konsep', 'Explore each concept'),
    simulation: t('Eksplorasi model', 'Explore the model'),
    derivations: t('Penurunan dan pendalaman', 'Derivations and details'),
    checkpoints: t('Cek penguasaan konsep', 'Check your understanding'),
  };
  const parts = [
    ...(material.examHook ? ['case' as const] : []),
    ...(material.body.trim() ? ['concept' as const] : []),
    ...(material.referenceTables?.length ? ['references' as const] : []),
    ...(material.microUnits?.length ? ['units' as const] : []),
    ...(material.simulation ? ['simulation' as const] : []),
    ...(material.derivations?.length ? ['derivations' as const] : []),
    ...(material.checkpoints?.length ? ['checkpoints' as const] : []),
  ];
  const targetId = (part: keyof typeof heading) => `${itemKey}:read:${part}`;
  return (
    <article className="tutor-reading-flow min-w-0 pb-16">
      <header className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <Badge variant="primary">{t("Materi", "Lesson")}</Badge>
            {material.estimatedMinutes && (
              <>
                <span aria-hidden="true">·</span>
                <span>{material.estimatedMinutes} {t('mnt baca', 'min read')}</span>
              </>
            )}
          </div>

          <div className="flex items-center gap-1">
            <Button
              variant="icon"
              size="icon"
              aria-label={isBookmarked ? t('Hapus simpanan', 'Remove bookmark') : t('Simpan materi', 'Save lesson')}
              onClick={() => toggleBookmark(itemKey)}
              className={cn(isBookmarked && 'text-primary')}
            >
              <Bookmark
                className="size-4"
                fill={isBookmarked ? 'currentColor' : 'none'}
              />
            </Button>

            <Button
              variant="icon"
              size="icon"
              aria-label={isCompleted ? t('Tandai belum dibaca', 'Mark unread') : t('Tandai selesai', 'Mark complete')}
              onClick={() => toggleComplete(itemKey)}
              className={cn(isCompleted && 'text-success')}
            >
              {isCompleted ? (
                <CheckCircle2 className="size-4" />
              ) : (
                <Circle className="size-4" />
              )}
            </Button>

            <Button data-tour-ai
              variant="ghost"
              size="sm"
              onClick={() =>
                openInlineAi(materialAnchor, {
                  draftPrompt: t(`Ringkaskan poin inti dari materi "${material.title}" dalam tabel perbandingan.`, `Summarize the key points of "${material.title}" in a comparison table.`),
                })
              }
            >
              <BotMessageSquare className="size-3.5 text-primary" />
              <span>{t("Tanya AI", "Ask AI")}</span>
            </Button>
          </div>
        </div>

        <h1 className="text-xl font-semibold tracking-tight text-foreground sm:text-[1.6rem]">
          {material.title}
        </h1>
      </header>



      {parts.length > 1 && (
        <nav aria-label={t('Bagian materi', 'Lesson sections')} className="tutor-lesson-index">
          <ol>{parts.map((part, i) => <li key={part}>
            <a href={`#${targetId(part)}`}><span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>{heading[part]}</a>
          </li>)}</ol>
        </nav>
      )}
      <div data-ai-anchor={materialAnchor}>
        {material.examHook && (
          <section id={targetId('case')} className="tutor-reading-part">
            <h2 className="tutor-reading-title">{heading.case}</h2>
            <MathMarkdown content={material.examHook.prompt} />
            <MathMarkdown content={material.examHook.targetOutcome} className="text-sm text-muted-foreground" />
          </section>
        )}

        {material.body.trim() && <section id={targetId('concept')} className="tutor-reading-part">
          <h2 className="tutor-reading-title">{heading.concept}</h2>
          <MathMarkdown content={lessonBody} />
        </section>}

        {!!material.referenceTables?.length && <section id={targetId('references')} className="tutor-reading-part">
          <h2 className="tutor-reading-title">{heading.references}</h2>
          <ReferenceTableUses uses={material.referenceTables} />
        </section>}

        {!!material.microUnits?.length && (
          <section id={targetId('units')} className="tutor-reading-part">
          <h2 className="tutor-reading-title">{heading.units}</h2>
          <Accordion type="multiple" defaultValue={[material.microUnits[0].id]}>
            {material.microUnits.map((unit) => (
              <AccordionItem key={unit.id} value={unit.id}>
                <AccordionTrigger>{unit.title}</AccordionTrigger>
                <AccordionContent className="space-y-4">
                  <MathMarkdown content={unit.intuition} />
                  <MathMarkdown content={unit.formal} />
                  {unit.validityBounds && <Callout tone="tip" label={t('Kapan cara ini berlaku?', 'When does this method apply?')}><MathMarkdown content={unit.validityBounds} className="text-sm" /></Callout>}
                  {unit.decisionCheck && <DecisionCheck question={unit.decisionCheck} answerKey={`${itemKey}:concept:${unit.id}`} />}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          </section>
        )}

        {material.keyFormula && (
          <Callout
            tone="formula"
            label={material.keyFormula.label}
            className="my-6"
          >
            <MathMarkdown content={`$$\n${material.keyFormula.latex}\n$$`} />
            {material.keyFormula.note && (
              <MathMarkdown content={material.keyFormula.note} className="mt-1 text-xs text-muted-foreground" />
            )}
          </Callout>
        )}

        <InlineAiThread
          anchorId={materialAnchor}
          anchorLabel={t("Diskusi Materi", "Lesson discussion")}
          courseSlug={courseSlug}
          courseTitle={courseTitle}
          itemKey={itemKey}
          itemTitle={material.title}
          contextText={materialContext}
          simulation={material.simulation}
          analysisFormat={courseAnalysisFormat}
        />
      </div>

      {material.simulation && (
        <section
          id={targetId('simulation')} aria-label={heading.simulation}
          data-ai-anchor={simAnchor}
          className="tutor-reading-part"
        >
          <h2 className="tutor-reading-title">{heading.simulation}</h2>
          <SimulationStage
            courseSlug={courseSlug}
            spec={material.simulation}
            aiAnchorId={simAnchor}
          />
          <InlineAiThread
            anchorId={simAnchor}
            anchorLabel={t("Simulasi Interaktif", "Interactive simulation")}
            courseSlug={courseSlug}
            courseTitle={courseTitle}
            itemKey={itemKey}
            itemTitle={material.title}
            contextText={materialContext}
            simulation={material.simulation}
            analysisFormat={courseAnalysisFormat}
          />
        </section>
      )}

      {material.derivations && material.derivations.length > 0 && (
        <section
          id={targetId('derivations')} aria-label={heading.derivations}
          data-ai-anchor={materialAnchor}
          className="tutor-reading-part"
        >
          <h2 className="tutor-reading-title">
            {heading.derivations}
          </h2>
          <Accordion type="multiple" className="border-t border-border">
            {material.derivations.map((d) => (
              <AccordionItem key={d.id} value={d.id}>
                <AccordionTrigger>{d.title}</AccordionTrigger>
                <AccordionContent>
                  <MathMarkdown content={d.content} className="text-[14px]" />
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>
      )}

      {material.checkpoints && material.checkpoints.length > 0 && (
        <section id={targetId('checkpoints')} aria-label={heading.checkpoints} className="tutor-reading-part">
          <h2 className="tutor-reading-title">
            {heading.checkpoints}
          </h2>
          <ul className="space-y-2">
            {material.checkpoints.map((cp, idx) => {
              const cpKey = `${itemKey}:cp:${idx}`;
              const checked = !!checkedPoints[cpKey];
              return (
                <li key={cpKey}>
                  <label className="flex cursor-pointer items-start gap-2.5 text-[14px] text-foreground">
                    <Checkbox
                      checked={checked}
                      onCheckedChange={() => toggleCheckpoint(cpKey)}
                      className="mt-0.5"
                    />
                    <span
                      className={cn(
                        'leading-snug transition-colors',
                        checked && 'text-muted-foreground line-through'
                      )}
                    >
                      {cp}
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <div className="mt-10 flex items-center justify-end border-t border-border pt-4">
        <Button
          size="sm"
          variant={isCompleted ? 'secondary' : 'default'}
          onClick={() => toggleComplete(itemKey)}
        >
          <CheckCircle2 className="size-3.5" />
          <span>{isCompleted ? t('Selesai dibaca', 'Read') : t('Tandai selesai', 'Mark complete')}</span>
        </Button>
      </div>
    </article>
  );
}
