import type { CatalogCourse, CatalogFilter, CatalogFilters, CatalogLocale } from './catalog-types';

export const CATALOG_FILTERS_STORAGE_KEY = 'tutor:catalog:filters:v1';

export const DEFAULT_CATALOG_FILTERS: Readonly<CatalogFilters> = Object.freeze({
  program: 'all',
  semester: 'all',
  course: 'all',
  content: 'all',
  search: '',
});

const contentFilters = new Set<CatalogFilter>(['all', 'materials', 'practices', 'problems', 'mockExams']);
const urlFilterKeys = ['program', 'semester', 'course', 'content'] as const;

export interface CatalogOption {
  value: string;
  label: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function matchesPlacement(course: CatalogCourse, filters: Pick<CatalogFilters, 'program' | 'semester'>) {
  // A program and semester must belong to the same curriculum entry.
  return course.curriculum.placements.some((placement) =>
    (filters.program === 'all' || placement.programCode === filters.program) &&
    (filters.semester === 'all' || String(placement.semester) === filters.semester)
  );
}

/** Remove stale choices in parent-to-child order, keeping every compatible choice. */
export function normalizeCatalogFilters(value: unknown, courses: CatalogCourse[]): CatalogFilters {
  const candidate = isRecord(value) ? value : {};
  const filters: CatalogFilters = { ...DEFAULT_CATALOG_FILTERS };
  filters.search = typeof candidate.search === 'string' ? candidate.search : '';

  if (typeof candidate.content === 'string' && contentFilters.has(candidate.content as CatalogFilter)) {
    const content = candidate.content as CatalogFilter;
    if (content === 'all' || courses.some((course) => (course.counts[content] ?? 0) > 0)) {
      filters.content = content;
    }
  }

  if (typeof candidate.program === 'string' && courses.some((course) =>
    course.curriculum.placements.some((placement) => placement.programCode === candidate.program)
  )) {
    filters.program = candidate.program;
  }

  if (typeof candidate.semester === 'string' && courses.some((course) =>
    matchesPlacement(course, { program: filters.program, semester: candidate.semester as string })
  )) {
    filters.semester = candidate.semester;
  }

  if (typeof candidate.course === 'string' && courses.some((course) =>
    course.code === candidate.course && matchesPlacement(course, filters)
  )) {
    filters.course = candidate.course;
  }

  return filters;
}

/** Read synchronously for useState's initializer, before any persistence effect runs. */
export function readCatalogFilters(
  courses: CatalogCourse[],
  storage?: Pick<Storage, 'getItem'> | null,
): CatalogFilters {
  try {
    const target = storage === undefined ? (typeof window === 'undefined' ? null : window.localStorage) : storage;
    const raw = target?.getItem(CATALOG_FILTERS_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_CATALOG_FILTERS };
    const saved: unknown = JSON.parse(raw);
    if (!isRecord(saved) || saved.version !== 1 || !isRecord(saved.filters)) {
      return { ...DEFAULT_CATALOG_FILTERS };
    }
    return normalizeCatalogFilters(saved.filters, courses);
  } catch {
    // Browsers may deny storage, and old or edited values may not be valid JSON.
    return { ...DEFAULT_CATALOG_FILTERS };
  }
}

export function hasCatalogUrlFilters(search: string): boolean {
  const params = new URLSearchParams(search);
  return urlFilterKeys.some((key) => params.has(key));
}

/** A shared filter link is self-contained: saved filters/search cannot narrow it. */
export function readCatalogUrlFilters(search: string, courses: CatalogCourse[], saved: CatalogFilters = { ...DEFAULT_CATALOG_FILTERS }): CatalogFilters {
  if (!hasCatalogUrlFilters(search)) return normalizeCatalogFilters(saved, courses);
  const params = new URLSearchParams(search);
  const candidate: Record<string, unknown> = {};
  for (const key of urlFilterKeys) {
    const values = params.getAll(key);
    if (values.length === 1) candidate[key] = values[0];
  }
  return normalizeCatalogFilters(candidate, courses);
}

/** Explicit `course=all` makes a reset shareable even with saved browser filters. */
export function catalogFilterParams(filters: CatalogFilters): Record<typeof urlFilterKeys[number], string | null> {
  const params = Object.fromEntries(urlFilterKeys.map((key) => [key, filters[key] === 'all' ? null : filters[key]])) as Record<typeof urlFilterKeys[number], string | null>;
  if (urlFilterKeys.every((key) => params[key] === null)) params.course = 'all';
  return params;
}

export function writeCatalogFilters(
  filters: CatalogFilters,
  storage?: Pick<Storage, 'setItem'> | null,
): void {
  try {
    const target = storage === undefined ? (typeof window === 'undefined' ? null : window.localStorage) : storage;
    target?.setItem(CATALOG_FILTERS_STORAGE_KEY, JSON.stringify({ version: 1, filters }));
  } catch {
    // Filtering remains usable when storage is denied or its quota is full.
  }
}

/** Choices depend only on their parent filters, never on search or content type. */
export function getCatalogOptions(
  courses: CatalogCourse[],
  filters: CatalogFilters,
  locale: CatalogLocale,
): { programs: CatalogOption[]; semesters: CatalogOption[]; courses: CatalogOption[] } {
  const programs = new Map<string, CatalogOption>();
  const semesters = new Set<number>();
  const availableCourses = new Map<string, CatalogOption>();
  for (const course of courses) {
    for (const placement of course.curriculum.placements) {
      programs.set(placement.programCode, { value: placement.programCode, label: placement.programName[locale] });
      if (filters.program === 'all' || filters.program === placement.programCode) semesters.add(placement.semester);
    }
    if (matchesPlacement(course, filters) && !availableCourses.has(course.code)) {
      availableCourses.set(course.code, { value: course.code, label: `${course.code} · ${course.locales[locale].title}` });
    }
  }
  const compare = new Intl.Collator(locale, { numeric: true, sensitivity: 'base' }).compare;
  return {
    programs: [...programs.values()].sort((a, b) => compare(a.label, b.label) || compare(a.value, b.value)),
    semesters: [...semesters].sort((a, b) => a - b).map((value) => ({ value: String(value), label: `Semester ${value}` })),
    courses: [...availableCourses.values()].sort((a, b) => compare(a.value, b.value)),
  };
}

export function filterCatalogCourses(
  courses: CatalogCourse[],
  filters: CatalogFilters,
  locale: CatalogLocale,
): CatalogCourse[] {
  const words = filters.search.trim().toLocaleLowerCase(locale).split(/\s+/).filter(Boolean);
  return courses.filter((course) => {
    if (!matchesPlacement(course, filters)) return false;
    if (filters.course !== 'all' && course.code !== filters.course) return false;
    if (filters.content !== 'all' && (course.counts[filters.content] ?? 0) === 0) return false;
    if (words.length === 0) return true;
    const text = [
      course.code,
      course.slug,
      ...Object.values(course.locales).flatMap((data) => [data.title, data.subtitle, ...data.modules.map((module) => module.title)]),
      ...course.exams.map((exam) => `${exam.term} ${exam.year}`),
      ...course.curriculum.placements.flatMap((placement) => [
        placement.programCode, placement.programName.id, placement.programName.en, `semester ${placement.semester}`,
      ]),
    ].join(' ').toLocaleLowerCase(locale);
    return words.every((word) => text.includes(word));
  });
}
