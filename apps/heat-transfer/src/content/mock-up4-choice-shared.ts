import type {
  FormulaSource, LessonTranslation, MockChoiceQuestion, MockExamTranslation,
  ProblemItem, SimulationSpec, SolutionStep,
} from '@tutor/core';

export type UasDiagramKind = 'surface' | 'spectrum' | 'view-factor' | 'plates' | 'shield'
  | 'diffusion' | 'transient' | 'reaction' | 'mixture';

export interface UasChoiceLanguage {
  title: string;
  topic: string;
  prompt: string;
  options: [
    { label: string; feedback: string }, { label: string; feedback: string },
    { label: string; feedback: string }, { label: string; feedback: string },
  ];
  hint: string;
  explanation: string;
  known: string;
  asked: string;
  given: string[];
  assumptions: string[];
  diagramCaption: string;
  steps: Array<Omit<SolutionStep, 'id'>>;
  conclusion: string;
  takeaway: string;
  sources: FormulaSource[];
}

/** Original practice items. Source mappings record cognitive patterns, not official UAS keys. */
export interface UasChoiceSeed {
  number: number;
  module: 14 | 15 | 16;
  difficulty: 'dasar' | 'menengah' | 'lanjut';
  points: 2 | 3 | 4;
  demand: 'reasoning' | 'model' | 'calculation';
  correct: 'a' | 'b' | 'c' | 'd';
  diagram: UasDiagramKind;
  diagramData?: SimulationSpec['data'];
  id: UasChoiceLanguage;
  en: UasChoiceLanguage;
}

const optionIds = ['a', 'b', 'c', 'd'] as const;
export const up4ChoiceId = (number: number) => `up4-mc${String(number).padStart(2, '0')}`;
export const up4ChoiceSolutionId = (number: number) => `ht-${up4ChoiceId(number)}-solution`;
export const sourceText = ({ label, note }: FormulaSource) => ({ label, ...(note ? { note } : {}) });

/** Display math needs its own Markdown block, including the closing delimiter. */
function reviewMarkdown(content: string): string {
  return content.replace(/\$\$([\s\S]*?)\$\$/g, (_, formula: string) => `\n\n$$\n${formula.trim()}\n$$\n\n`)
    .replace(/\n{3,}/g, '\n\n').trim();
}

export function buildUasChoice(seed: UasChoiceSeed): {
  question: MockChoiceQuestion;
  questionTranslation: NonNullable<MockExamTranslation['questions']>[number];
  solution: ProblemItem;
  solutionTranslation: LessonTranslation;
} {
  const id = up4ChoiceId(seed.number);
  const solutionId = up4ChoiceSolutionId(seed.number);
  const options = (text: UasChoiceLanguage) => text.options.map((option, index) => ({
    ...option, id: optionIds[index],
    ...(optionIds[index] === seed.correct ? {} : { misconceptionTag: `${id}-${optionIds[index]}` }),
  }));
  const statement = (text: UasChoiceLanguage) => `${text.prompt}\n\n${text.options.map((option, index) => `**${optionIds[index].toUpperCase()}.** ${option.label}`).join('\n\n')}`;
  const steps = (text: UasChoiceLanguage) => text.steps.map((step, index) => ({
    ...step, content: reviewMarkdown(step.content), id: `${solutionId}-s${index + 1}`,
  }));
  // Review uses the same worked reasoning as the full thermal solution. Keeping a
  // second one-sentence answer here previously hid the method during mock review.
  const explanation = (text: UasChoiceLanguage) => [
    ...steps(text).map((step) => `### ${step.title}\n\n${step.content}`),
    text.conclusion,
  ].join('\n\n');
  const optionReview = (text: UasChoiceLanguage, english = false): SolutionStep => ({
    id: `${solutionId}-options`, title: english ? 'Check each answer choice' : 'Periksa tiap opsi',
    content: text.options.map((option, index) => `**${optionIds[index].toUpperCase()}.** ${option.feedback}`).join('\n\n'),
    formulaSources: text.sources.filter((source) => /PindahPanasMassa/.test(source.label)),
  });
  const finalAnswer = (text: UasChoiceLanguage) => `**${seed.correct.toUpperCase()}.** ${text.options[optionIds.indexOf(seed.correct)].label}\n\n${text.conclusion}`;
  const simulation: SimulationSpec = {
    id: `${solutionId}-diagram`, type: 'heat-transfer-uas-diagram', title: 'Skema soal',
    caption: seed.id.diagramCaption, params: [], playback: false,
    data: { kind: seed.diagram, ...seed.diagramData },
  };
  return {
    question: {
      kind: 'choice', id, solutionId, title: seed.id.title, topic: seed.id.topic,
      points: seed.points, difficulty: seed.difficulty, prompt: seed.id.prompt,
      options: options(seed.id), correctOptionId: seed.correct, hint: seed.id.hint,
      explanation: explanation(seed.id), sources: seed.id.sources,
      solutionSimulation: { ...simulation, id: `${id}-review-diagram` },
    },
    questionTranslation: {
      id, title: seed.en.title, topic: seed.en.topic, prompt: seed.en.prompt,
      options: options(seed.en).map(({ id: optionId, label, feedback }) => ({ id: optionId, label, feedback })),
      hint: seed.en.hint, explanation: explanation(seed.en), sources: seed.en.sources.map(sourceText),
      solutionSimulation: { title: 'Question schematic', caption: seed.en.diagramCaption },
    },
    solution: {
      id: solutionId, kind: 'problem', slug: solutionId, title: seed.id.title,
      source: `Mock-up UP-4 / UAS · Pilihan ganda ${seed.number}`,
      sourceNotes: ['Soal latihan baru. Materi mengikuti cakupan UAS; pola penalaran mengacu pada pilihan ganda UP-1 dan UP-2.', 'Pilih satu jawaban. Opsi kombinasi mempertahankan penilaian beberapa pernyataan dari sumber yang mengizinkan lebih dari satu jawaban.'],
      analysisFormat: 'thermal-fluid', difficulty: seed.difficulty,
      estimatedMinutes: seed.points, tags: [`m${seed.module}`, 'Mock-up UP-4 / UAS'],
      statement: statement(seed.id), known: seed.id.known, asked: seed.id.asked,
      given: seed.id.given, assumptions: seed.id.assumptions, simulation,
      steps: [...steps(seed.id), optionReview(seed.id)], finalAnswer: finalAnswer(seed.id), takeaway: seed.id.takeaway,
    },
    solutionTranslation: {
      title: seed.en.title, source: `UP-4 / UAS mock · Multiple choice ${seed.number}`,
      sourceNotes: ['New practice question. Content follows the UAS scope; reasoning patterns draw on UP-1 and UP-2 multiple-choice papers.', 'Choose one answer. Combination options retain the assessment of several statements from sources that allow multiple answers.'],
      tags: [`m${seed.module}`, 'UP-4 / UAS mock'], statement: statement(seed.en),
      known: seed.en.known, asked: seed.en.asked, given: seed.en.given, assumptions: seed.en.assumptions,
      simulation: { title: 'Question schematic', caption: seed.en.diagramCaption },
      steps: [...steps(seed.en), optionReview(seed.en, true)].map(({ formulaSources, simulation: _simulation, ...step }) => ({
        ...step, ...(formulaSources ? { formulaSources: formulaSources.map(sourceText) } : {}),
      })),
      finalAnswer: finalAnswer(seed.en), takeaway: seed.en.takeaway,
    },
  };
}
