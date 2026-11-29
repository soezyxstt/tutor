import type { DifficultyLevel, FormulaSource, LessonTranslation, MockChoiceQuestion, MockExam, MockExamTranslation, ProblemItem, SimulationSpec } from '@tutor/core';
import { materialFiles } from './source-files';
import { topicLabels } from './materials';
import { historicalProblems } from './historical';

export type Pair = readonly [string, string];
export type ChoiceOptionText = readonly [Pair, Pair];
export interface EarlyChoiceSeed {
  number: number;
  module: number;
  /** Additional lecture support when the model crosses the primary navigation topic. */
  supportingModules?: number[];
  pattern: string;
  demand: 'reasoning' | 'model' | 'calculation';
  title: Pair;
  known: Pair;
  given: Pair;
  find: Pair;
  model: Pair;
  /** Author the correct answer first. A fixed balanced permutation sets its displayed position. */
  options: readonly [ChoiceOptionText, ChoiceOptionText, ChoiceOptionText, ChoiceOptionText];
  analysis: Pair;
  /** Pure law/definition questions without a physical body can omit a schematic. */
  theoryOnly?: boolean;
  diagram?: SimulationSpec['data'];
  diagramType?: string;
  reviewVisual?: boolean;
  sources?: FormulaSource[];
}

export const tex = String.raw;
export const choice = (labelId: string, labelEn: string, feedbackId: string, feedbackEn: string): ChoiceOptionText => [[labelId, labelEn], [feedbackId, feedbackEn]];
const keys = ['a', 'b', 'c', 'd'] as const;
// Each key occurs ten times; order is fixed across reloads and language changes.
const keyPositions = {
  1: [2,0,3,1,1,2,0,3,0,2,1,3,3,1,2,0,2,3,0,1,1,0,3,2,0,1,2,3,3,2,1,0,1,3,0,2,2,0,3,1],
  2: [1,3,0,2,2,1,3,0,3,1,2,0,0,2,1,3,1,0,3,2,2,3,0,1,3,2,1,0,0,1,2,3,2,0,3,1,1,3,0,2],
};
const hard = new Set([12,19,25,28,33,36,38,40]);
const introductory = new Set([1,2,3,6,7,9,16,18,23,31]);
export const earlyDifficulty = (n: number): DifficultyLevel => hard.has(n) ? 'lanjut' : introductory.has(n) ? 'dasar' : 'menengah';
export const earlyPoints = (n: number) => n >= 38 ? 4 : n >= 24 ? 3 : 2;
const topicNames: Record<number, Pair> = Object.fromEntries(
  topicLabels.map((topic, index) => [index + 1, [topic.title, topic.en]]),
);

export function historicalPattern(id: string, en = false): FormulaSource {
  const original = historicalProblems.find(item => item.id === id);
  if (!original) throw new Error(`Missing historical pattern: ${id}`);
  const note = original.sourceNotes?.find(text => text.includes('https://drive.google.com/')) ?? '';
  const url = note.match(/\]\((https:\/\/drive\.google\.com\/[^)]+)\)/)?.[1];
  const page = note.match(/halaman (\d+)/)?.[1];
  if (!url) throw new Error(`Missing source URL: ${id}`);
  return {
    label: `${original.exam?.term} ${original.exam?.year} · ${en ? 'question' : 'soal'} ${original.exam?.number}`,
    url, ...(page ? { pages: [Number(page)] } : {}),
    note: en ? 'Reference for the reasoning task and subject scope. This practice uses a new prompt and its own data; it is not an official key.' : 'Acuan jenis penalaran dan cakupan. Soal latihan memakai naskah dan data baru; pembahasan bukan kunci resmi.',
  };
}

export function earlyLecture(module: number, en = false): FormulaSource {
  const file = materialFiles[String(module) as keyof typeof materialFiles];
  if (!file) throw new Error(`Missing lecture: ${module}`);
  return { label: file.title, url: file.url, note: en ? `Model basis: ${topicNames[module][1]}. Algebra and practice values follow the worked solution.` : `Dasar model: ${topicNames[module][0]}. Aljabar dan angka latihan mengikuti penurunan pembahasan.` };
}

const translateSource = ({ label, note }: FormulaSource) => ({ label, ...(note ? { note } : {}) });

export function buildEarlyChoice(term: 1 | 2, seed: EarlyChoiceSeed) {
  const questionId = `up${term}-mc${String(seed.number).padStart(2, '0')}`;
  const solutionId = `ht-${questionId}-solution`;
  const correctPosition = keyPositions[term][seed.number - 1];
  const sourceOrder = [0, 1, 2, 3].map(index => (index - correctPosition + 4) % 4);
  const sources = (en: boolean) => [
    ...[...new Set([seed.module, ...(seed.supportingModules ?? [])])].map(module => ({
      ...earlyLecture(module, en),
      note: en
        ? `Topic locator: ${seed.title[1]}. The lecture supplies the underlying model; the prompt, algebra, and values are original practice.`
        : `Penunjuk topik: ${seed.title[0]}. Materi memberi dasar model; naskah, aljabar, dan angka merupakan latihan baru.`,
    })),
    historicalPattern(seed.pattern, en), ...(seed.sources ?? []),
  ];
  const options = (locale: 0 | 1) => sourceOrder.map((sourceIndex, index) => ({
    id: keys[index], label: seed.options[sourceIndex][0][locale], feedback: seed.options[sourceIndex][1][locale],
    ...(sourceIndex ? { misconceptionTag: `${questionId}-${keys[index]}` } : {}),
  }));
  const prompt = (locale: 0 | 1) => [seed.known[locale], seed.given[locale], `**${seed.find[locale]}**`].filter(Boolean).join('\n\n');
  const diagram = (locale: 0 | 1): SimulationSpec | undefined => seed.theoryOnly ? undefined : ({
    id: `${solutionId}-diagram`, type: seed.diagramType ?? 'heat-transfer-up12-diagram',
    title: locale ? 'Model schematic' : 'Skema model',
    caption: locale ? 'Concept schematic, not a plot of calculated values. Read dimensions and boundary conditions from the question.' : 'Skema konsep, bukan grafik nilai hasil hitung. Baca ukuran dan kondisi batas pada naskah soal.',
    params: [], playback: false, data: seed.diagram ?? { kind: 'wall' },
  });
  const steps = (locale: 0 | 1) => [
    { id: `${solutionId}-reasoning`, title: locale ? 'Connect the model to the answer' : 'Hubungkan model dengan jawaban', content: seed.analysis[locale], formulaSources: sources(Boolean(locale)).filter(source => !source.note?.startsWith('Acuan') && !source.note?.startsWith('Reference for')) },
    { id: `${solutionId}-options`, title: locale ? 'Check every option' : 'Periksa tiap opsi', content: options(locale).map(option => `**${option.id.toUpperCase()}. ${option.id === keys[correctPosition] ? (locale ? 'Correct' : 'Benar') : (locale ? 'Incorrect' : 'Salah')}.** ${option.feedback}`).join('\n\n'), formulaSources: sources(Boolean(locale)).filter(source => !source.note?.startsWith('Acuan') && !source.note?.startsWith('Reference for')) },
  ];
  const question: MockChoiceQuestion = {
    kind: 'choice', id: questionId, title: seed.title[0], topic: topicNames[seed.module][0],
    points: earlyPoints(seed.number), difficulty: earlyDifficulty(seed.number), prompt: prompt(0),
    options: options(0), correctOptionId: keys[correctPosition], explanation: seed.analysis[0], solutionId, sources: sources(false),
    ...(seed.reviewVisual && diagram(0) ? { solutionSimulation: { ...diagram(0)!, id: `${questionId}-review-visual` } } : {}),
  };
  const questionTranslation: NonNullable<MockExamTranslation['questions']>[number] = {
    id: questionId, title: seed.title[1], topic: topicNames[seed.module][1], prompt: prompt(1),
    options: options(1).map(({ id, label, feedback }) => ({ id, label, feedback })), explanation: seed.analysis[1], sources: sources(true).map(translateSource),
    ...(seed.reviewVisual && diagram(1) ? { solutionSimulation: { title: diagram(1)!.title, caption: diagram(1)!.caption } } : {}),
  };
  const solution: ProblemItem = {
    id: solutionId, kind: 'problem', slug: solutionId, title: seed.title[0], source: `Mock-up UP-${term} · Pilihan ganda ${seed.number}`,
    sourceNotes: [historicalPattern(seed.pattern).note!, `[${historicalPattern(seed.pattern).label}](${historicalPattern(seed.pattern).url})`],
    analysisFormat: 'thermal-fluid', difficulty: earlyDifficulty(seed.number), estimatedMinutes: earlyPoints(seed.number),
    tags: [`m${String(seed.module).padStart(2, '0')}`, `Mock-up UP-${term}`],
    statement: prompt(0) + '\n\n' + options(0).map(option => `**${option.id.toUpperCase()}.** ${option.label}`).join('\n\n'),
    known: seed.known[0], given: [seed.given[0] || seed.known[0]], asked: seed.find[0], assumptions: [seed.model[0]],
    ...(seed.theoryOnly ? { theoryOnly: true } : { simulation: diagram(0) }), steps: steps(0),
    finalAnswer: `**${keys[correctPosition].toUpperCase()}.** ${seed.options[0][0][0]}`,
  };
  const solutionTranslation: LessonTranslation = {
    title: seed.title[1], source: `UP-${term} mock · Multiple choice ${seed.number}`,
    sourceNotes: [historicalPattern(seed.pattern, true).note!, `[${historicalPattern(seed.pattern, true).label}](${historicalPattern(seed.pattern, true).url})`],
    tags: [`m${String(seed.module).padStart(2, '0')}`, `UP-${term} mock`],
    statement: prompt(1) + '\n\n' + options(1).map(option => `**${option.id.toUpperCase()}.** ${option.label}`).join('\n\n'),
    known: seed.known[1], given: [seed.given[1] || seed.known[1]], asked: seed.find[1], assumptions: [seed.model[1]],
    ...(!seed.theoryOnly ? { simulation: { title: diagram(1)!.title, caption: diagram(1)!.caption } } : {}),
    steps: steps(1).map(({ formulaSources, ...step }) => ({ ...step, ...(formulaSources ? { formulaSources: formulaSources.map(translateSource) } : {}) })),
    finalAnswer: `**${keys[correctPosition].toUpperCase()}.** ${seed.options[0][0][1]}`,
  };
  return { question, questionTranslation, solution, solutionTranslation };
}

export function earlyChoicePack(term: 1 | 2, seeds: EarlyChoiceSeed[], en = false): MockExam {
  const l = en ? 1 : 0;
  const t = (id: string, english: string) => en ? english : id;
  return {
    id: `up${term}-mc`, title: `UP-${term} · ${t('Pilihan ganda', 'Multiple choice')}`, term: `UP-${term}`, revision: 1, durationMinutes: 50,
    description: t('40 soal baru, 100 poin. Uji konsep, pilihan model, dan hitungan singkat dengan pola soal nyata.', '40 new questions, 100 points. Test concepts, model choices, and short calculations using historical reasoning patterns.'),
    instructions: [
      t('Pilih satu jawaban terbaik per soal. Untuk kombinasi pernyataan, nilai tiap pernyataan sebelum memilih kombinasi.', 'Choose one best answer per question. For statement combinations, check each statement before choosing the combination.'),
      t('Paket ini adaptasi latihan. UP-1 2024 berisi 38 PG, UP-2 2024 berisi 42 PG, dan UP-2 2025 berisi 40 PG. Paket ini menormalkan jumlahnya menjadi 40.', 'This practice pack adapts historical exams. UP-1 2024 contains 38 MC questions, UP-2 2024 contains 42, and UP-2 2025 contains 40. This pack standardizes the count at 40.'),
      t('Target 50 menit mengikuti label durasi PDF PG 2024. Waktu dan bobot latihan ini bukan aturan ujian mendatang.', 'The 50-minute target follows the duration labels in the 2024 MC PDFs. Practice timing and weights do not state future exam rules.'),
      t('Ada 23 soal bernilai 2, 14 soal bernilai 3, dan 3 soal bernilai 4. Tidak ada pengurangan nilai untuk jawaban salah.', 'There are 23 two-point, 14 three-point, and 3 four-point questions. Incorrect answers have no penalty.'),
      t('Semua data yang dibutuhkan ada pada soal. Gunakan SI dan kalkulator bila perlu. Pembahasan membahas setiap opsi.', 'Each question supplies all required data. Use SI units and a calculator when needed. Solutions explain every option.'),
    ],
    sources: [...new Set(seeds.map(seed => seed.pattern))].map(id => historicalPattern(id, en)),
    questions: seeds.map(seed => {
      const built = buildEarlyChoice(term, seed);
      if (!l) return built.question;
      const translated = built.questionTranslation;
      return { ...built.question, ...translated, options: built.question.options.map((option, index) => ({ ...option, ...translated.options?.[index] })) } as MockChoiceQuestion;
    }),
  };
}

export function earlyChoiceExports(term: 1 | 2, seeds: EarlyChoiceSeed[]) {
  const built = seeds.map(seed => buildEarlyChoice(term, seed));
  const exam = earlyChoicePack(term, seeds);
  const english = earlyChoicePack(term, seeds, true);
  const translation: MockExamTranslation = {
    title: english.title, term: english.term, description: english.description, instructions: english.instructions,
    sources: english.sources?.map(translateSource), questions: built.map(item => item.questionTranslation),
  };
  return {
    exam, translation,
    solutions: built.map(item => item.solution),
    solutionTranslations: Object.fromEntries(built.map(item => [item.solution.id, item.solutionTranslation])),
  };
}
