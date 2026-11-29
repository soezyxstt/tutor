import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CATALOG_FILTERS_STORAGE_KEY,
  DEFAULT_CATALOG_FILTERS,
  catalogFilterParams,
  filterCatalogCourses,
  getCatalogOptions,
  hasCatalogUrlFilters,
  normalizeCatalogFilters,
  readCatalogFilters,
  readCatalogUrlFilters,
  writeCatalogFilters,
} from '../src/catalog-filters';
import type { CatalogCourse, CatalogFilters } from '../src/catalog-types';

function course(code: string, slug: string, placements: [string, number][], title = code): CatalogCourse {
  const names: Record<string, { id: string; en: string }> = {
    '131': { id: 'Teknik Mesin', en: 'Mechanical Engineering' },
    '136': { id: 'Teknik Dirgantara', en: 'Aerospace Engineering' },
    '137': { id: 'Teknik Material', en: 'Materials Engineering' },
  };
  return {
    code, slug, url: `https://${slug}.tutor.adihnursyam.com`, sourceLanguage: 'id', status: 'published', order: 0,
    counts: { modules: 1, materials: 1, practices: 1, problems: 1 },
    locales: {
      id: { title, subtitle: 'Materi dan pembahasan', modules: [{ id: 'module', title: 'Pengantar' }], status: 'source', translatedItems: 1, totalItems: 1 },
      en: { title: `English ${title}`, subtitle: 'Materials and solutions', modules: [{ id: 'module', title: 'Introduction' }], status: 'complete', translatedItems: 1, totalItems: 1 },
    },
    exams: [{ term: 'UTS', year: 2025, problems: 1 }],
    curriculum: {
      institution: 'ITB', year: 2024,
      placements: placements.map(([programCode, semester]) => ({
        programCode, semester, programName: names[programCode], sourceUrl: `https://six.itb.ac.id/pub/kur2024/${programCode}`,
      })),
    },
  };
}

// The shared course has different study semesters on purpose: testing independent
// arrays would incorrectly match program 131 + semester 4 or program 136 + 3.
const shared = course('WF2102', 'shared', [['131', 3], ['136', 4]], 'Aljabar Linear');
const heat = course('MS3103', 'heat', [['131', 5]], 'Perpindahan Panas');
heat.counts.mockExams = 2;
const material = course('MT2205', 'material', [['137', 4]], 'Statistika Material');
const courses = [heat, shared, material];
const initial: CatalogFilters = { ...DEFAULT_CATALOG_FILTERS };
const selected: CatalogFilters = { program: '131', semester: '5', course: 'MS3103', content: 'mockExams', search: 'Panas' };
const storageWith = (value: unknown) => ({ getItem: () => JSON.stringify(value) });

test('filter choices restore from versioned storage using stable codes', () => {
  let stored = '';
  writeCatalogFilters(selected, { setItem: (key, value) => { assert.equal(key, CATALOG_FILTERS_STORAGE_KEY); stored = value; } });
  assert.deepEqual(JSON.parse(stored), { version: 1, filters: selected });
  const restored = readCatalogFilters(courses, { getItem: (key) => { assert.equal(key, CATALOG_FILTERS_STORAGE_KEY); return stored; } });
  assert.deepEqual(restored, selected);
  assert.deepEqual(filterCatalogCourses(courses, restored, 'id').map((entry) => entry.code), ['MS3103']);
  assert.deepEqual(filterCatalogCourses(courses, restored, 'en').map((entry) => entry.code), ['MS3103']);
  assert.equal(getCatalogOptions(courses, restored, 'id').programs.find((option) => option.value === '131')?.label, 'Teknik Mesin');
  assert.equal(getCatalogOptions(courses, restored, 'en').programs.find((option) => option.value === '131')?.label, 'Mechanical Engineering');
});

test('missing, malformed, and unsupported saved values return fresh defaults', () => {
  assert.deepEqual(readCatalogFilters(courses, null), initial);
  assert.deepEqual(readCatalogFilters(courses, { getItem: () => null }), initial);
  assert.deepEqual(readCatalogFilters(courses, { getItem: () => '{broken' }), initial);
  for (const saved of [null, [], true, 1, 'text', {}, { version: 2, filters: selected }, { version: 1, filters: [] }, { version: 1, filters: null }]) {
    assert.deepEqual(readCatalogFilters(courses, storageWith(saved)), initial);
  }
  assert.notEqual(readCatalogFilters(courses, null), DEFAULT_CATALOG_FILTERS);
});

test('denied storage methods and browser storage getter cannot break filtering', () => {
  const blocked = () => { throw new Error('Storage denied'); };
  assert.deepEqual(readCatalogFilters(courses, { getItem: blocked }), initial);
  assert.doesNotThrow(() => writeCatalogFilters(selected, { setItem: blocked }));
  assert.doesNotThrow(() => writeCatalogFilters(selected, null));

  const descriptor = Object.getOwnPropertyDescriptor(globalThis, 'window');
  Object.defineProperty(globalThis, 'window', { configurable: true, value: Object.defineProperty({}, 'localStorage', { get: blocked }) });
  try {
    assert.deepEqual(readCatalogFilters(courses), initial);
    assert.doesNotThrow(() => writeCatalogFilters(selected));
  } finally {
    if (descriptor) Object.defineProperty(globalThis, 'window', descriptor);
    else Reflect.deleteProperty(globalThis, 'window');
  }
});

test('normalization removes stale values and preserves valid choices independently', () => {
  assert.deepEqual(normalizeCatalogFilters({ program: '999', semester: '99', course: 'DELETED', content: 'other', search: 7 }, courses), initial);
  for (const value of [null, [], false, 'text', 3]) assert.deepEqual(normalizeCatalogFilters(value, courses), initial);
  assert.deepEqual(normalizeCatalogFilters({ ...selected, program: '999' }, courses), { ...selected, program: 'all' });
  assert.deepEqual(normalizeCatalogFilters({ ...selected, course: 'DELETED' }, courses), { ...selected, course: 'all' });
  assert.deepEqual(normalizeCatalogFilters({ ...selected, semester: 5 }, courses), { ...selected, semester: 'all' });
  assert.deepEqual(readCatalogFilters(courses, storageWith({ version: 1, filters: { ...selected, semester: '99' } })), { ...selected, semester: 'all' });
});

test('changing a parent clears only incompatible child filters', () => {
  assert.deepEqual(normalizeCatalogFilters({ ...selected, program: '136' }, courses), { ...selected, program: '136', semester: 'all', course: 'all' });
  assert.deepEqual(normalizeCatalogFilters({ ...selected, semester: '3' }, courses), { ...selected, semester: '3', course: 'all' });
  assert.deepEqual(normalizeCatalogFilters({ ...selected, semester: 'all' }, courses), { ...selected, semester: 'all' });
  assert.deepEqual(normalizeCatalogFilters({ ...selected, program: 'all' }, courses), { ...selected, program: 'all' });
});

test('program and semester must match one placement together', () => {
  const values = (program: string, semester: string) => filterCatalogCourses(courses, { ...initial, program, semester }, 'id').map((entry) => entry.slug);
  assert.deepEqual(values('131', '3'), ['shared']);
  assert.deepEqual(values('136', '4'), ['shared']);
  assert.deepEqual(values('131', '4'), []);
  assert.deepEqual(values('136', '3'), []);
  assert.deepEqual(values('all', '4'), ['shared', 'material']);
  assert.deepEqual(values('131', 'all'), ['heat', 'shared']);
});

test('options follow parents, remain bilingual, and are not narrowed by search or content', () => {
  const options = getCatalogOptions(courses, { ...selected, semester: 'all', search: 'no matches' }, 'en');
  assert.deepEqual(options.programs.map((option) => option.value), ['136', '137', '131']);
  assert.deepEqual(options.semesters, [{ value: '3', label: 'Semester 3' }, { value: '5', label: 'Semester 5' }]);
  assert.deepEqual(options.courses.map((option) => option.value), ['MS3103', 'WF2102']);
  assert.equal(options.courses[0].label, 'MS3103 · English Perpindahan Panas');
  assert.deepEqual(getCatalogOptions(courses, { ...initial, program: '136' }, 'id').semesters, [{ value: '4', label: 'Semester 4' }]);
  assert.deepEqual(getCatalogOptions(courses, { ...initial, program: '131', semester: '4' }, 'id').courses, []);
  assert.ok(Object.values(options).every((list) => !list.some((option) => option.value === 'all')));
});

test('course identity groups multiple packages under one code', () => {
  const more = [...courses, { ...heat, slug: 'heat-exams', url: 'https://heat-exams.tutor.adihnursyam.com' }];
  assert.deepEqual(filterCatalogCourses(more, { ...initial, course: 'MS3103' }, 'id').map((entry) => entry.slug), ['heat', 'heat-exams']);
  assert.equal(getCatalogOptions(more, initial, 'id').courses.filter((option) => option.value === 'MS3103').length, 1);
});

test('search and content combine with academic filters and search both languages', () => {
  const found = (search: string) => filterCatalogCourses(courses, { ...initial, program: '131', semester: '5', search }, 'en').map((entry) => entry.code);
  for (const search of ['panas', 'MS3103 2025', 'Mechanical Engineering', 'UTS introduction', 'Teknik Mesin', 'semester 5']) {
    assert.deepEqual(found(search), ['MS3103']);
  }
  assert.deepEqual(found('material'), ['MS3103']);
  assert.deepEqual(found('missing'), []);
  assert.deepEqual(filterCatalogCourses(courses, { ...initial, content: 'mockExams' }, 'id').map((entry) => entry.slug), ['heat']);
  assert.deepEqual(filterCatalogCourses(courses, { ...initial, content: 'mockExams', course: 'WF2102' }, 'id'), []);
  assert.equal(normalizeCatalogFilters({ ...initial, content: 'mockExams' }, [shared]).content, 'all');
});

test('empty catalogs and reset clear all stale selections safely', () => {
  assert.deepEqual(readCatalogFilters([], storageWith({ version: 1, filters: selected })), { ...initial, search: 'Panas' });
  assert.deepEqual(getCatalogOptions([], initial, 'id'), { programs: [], semesters: [], courses: [] });
  assert.deepEqual(filterCatalogCourses([], initial, 'id'), []);
  assert.deepEqual(normalizeCatalogFilters(initial, courses), initial);
  let stored = '';
  writeCatalogFilters({ ...DEFAULT_CATALOG_FILTERS }, { setItem: (_key, value) => { stored = value; } });
  assert.deepEqual(readCatalogFilters(courses, { getItem: () => stored }), initial);
});

test('explicit shared filter links override saved choices as one self-contained selection', () => {
  const saved: CatalogFilters = { program: '137', semester: '4', course: 'MT2205', content: 'problems', search: 'Statistika' };
  assert.deepEqual(readCatalogUrlFilters('?lang=en', courses, saved), saved);
  const linked = readCatalogUrlFilters('?lang=en&course=MS3103', courses, saved);
  assert.deepEqual(linked, { ...initial, course: 'MS3103' });
  assert.deepEqual(filterCatalogCourses(courses, linked, 'en').map((entry) => entry.code), ['MS3103']);
  assert.equal(hasCatalogUrlFilters('?lang=id'), false);
  assert.equal(hasCatalogUrlFilters('?course='), true);
  assert.deepEqual(readCatalogUrlFilters('?program=131&semester=5&course=MS3103&content=mockExams', courses, saved), { ...selected, search: '' });
});

test('URL reset, empty values, repeated values and unavailable choices never restore a hidden saved filter', () => {
  for (const search of ['?course=all', '?course=', '?course=REMOVED', '?course=MS3103&course=MT2205', '?program=%E0%A4%A', '?semester=999', '?content=unknown']) {
    assert.deepEqual(readCatalogUrlFilters(search, courses, selected), initial, search);
  }
  assert.deepEqual(readCatalogUrlFilters('?program=131&semester=4&course=MT2205', courses, selected), { ...initial, program: '131' });
  assert.deepEqual(readCatalogUrlFilters('?course=MS3103', [shared], selected), initial);
  assert.deepEqual(catalogFilterParams(initial), { program: null, semester: null, course: 'all', content: null });
  const params = catalogFilterParams(selected);
  assert.deepEqual(params, { program: '131', semester: '5', course: 'MS3103', content: 'mockExams' });
  assert.equal('search' in params, false, 'Free-text form input stays out of shareable URL state.');
});
