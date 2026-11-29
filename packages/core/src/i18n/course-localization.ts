import type { CourseConfig, LessonItem, LessonTranslation } from '../types/course';
import type { Locale } from './language';

const invariantKeys = new Set([
  'id', 'key', 'slug', 'kind', 'type', 'mode', 'code', 'domain', 'difficulty',
  'correctOptionId', 'misconceptionTag', 'latex', 'unit', 'data', 'sourceDetails', 'examFacsimiles', 'examFigures', 'relatedProblemId',
  'solutionId', 'analysisFormat', 'theoryOnly', 'url', 'playback', 'defaultPlaying', 'sourceFormula', 'sourceFormulaLabel',
  'presentation', 'provenance', 'values', 'tableId', 'highlights', 'expression', 'color',
]);

type MergeState = { missing: boolean; translated: boolean };

/** Only visit source keys. This cannot add/reorder lessons, change answer keys, or alter numerical data. */
function mergeText(source: unknown, overlay: unknown, state: MergeState, key = ''): unknown {
  if (invariantKeys.has(key)) return source;
  if (typeof source === 'string') {
    if (typeof overlay === 'string' && (overlay.trim() || !source.trim())) {
      state.translated = true;
      return overlay;
    }
    if (source.trim()) state.missing = true;
    return source;
  }
  if (Array.isArray(source)) {
    const translatedArray = Array.isArray(overlay) ? overlay : [];
    return source.map((entry, index) => {
      const stableKey = entry && typeof entry === 'object'
        ? 'id' in entry ? 'id' : 'key' in entry ? 'key' : null
        : null;
      const candidate = stableKey
        ? translatedArray.find((next) => next && typeof next === 'object' && next[stableKey] === entry[stableKey])
        : translatedArray[index];
      return mergeText(entry, candidate, state);
    });
  }
  if (source && typeof source === 'object') {
    const values = overlay && typeof overlay === 'object' ? overlay as Record<string, unknown> : {};
    return Object.fromEntries(Object.entries(source).map(([name, value]) => [name, mergeText(value, values[name], state, name)]));
  }
  return source;
}

export function localizeLesson(item: LessonItem, translation?: LessonTranslation) {
  const state: MergeState = { missing: false, translated: false };
  const localized = mergeText(item, translation, state) as LessonItem;
  return { item: localized, complete: !state.missing, partial: state.translated && state.missing };
}

export function resolveCourseLocale(source: CourseConfig, locale: Locale) {
  const sourceLanguage = source.sourceLanguage ?? 'id';
  const translatedItemIds: string[] = [];
  const missingItemIds: string[] = [];
  const partiallyTranslatedItemIds: string[] = [];
  const translatedMockExamIds: string[] = [];
  const missingMockExamIds: string[] = [];
  const partiallyTranslatedMockExamIds: string[] = [];
  const translatedReferenceTableIds: string[] = [];
  const missingReferenceTableIds: string[] = [];
  const partiallyTranslatedReferenceTableIds: string[] = [];
  if (sourceLanguage === locale) {
    return { course: source, sourceLanguage, translatedItemIds: source.modules.flatMap((module) => module.items.map((item) => item.id)), missingItemIds, partiallyTranslatedItemIds, translatedMockExamIds: (source.mockExams ?? []).map((exam) => exam.id), missingMockExamIds, partiallyTranslatedMockExamIds, translatedReferenceTableIds: (source.referenceTables ?? []).map((table) => table.id), missingReferenceTableIds, partiallyTranslatedReferenceTableIds };
  }
  const translation = source.translations?.[locale];
  const course: CourseConfig = {
    ...source,
    title: translation?.title ?? source.title,
    subtitle: translation?.subtitle ?? source.subtitle,
    semester: translation?.semester ?? source.semester,
    referenceTables: source.referenceTables?.map((table) => {
      const state: MergeState = { missing: false, translated: false };
      const localized = mergeText(table, translation?.referenceTables?.[table.id], state) as typeof table;
      if (state.missing) missingReferenceTableIds.push(table.id);
      else translatedReferenceTableIds.push(table.id);
      if (state.missing && state.translated) partiallyTranslatedReferenceTableIds.push(table.id);
      return localized;
    }),
    mockExams: source.mockExams?.map((exam) => {
      const state: MergeState = { missing: false, translated: false };
      const localized = mergeText(exam, translation?.mockExams?.[exam.id], state) as typeof exam;
      if (state.missing) missingMockExamIds.push(exam.id);
      else translatedMockExamIds.push(exam.id);
      if (state.missing && state.translated) partiallyTranslatedMockExamIds.push(exam.id);
      return localized;
    }),
    modules: source.modules.map((module) => ({
      ...module,
      title: translation?.modules?.[module.id]?.title ?? module.title,
      items: module.items.map((item) => {
        const result = localizeLesson(item, translation?.modules?.[module.id]?.items?.[item.id]);
        if (result.complete) translatedItemIds.push(item.id);
        else missingItemIds.push(item.id);
        if (result.partial) partiallyTranslatedItemIds.push(item.id);
        return result.item;
      }),
    })),
  };
  return { course, sourceLanguage, translatedItemIds, missingItemIds, partiallyTranslatedItemIds, translatedMockExamIds, missingMockExamIds, partiallyTranslatedMockExamIds, translatedReferenceTableIds, missingReferenceTableIds, partiallyTranslatedReferenceTableIds };
}
