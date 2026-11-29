import type { CourseCurriculum } from '@tutor/core/catalog';

export type CatalogLocale = 'id' | 'en';
export type CatalogFilter = 'all' | 'materials' | 'practices' | 'problems' | 'mockExams';

export interface CatalogFilters {
  program: string;
  semester: string;
  course: string;
  content: CatalogFilter;
  search: string;
}

export interface CatalogCourse {
  slug: string;
  code: string;
  url: string;
  sourceLanguage: CatalogLocale;
  status: 'published' | 'showcase';
  order: number;
  curriculum: CourseCurriculum;
  counts: { modules: number; materials: number; practices: number; problems: number; mockExams?: number };
  locales: Record<CatalogLocale, {
    title: string;
    subtitle: string;
    modules: { id: string; code?: string; title: string }[];
    status: 'source' | 'complete' | 'partial' | 'unavailable';
    translatedItems: number;
    totalItems: number;
    translatedMockExams?: number;
    totalMockExams?: number;
  }>;
  exams: { term: string; year: number; problems: number }[];
}

export interface CatalogManifest {
  schemaVersion: 2;
  courses: CatalogCourse[];
}
