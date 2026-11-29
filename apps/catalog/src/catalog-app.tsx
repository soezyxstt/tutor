import { useDeferredValue, useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, BookOpen, CheckCheck, ClipboardList, FileText, RotateCcw, Search, SearchX, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CatalogShell, languageHref, useLanguage, useUrlSearch, updateUrlSearchParams } from '@tutor/core/catalog';
import { Button, Input, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@tutor/ui';
import generatedCatalog from './generated/catalog.json';
import type { CatalogCourse, CatalogFilter, CatalogFilters, CatalogManifest } from './catalog-types';
import {
  DEFAULT_CATALOG_FILTERS,
  catalogFilterParams,
  filterCatalogCourses,
  getCatalogOptions,
  hasCatalogUrlFilters,
  normalizeCatalogFilters,
  readCatalogFilters,
  readCatalogUrlFilters,
  writeCatalogFilters,
} from './catalog-filters';

const manifest = generatedCatalog as CatalogManifest;

function CourseRow({ course }: { course: CatalogCourse }) {
  const { locale, preference, t } = useLanguage();
  const translated = course.locales[locale];
  const sourceName = course.sourceLanguage === 'id' ? t('Bahasa Indonesia', 'Indonesian') : t('bahasa Inggris', 'English');
  const availableLanguages = Object.entries(course.locales)
    .filter(([, data]) => data.status !== 'unavailable')
    .map(([key, data]) => `${key === 'id' ? t('Bahasa Indonesia', 'Indonesian') : t('Inggris', 'English')}${data.status === 'partial' ? t(' (sebagian)', ' (partial)') : ''}`);
  const contentCounts = [
    { key: 'materials' as const, icon: BookOpen, label: t('materi', course.counts.materials === 1 ? 'material' : 'materials') },
    { key: 'practices' as const, icon: CheckCheck, label: t('latihan', course.counts.practices === 1 ? 'practice set' : 'practice sets') },
    { key: 'problems' as const, icon: FileText, label: t('pembahasan', course.counts.problems === 1 ? 'worked solution' : 'worked solutions') },
    { key: 'mockExams' as const, icon: ClipboardList, label: t('paket mock-up', course.counts.mockExams === 1 ? 'mock exam' : 'mock exams') },
  ].filter(({ key }) => (course.counts[key] ?? 0) > 0);

  return (
    <motion.li layout="position" initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
      <a href={languageHref(course.url, preference)} className="catalog-course group block rounded-sm py-6 transition-colors sm:py-7">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <div className="mb-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-muted-foreground">
              <span className="font-mono text-[11px]">{course.code}</span>
              <span aria-hidden="true">·</span>
              <span>{course.counts.modules} {t('modul', course.counts.modules === 1 ? 'module' : 'modules')}</span>
              {course.status === 'showcase' && <><span aria-hidden="true">·</span><span>{t('Contoh pembelajaran', 'Learning demo')}</span></>}
            </div>
            <h2 className="text-xl leading-snug font-semibold tracking-tight transition-colors group-hover:text-primary sm:text-[23px]">
              {translated.title}
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-foreground/85">
              {course.curriculum.placements.map((placement) => (
                `${placement.programName[locale]} · ${t('Semester', 'Semester')} ${placement.semester}`
              )).join(' / ')}
            </p>
            <p className="mt-2 max-w-2xl text-[13px] leading-relaxed text-muted-foreground sm:text-sm">{translated.subtitle}</p>
          </div>
          <ArrowUpRight className="mt-1 size-[19px] shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" aria-hidden="true" />
        </div>

        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2.5 text-xs text-foreground/85 sm:gap-x-6 sm:text-[13px]">
          {contentCounts.map(({ key, icon: Icon, label }) => (
            <span key={key} className="inline-flex items-center gap-1.5">
              <Icon className="size-3.5 text-muted-foreground" aria-hidden="true" />
              <span>{course.counts[key]} {label}</span>
            </span>
          ))}
        </div>

        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
          {translated.modules.slice(0, 4).map((module) => module.title).join(' · ')}
          {translated.modules.length > 4 ? ` · +${translated.modules.length - 4} ${t('modul', 'modules')}` : ''}
        </p>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-x-5 gap-y-3 border-l-2 border-border pl-3 text-xs leading-relaxed text-muted-foreground">
          <div className="space-y-1">
            {course.exams.length > 0 && <p>{t('Soal ujian', 'Exam papers')}: {course.exams.slice(0, 4).map((exam) => `${exam.term} ${exam.year}`).join(' · ')}{course.exams.length > 4 ? ` · +${course.exams.length - 4}` : ''}</p>}
            <p>{t('Bahasa materi', 'Content languages')}: {availableLanguages.join(' · ')}</p>
            {translated.status === 'unavailable' && <p>{t(`Isi materi masih dalam ${sourceName}.`, `Course content is currently in ${sourceName}.`)}</p>}
          </div>
          <span className="inline-flex items-center gap-1 font-medium text-primary">
            {t('Buka materi', 'Open course')}
            <ArrowUpRight className="size-3" aria-hidden="true" />
          </span>
        </div>
      </a>
    </motion.li>
  );
}

function CatalogSelect({ id, label, value, allLabel, options, onChange, className = '' }: {
  id: string;
  label: string;
  value: string;
  allLabel: string;
  options: { value: string; label: string }[];
  onChange: (value: string) => void;
  className?: string;
}) {
  return (
    <div className={`min-w-0 ${className}`}>
      <label htmlFor={id} className="block text-xs text-muted-foreground">{label}</label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger id={id} className="mt-1 h-10 w-full px-0 text-sm sm:h-9" aria-label={label}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent align="start" className="max-w-[calc(100vw-2.5rem)] sm:max-w-lg">
          <SelectItem value="all">{allLabel}</SelectItem>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value} className="min-h-9 sm:min-h-8">
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

export function CatalogApp() {
  const { locale, t } = useLanguage();
  const courses = manifest.courses;
  const urlSearch = useUrlSearch();
  const [savedFilters] = useState<CatalogFilters>(() => readCatalogFilters(courses));
  const [search, setSearch] = useState(() => hasCatalogUrlFilters(urlSearch) ? '' : savedFilters.search);
  const selection = useMemo(() => readCatalogUrlFilters(urlSearch, courses, savedFilters), [urlSearch, courses, savedFilters]);
  const filters = useMemo(() => ({ ...selection, search }), [selection, search]);
  const deferredSearch = useDeferredValue(filters.search);
  const options = useMemo(() => getCatalogOptions(courses, filters, locale), [courses, filters, locale]);
  const contentFilters: { value: CatalogFilter; label: string }[] = [
    { value: 'all', label: t('Semua isi', 'All content') },
    { value: 'materials', label: t('Materi', 'Materials') },
    { value: 'practices', label: t('Latihan', 'Practice') },
    { value: 'problems', label: t('Pembahasan soal', 'Worked solutions') },
    { value: 'mockExams', label: t('Mock-up ujian', 'Mock exams') },
  ].filter(({ value }) => value === 'all' || courses.some((course) => (course.counts[value as Exclude<CatalogFilter, 'all'>] ?? 0) > 0)) as { value: CatalogFilter; label: string }[];

  const results = useMemo(
    () => filterCatalogCourses(courses, { ...filters, search: deferredSearch }, locale),
    [courses, deferredSearch, filters, locale],
  );
  const hasFilters = filters.program !== 'all' || filters.semester !== 'all'
    || filters.course !== 'all' || filters.content !== 'all' || filters.search.length > 0;
  const updateFilter = (key: keyof CatalogFilters, value: string) => {
    if (key === 'search') { setSearch(value); return; }
    updateUrlSearchParams(catalogFilterParams(normalizeCatalogFilters({ ...filters, [key]: value }, courses)));
  };
  const resetFilters = () => {
    setSearch('');
    updateUrlSearchParams(catalogFilterParams({ ...DEFAULT_CATALOG_FILTERS }));
  };

  useEffect(() => {
    if (window.location.search === urlSearch) updateUrlSearchParams(catalogFilterParams(selection), { history: 'replace' });
  }, [selection, urlSearch]);
  useEffect(() => { writeCatalogFilters(filters); }, [filters]);
  useEffect(() => { document.title = t('Materi dan pembahasan · Tutor', 'Materials and solutions · Tutor'); }, [t]);

  return (
    <CatalogShell>
      <section aria-labelledby="catalog-heading">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <div className="max-w-xl">
            <h1 id="catalog-heading" className="text-[28px] leading-tight font-semibold tracking-[-0.035em] sm:text-[34px]">
              {t('Materi dan pembahasan', 'Materials and solutions')}
            </h1>
            <p className="mt-3 max-w-lg text-sm leading-7 text-muted-foreground">
              {courses.length > 0
                ? t('Pilih mata kuliah untuk membaca materi, mencoba latihan, dan mengikuti pembahasan langkah demi langkah.', 'Choose a course to read the material, try a practice set, and follow each step of a worked solution.')
                : t('Materi kuliah, latihan, dan pembahasan soal akan terkumpul di sini.', 'Course materials, practice sets, and worked solutions will appear here.')}
            </p>
          </div>
          {courses.length > 0 && <p className="pb-0.5 text-xs text-muted-foreground sm:text-right">
            <span className="font-medium text-foreground">{courses.length}</span> {t('mata kuliah tersedia', courses.length === 1 ? 'course available' : 'courses available')}
          </p>}
        </div>

        {courses.length > 0 && <section aria-label={t('Filter katalog', 'Catalog filters')} className="mt-6 border-y border-border sm:mt-7">
          <div className="flex flex-col gap-1 border-b border-border py-2.5 sm:flex-row sm:items-center sm:gap-5">
            <div className="relative flex min-w-0 flex-1 items-center gap-2">
              <Search className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
              <label htmlFor="course-search" className="sr-only">{t('Cari mata kuliah, topik, atau ujian', 'Search courses, topics, or exams')}</label>
              <Input id="course-search" type="search" value={filters.search} onChange={(event) => updateFilter('search', event.target.value)} placeholder={t('Cari mata kuliah, topik, atau ujian…', 'Search courses, topics, or exams…')} className="h-10 border-0 px-0 text-sm focus-visible:ring-2 focus-visible:ring-ring sm:h-9 [&::-webkit-search-cancel-button]:appearance-none" />
              {filters.search && <Button variant="icon" size="icon" className="size-9" onClick={() => updateFilter('search', '')} aria-label={t('Hapus pencarian', 'Clear search')}><X className="size-3.5" /></Button>}
            </div>
            {contentFilters.length > 1 && <Select value={filters.content} onValueChange={(value) => updateFilter('content', value)}>
              <SelectTrigger className="h-9 w-fit min-w-36 pl-0 sm:pl-1.5" aria-label={t('Jenis isi', 'Content type')}><SelectValue /></SelectTrigger>
              <SelectContent align="end">{contentFilters.map((item) => <SelectItem key={item.value} value={item.value} className="min-h-9 sm:min-h-8">{item.label}</SelectItem>)}</SelectContent>
            </Select>}
          </div>
          <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,0.65fr)] gap-x-6 gap-y-3 py-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,0.6fr)_minmax(0,1.5fr)] sm:gap-x-7">
            <CatalogSelect id="catalog-program" label={t('Program studi', 'Study program')} value={filters.program} allLabel={t('Semua program studi', 'All study programs')} options={options.programs} onChange={(value) => updateFilter('program', value)} />
            <CatalogSelect id="catalog-semester" label={t('Semester', 'Semester')} value={filters.semester} allLabel={t('Semua semester', 'All semesters')} options={options.semesters} onChange={(value) => updateFilter('semester', value)} />
            <CatalogSelect id="catalog-course" label={t('Mata kuliah', 'Course')} value={filters.course} allLabel={t('Semua mata kuliah', 'All courses')} options={options.courses} onChange={(value) => updateFilter('course', value)} className="col-span-2 sm:col-span-1" />
          </div>
          <div className="flex min-h-10 flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-border py-1.5">
            <p className="text-xs leading-relaxed text-muted-foreground">{t('Pilihan filter diingat di browser ini.', 'This browser remembers your filters.')}</p>
            {hasFilters && <Button variant="ghost" className="h-8 px-1.5" onClick={resetFilters}><RotateCcw className="size-3" />{t('Atur ulang', 'Reset filters')}</Button>}
          </div>
        </section>}

        {courses.length > 0 && <div aria-live="polite" aria-atomic="true" className="pt-4 text-xs text-muted-foreground">
          {t(`${results.length} dari ${courses.length} mata kuliah`, `${results.length} of ${courses.length} courses`)}
        </div>}
        <ul className="divide-y divide-border" aria-label={t('Daftar mata kuliah', 'Course list')}>
          <AnimatePresence initial={false}>{results.map((course) => <CourseRow key={course.slug} course={course} />)}</AnimatePresence>
        </ul>
        {results.length === 0 && <div className="py-12 text-center">
          {courses.length === 0 ? <BookOpen className="mx-auto mb-3 size-6 text-muted-foreground" aria-hidden="true" /> : <SearchX className="mx-auto mb-3 size-6 text-muted-foreground" aria-hidden="true" />}
          <h2 className="text-base font-medium">{courses.length === 0 ? t('Belum ada mata kuliah', 'No courses yet') : t('Belum ada yang cocok', 'No matching courses')}</h2>
          <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">{courses.length === 0 ? t('Materi baru akan muncul di sini saat tersedia.', 'New course materials will appear here when available.') : t('Ubah filter atau kata pencarian untuk melihat mata kuliah lain.', 'Change your filters or search to find other courses.')}</p>
          {hasFilters && <Button variant="ghost" className="mt-4" onClick={resetFilters}>{t('Tampilkan semua', 'Show all courses')}</Button>}
        </div>}
        {courses.length > 0 && <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
          {t('Program studi dan semester mengikuti ', 'Study programs and semesters follow the ')}
          <a href="https://six.itb.ac.id/pub/kur2024" target="_blank" rel="noreferrer" className="rounded underline underline-offset-4 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">{t('Kurikulum ITB 2024', 'ITB 2024 curriculum')}</a>.
        </p>}
      </section>
    </CatalogShell>
  );
}
