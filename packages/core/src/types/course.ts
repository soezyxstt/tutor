import type { Locale } from '../i18n/language';
import type { RenderInteractivePlotInput } from '../ai/ui-sdk/tools';

export type DifficultyLevel = 'dasar' | 'menengah' | 'lanjut';

export type LessonKind = 'material' | 'practice' | 'problem';

/** Select the engineering solution structure without inferring it from a course title. */
export type EngineeringFormat = 'thermal-fluid' | 'mechanics' | 'general' | 'mathematics';

export interface SimulationParamDef {
  key: string;
  label: string;
  unit?: string;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
}

export interface SimulationSpec {
  id: string;
  type: 'damped-oscillator' | string;
  title: string;
  caption?: string;
  params: SimulationParamDef[];
  /** False for a static schematic or chart that has no time evolution. */
  playback?: boolean;
  /** Initial playback state; omitted keeps the existing autoplay behavior. */
  defaultPlaying?: boolean;
  /** Fixed source settings (modes, sample arrays, geometry), never translated or AI-edited. */
  data?: Record<string, string | number | number[]>;
}

export interface StepCheckpoint {
  prompt: string;
  options: {
    id: string;
    label: string;
    feedback?: string;
    misconceptionTag?: string;
  }[];
  correctOptionId: string;
}

export interface StepRationale {
  whyThisMethod: string;
  whyNotAlternative?: string;
  commonPitfall?: string;
}

export interface SolutionStep {
  id: string;
  title: string;
  summary?: string;
  content: string;
  hint?: string;
  /** Optional 1-click self-explanation check before/alongside the step */
  checkpoint?: StepCheckpoint;
  /** Optional collapsible "Kenapa cara ini?" drawer separating What from Why */
  rationale?: StepRationale;
  /** Primary references for the formula or derivation used in this step. */
  formulaSources?: FormulaSource[];
  /** Exact table cells used by this step, including both rows for interpolation. */
  referenceTables?: ReferenceTableUse[];
  /** A visual tied to this step, using the same shared controls and AI parameter state. */
  simulation?: SimulationSpec;
}

export interface FormulaSource {
  label: string;
  url: string;
  pages?: number[];
  /** State whether this is a quoted formula, a derivation, or source data. */
  note?: string;
  /** Verbatim source equation, raw TeX without delimiters. Keep source notation. */
  sourceFormula?: string;
  /** Equation number or a short source label, when verified. */
  sourceFormulaLabel?: string;
}

/** A source excerpt or clearly labelled set of supplied/model data, never an image-only table. */
export interface ReferenceTable {
  id: string;
  title: string;
  description?: string;
  presentation: 'sheet' | 'inline';
  provenance: 'source-excerpt' | 'problem-data' | 'model-data';
  /** Only neutral lookup tables may be available during a timed mock exam. */
  examAvailable?: boolean;
  rowLabel?: string;
  columns: Array<{ id: string; label: string; unit?: string }>;
  /** Values retain the source precision and stay identical in every language. */
  rows: Array<{ id: string; label?: string; values: Record<string, string> }>;
  sources: FormulaSource[];
  notes?: string[];
}

export interface ReferenceTableUse {
  tableId: string;
  caption?: string;
  /** Highlight only the listed cells; row/column indices are not stable identifiers. */
  highlights?: Array<{ rowId: string; columnIds: string[] }>;
}

export interface MaterialDerivation {
  id: string;
  title: string;
  content: string;
}

export interface ExamHook {
  prompt: string;
  targetOutcome: string;
}

export interface MicroTheoryUnit {
  id: string;
  title: string;
  intuition: string;
  formal: string;
  validityBounds?: string;
  decisionCheck?: PracticeQuestion;
}

export interface MaterialItem {
  id: string;
  kind: 'material';
  slug: string;
  title: string;
  estimatedMinutes?: number;
  tags?: string[];
  /** Phase 1: Problem-first exam hook framing why the theory matters */
  examHook?: ExamHook;
  body: string;
  referenceTables?: ReferenceTableUse[];
  /** Phase 2: Chunked micro-theory units (<= 180 words) with analytical decision checks */
  microUnits?: MicroTheoryUnit[];
  keyFormula?: {
    label: string;
    latex: string;
    note?: string;
  };
  derivations?: MaterialDerivation[];
  checkpoints?: string[];
  simulation?: SimulationSpec;
}

export interface PracticeOption {
  id: string;
  label: string;
  /** Optional targeted feedback when student picks this specific option */
  feedback?: string;
  /** Optional misconception identifier for analytical distractors */
  misconceptionTag?: string;
}

export interface PracticeQuestion {
  id: string;
  relatedProblemId?: string;
  prompt: string;
  options: PracticeOption[];
  correctOptionId: string;
  hint?: string;
  explanation: string;
  /** Shown with the explanation, after the student has answered. */
  referenceTables?: ReferenceTableUse[];
}

export interface GuidedPracticeTask {
  id: string;
  mode: 'spot-the-error' | 'complete-the-bridge';
  title: string;
  prompt: string;
  /** Flawed solution or partial skeleton */
  workSample: string;
  question: PracticeQuestion;
}

export interface RubricCriterion {
  id: string;
  label: string;
  weight: number; // Must sum to 100 across criteria
  fullCredit: string;
  commonPartialError?: string;
}

export interface EssayPracticeTask {
  id: string;
  title: string;
  prompt: string;
  /** Guided thinking blocks (e.g. ['Asumsi & Model', 'Strategi', 'Eksekusi', 'Kesimpulan']) */
  sections?: string[];
  /** Exact 3-tier progressive hints: [konsep, langkah pembuka, kerangka alur] */
  hints: [string, string, string];
  rubric: RubricCriterion[];
  verifiedOutline: string;
}

export interface PracticeItem {
  id: string;
  kind: 'practice';
  slug: string;
  title: string;
  difficulty: DifficultyLevel;
  estimatedMinutes?: number;
  tags?: string[];
  intro?: string;
  referenceTables?: ReferenceTableUse[];
  /** Tier 1: Analytical Micro-MCQ */
  questions: PracticeQuestion[];
  /** Tier 2: Guided / Partial Essay (Spot-the-Error, Complete-the-Bridge) */
  guidedTasks?: GuidedPracticeTask[];
  /** Tier 3: Full Exam Essay with 3-tier hints & 100%-weight rubric */
  essayTasks?: EssayPracticeTask[];
  simulation?: SimulationSpec;
}

export interface ExamRef {
  term: string; // e.g. 'UTS', 'UTS 1', 'UAS', 'Kuis 1'
  year: number;
  number?: number;
}

/** An exam image audited against a specific physical page in the source. */
export interface ExamQuestionImage {
  src: string;
  alt: string;
  page: number;
}

export interface ProblemItem {
  id: string;
  kind: 'problem';
  slug: string;
  title: string;
  source?: string;
  /** Verbatim evidence remains in its original language when the lesson is translated. */
  sourceDetails?: {
    url: string;
    file: string;
    pages: number[];
    additionalPapers?: Array<{ url: string; file: string; pages: number[] }>;
    /** Transcription or legacy excerpt; only 'verified' can replace the localized summary. */
    original: string;
    originalStatus?: 'verified' | 'unverified';
    /** Use Markdown only for faithful treatment of source layout and mathematics. */
    originalFormat?: 'markdown';
    /** Flag an audited missing or source-only figure independently from exact wording. */
    figureAvailability?: 'missing' | 'source-only';
    /** A localized note about the source copy, never part of the transcription. */
    originalCopyNote?: { id: string; en: string };
    originalLanguage?: Locale;
    /** Prefer plural references when a solution draws on several course sources. */
    references?: Array<{ url: string; title: string; pages: number[] }>;
    /** Compatibility with courses authored before multiple references were supported. */
    reference?: { url: string; title: string; pages?: number[] };
  };
  /** Exact question crops, only when publication of the image is authorized. */
  examFacsimiles?: ExamQuestionImage[];
  /** Faithful redraws of source figures, not worked-solution diagrams. */
  examFigures?: ExamQuestionImage[];
  /** Source-grounded explanations, translated with the rest of the lesson. */
  sourceNotes?: string[];
  /** Override the course's subject-specific solution structure for this problem. */
  analysisFormat?: EngineeringFormat;
  /** Only a concept question without a body/system can omit a mechanics FBD. */
  theoryOnly?: boolean;
  /** Concise physical situation for KNOWN; detailed quantities belong in given. */
  known?: string;
  assumptions?: string[];
  exam?: ExamRef;
  difficulty: DifficultyLevel;
  estimatedMinutes?: number;
  tags?: string[];
  /** Optional course-authored model used by the explicit Create a visual action in the problem. */
  visualization?: SimulationSpec;
  /** Vetted plot of source equations; never populated by a chat model. */
  visualizationPlot?: RenderInteractivePlotInput & { explanation: string };
  statement: string;
  given?: string[];
  referenceTables?: ReferenceTableUse[];
  asked?: string;
  simulation?: SimulationSpec;
  /** Additional source visuals, in reading order. */
  simulations?: SimulationSpec[];
  steps: SolutionStep[];
  finalAnswer: string;
  takeaway?: string;
}

export type LessonItem = MaterialItem | PracticeItem | ProblemItem;

export interface MockChoiceQuestion extends PracticeQuestion {
  kind: 'choice';
  points: number;
  title?: string;
  topic?: string;
  difficulty?: DifficultyLevel;
  solutionId?: string;
  sources?: FormulaSource[];
  /** Shown only in direct study or after submission, never during a timed attempt. */
  solutionSimulation?: SimulationSpec;
}

export interface MockEssayQuestion {
  kind: 'essay';
  id: string;
  title: string;
  prompt: string;
  points: number;
  topic?: string;
  difficulty?: DifficultyLevel;
  rubric: RubricCriterion[];
  solutionId: string;
  sources?: FormulaSource[];
  /** Solution lookups appear only in study mode or after submission. */
  referenceTables?: ReferenceTableUse[];
}

export type MockExamQuestion = MockChoiceQuestion | MockEssayQuestion;

export interface MockExam {
  id: string;
  title: string;
  term: string;
  aliases?: string[];
  revision?: number;
  durationMinutes: number;
  description: string;
  instructions: string[];
  formulaSheet?: string;
  sources?: FormulaSource[];
  questions: MockExamQuestion[];
}

export interface CourseModule {
  id: string;
  code?: string;
  title: string;
  items: LessonItem[];
}

/** Translation overlays only replace display text; stable IDs, answer keys and physics stay in the source. */
type TranslationInvariant = 'id' | 'key' | 'slug' | 'kind' | 'type' | 'mode' | 'code' | 'domain' | 'difficulty' | 'correctOptionId' | 'misconceptionTag' | 'latex' | 'unit' | 'data' | 'sourceDetails' | 'examFacsimiles' | 'examFigures' | 'relatedProblemId' | 'solutionId' | 'analysisFormat' | 'theoryOnly' | 'url' | 'playback' | 'defaultPlaying' | 'sourceFormula' | 'sourceFormulaLabel' | 'presentation' | 'provenance' | 'values' | 'tableId' | 'highlights' | 'expression' | 'color';
export type TextTranslation<T> = T extends string ? string
  : T extends readonly (infer E)[] ? E extends string ? string[]
    : Array<TextTranslation<E> & (E extends { id: string } ? { id: string } : E extends { key: string } ? { key: string } : unknown)>
  : T extends object ? { [K in keyof T as K extends TranslationInvariant ? never : K]?: TextTranslation<T[K]> }
  : never;

export type LessonTranslation = TextTranslation<LessonItem>;
export type MockExamTranslation = TextTranslation<MockExam>;

export interface CourseTranslation {
  title?: string;
  subtitle?: string;
  semester?: string;
  mockExams?: Record<string, MockExamTranslation>;
  referenceTables?: Record<string, TextTranslation<ReferenceTable>>;
  /** Key modules and lessons by source IDs, never by translated titles or array positions. */
  modules?: Record<string, {
    title?: string;
    items?: Record<string, LessonTranslation>;
  }>;
}

/** A program and its semester form one placement, including for shared courses. */
export interface CurriculumPlacement {
  programCode: string;
  programName: Record<Locale, string>;
  semester: number;
  /** Official program table, e.g. https://six.itb.ac.id/pub/kur2024/131. */
  sourceUrl: string;
}

export interface CourseCurriculum {
  institution: 'ITB';
  year: 2024;
  placements: CurriculumPlacement[];
}

export interface CourseConfig {
  slug: string;
  code: string;
  title: string;
  subtitle: string;
  domain: string;
  /** Optional display context; catalog filters use curriculum.placements instead. */
  semester?: string;
  enableShowcase?: boolean;
  sourceLanguage?: Locale;
  /** Default solution structure; mixed courses may override it per problem. */
  analysisFormat?: EngineeringFormat;
  translations?: Partial<Record<Locale, CourseTranslation>>;
  catalog?: { listed?: boolean; status?: 'published' | 'draft' | 'showcase'; order?: number };
  /** Required by publish validation for real courses; drafts may omit it. */
  curriculum?: CourseCurriculum;
  modules: CourseModule[];
  mockExams?: MockExam[];
  referenceTables?: ReferenceTable[];
}
