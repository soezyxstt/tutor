export type {
  CourseConfig,
  CourseCurriculum,
  CurriculumPlacement,
  CourseTranslation,
  LessonTranslation,
  TextTranslation,
  CourseModule,
  DifficultyLevel,
  EngineeringFormat,
  EssayPracticeTask,
  ExamHook,
  ExamRef,
  FormulaSource,
  ReferenceTable,
  ReferenceTableUse,
  GuidedPracticeTask,
  LessonItem,
  LessonKind,
  MaterialDerivation,
  MaterialItem,
  MicroTheoryUnit,
  MockChoiceQuestion,
  MockEssayQuestion,
  MockExamQuestion,
  MockExam,
  MockExamTranslation,
  PracticeItem,
  PracticeOption,
  PracticeQuestion,
  ProblemItem,
  RubricCriterion,
  SimulationParamDef,
  SimulationSpec,
  SolutionStep,
  StepCheckpoint,
  StepRationale,
} from './types/course';

export {
  useTutorStore,
  type InlineAiAnchorState,
  type ReadingFontSize,
} from './store/tutor-store';

export { TutorApp } from './app/tutor-app';
export { useUrlSearch, useUrlState, updateUrlSearchParams } from './navigation/url-state';
export type { UrlParamPatch, UrlUpdateOptions } from './navigation/url-state';
export { TutorShell } from './layout/tutor-shell';
export {
  TutorSidebarContent,
  type SidebarFilter,
  type SidebarGroupMode,
} from './layout/tutor-sidebar';
export { TutorTopbar } from './layout/tutor-topbar';
export { QuickSearchDialog } from './layout/quick-search-dialog';

export { MathMarkdown } from './content/math-markdown';
export { MathExpression } from './content/math-expression';
export { Callout, type CalloutTone } from './content/callout';
export { ReferenceTablesProvider, ReferenceTablesButton, ReferenceTableUses, ReferenceTableGrid } from './content/reference-tables';
export { StepDisclosure } from './content/step-disclosure';
export { ProblemView } from './content/problem-view';
export { MaterialView } from './content/material-view';
export { PracticeView } from './content/practice-view';

export { SimulationStage } from './simulation/simulation-stage';
export { InteractiveVisualFrame } from './simulation/interactive-visual-frame';
export { DiagramMathLayer, SvgMathLabel } from './simulation/diagram-math-layer';
export type { DiagramMathLabel, DiagramMathLayerHandle, SvgMathLabelProps } from './simulation/diagram-math-layer';
export {
  registerSimulation,
  getSimulationComponent,
} from './simulation/simulation-registry';
export type { SimulationRendererProps } from './simulation/damped-oscillator-sim';

export { InlineAiThread } from './ai/inline-ai-thread';
export { AgentButton, AgentSlider } from './ai/agent-controls';
export { SelectionAiPopover } from './ai/selection-ai-popover';
export {
  updateSimulationParamsSchema,
  revealSolutionStepSchema,
  showFormulaBreakdownSchema,
  showStepDerivationSchema,
  showComparisonTableSchema,
  showQuickQuizSchema,
  showPitfallWarningSchema,
  renderInteractivePlotSchema,
  renderInteractive3DSchema,
  renderInteractiveSimulationSchema,
  type AiUiToolInvocation,
  type UpdateSimulationParamsInput,
  type RevealSolutionStepInput,
  type ShowFormulaBreakdownInput,
  type ShowStepDerivationInput,
  type ShowComparisonTableInput,
  type ShowQuickQuizInput,
  type ShowPitfallWarningInput,
  type RenderInteractivePlotInput,
  type RenderInteractive3DInput,
  type RenderInteractiveSimulationInput,
} from './ai/ui-sdk/tools';
export { AiToolInvocationView } from './ai/ui-sdk/tool-renderers';

export { CoreShowcaseView } from './showcase/core-showcase-view';
export * from './i18n';
export { CatalogShell } from './catalog/catalog-shell';
