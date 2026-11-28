import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { courseUrl, generateCatalog, summarizeCourse } from '../scripts/generate-catalog.mjs';
import { resolveCourseLocale } from '../packages/core/src/i18n/course-localization.ts';
import { checkCourseCurriculum, checkProgramNames, validateCourseCurricula } from '../scripts/validate-course-curriculum.mjs';

const curriculum = {
  institution: 'ITB', year: 2024,
  placements: [{ programCode: '131', programName: { id: 'Teknik Mesin', en: 'Mechanical Engineering' }, semester: 5, sourceUrl: 'https://six.itb.ac.id/pub/kur2024/131' }],
};

test('published curriculum metadata is required; drafts and examples may omit it', () => {
  const course = { slug: 'perpan', code: 'MS3103', catalog: { status: 'published' } };
  assert.match(checkCourseCurriculum(course)[0], /require curriculum metadata/);
  assert.match(checkCourseCurriculum({ ...course, catalog: { status: 'published', listed: false } })[0], /require curriculum metadata/, 'Hiding a published course does not bypass the deployment requirement.');
  for (const sample of [{ ...course, catalog: { status: 'draft' } }, { ...course, slug: 'demo' }, { ...course, slug: 'starter' }]) {
    assert.deepEqual(checkCourseCurriculum(sample), []);
    assert.ok(checkCourseCurriculum({ ...sample, curriculum: null }).length, 'Supplied metadata is validated even on drafts and examples.');
  }
  assert.deepEqual(checkCourseCurriculum({ ...course, curriculum }), []);
});

test('curriculum rejects invalid semesters, program labels, duplicates, and incorrect source pages', () => {
  const check = (value) => checkCourseCurriculum({ slug: 'perpan', code: 'MS3103', curriculum: value });
  const withPlacement = (changes) => ({ ...curriculum, placements: [{ ...curriculum.placements[0], ...changes }] });
  for (const semester of [0, 9, -1, 5.5, '5', NaN, undefined]) assert.ok(check(withPlacement({ semester })).some((issue) => issue.includes('.semester')), String(semester));
  for (const programCode of [131, '13', '1310', ' 131']) assert.ok(check(withPlacement({ programCode })).length, String(programCode));
  for (const programName of [null, { id: 'Teknik Mesin' }, { id: '', en: 'Mechanical Engineering' }, { id: 'Teknik Mesin', en: ' Mechanical Engineering' }]) assert.ok(check(withPlacement({ programName })).length);
  for (const sourceUrl of ['http://six.itb.ac.id/pub/kur2024/131', 'https://other.example/pub/kur2024/131', 'https://six.itb.ac.id.evil.example/pub/kur2024/131', 'https://user:pass@six.itb.ac.id/pub/kur2024/131', 'https://six.itb.ac.id/pub/kur2024/136', 'https://six.itb.ac.id/pub/kur2019/131', 'https://six.itb.ac.id/pub/kur2024/131?semester=5', 'https://six.itb.ac.id/pub/kur2024/131#course', '', null]) assert.ok(check(withPlacement({ sourceUrl })).some((issue) => issue.includes('.sourceUrl')), String(sourceUrl));
  for (const value of [null, [], { ...curriculum, year: 2019 }, { ...curriculum, institution: 'Other' }, { ...curriculum, placements: [] }, { ...curriculum, placements: [null] }]) assert.ok(check(value).length);
  assert.ok(check({ ...curriculum, placements: [...curriculum.placements, ...curriculum.placements] }).some((issue) => issue.includes('repeats')));
  assert.deepEqual(check({ ...curriculum, placements: [...curriculum.placements, { ...curriculum.placements[0], programCode: '136', programName: { id: 'Teknik Dirgantara', en: 'Aerospace Engineering' }, semester: 3, sourceUrl: 'https://six.itb.ac.id/pub/kur2024/136' }] }), [], 'Shared courses keep each program paired with its own semester.');
});

test('stable program codes cannot acquire conflicting labels across courses', () => {
  const first = { slug: 'perpan', curriculum };
  const second = { slug: 'ipe', curriculum: structuredClone(curriculum) };
  assert.deepEqual(checkProgramNames([first, second]), []);
  second.curriculum.placements[0].programName.en = 'Wrong name';
  assert.match(checkProgramNames([first, second])[0].message, /same id\/en names/);
});

test('course URLs only allow HTTPS hostnames without credentials or executable paths', () => {
  assert.equal(courseUrl('perpan.tutor.adihnursyam.com'), 'https://perpan.tutor.adihnursyam.com');
  assert.equal(courseUrl('https://perpan.tutor.adihnursyam.com/'), 'https://perpan.tutor.adihnursyam.com');
  for (const value of ['http://example.com', 'https://user:password@example.com', 'javascript:alert(1)', 'https://example.com/a', 'https://example.com/?x=1', 'https://example.com:123']) {
    assert.throws(() => courseUrl(value), undefined, value);
  }
});

test('catalogue completeness includes mock packs and counts them separately', () => {
  const exam = { id: 'mock', title: 'Mock', term: 'UP-4', description: 'Description', instructions: ['Instruction'], durationMinutes: 60, questions: [{ id: 'q', kind: 'choice', points: 1, prompt: 'Question', options: [{ id: 'a', label: 'A' }, { id: 'b', label: 'B' }], correctOptionId: 'a', explanation: 'Reason' }] };
  const course = { slug: 'thermal', code: 'MS3103', title: 'Course', subtitle: 'Study', domain: 'thermal.example.com', modules: [{ id: 'm', title: 'Module', items: [{ id: 'lesson', kind: 'material', slug: 'lesson', title: 'Lesson', body: 'Content' }] }], mockExams: [exam], translations: { en: { modules: { m: { title: 'Module', items: { lesson: { title: 'Lesson', body: 'Content' } } } }, mockExams: { mock: { title: 'Mock' } } } } };
  course.curriculum = curriculum;
  const incomplete = summarizeCourse(course, resolveCourseLocale);
  assert.equal(incomplete.counts.mockExams, 1);
  assert.equal(incomplete.locales.en.status, 'partial');
  assert.equal(incomplete.locales.en.translatedItems, 1);
  assert.equal(incomplete.locales.en.translatedMockExams, 0);
  course.translations.en.mockExams.mock = exam;
  const complete = summarizeCourse(course, resolveCourseLocale);
  assert.equal(complete.locales.en.status, 'complete');
  assert.equal(complete.locales.en.translatedMockExams, 1);
});

test('catalog discovers real courses, excludes demo even when published, and reports partial translation honestly', async () => {
  const rootDir = await mkdtemp(join(tmpdir(), 'tutor-catalog-test-'));
  const outputPath = join(rootDir, 'catalog.json');
  const writeCourse = async (slug, extra = '') => {
    const directory = join(rootDir, 'apps', slug, 'src', 'content');
    await mkdir(directory, { recursive: true });
    await writeFile(join(directory, 'lessons.ts'), `export const lessons = [
      { id: 'intro', kind: 'material', slug: 'intro', title: 'Dasar', body: 'Isi dasar.' },
      { id: 'exam', kind: 'problem', slug: 'exam', title: 'Soal', statement: 'Hitung.', difficulty: 'dasar', exam: {term:'UTS',year:2025}, steps: [], finalAnswer: '2' }
    ];`);
    await writeFile(join(directory, 'course.ts'), `import {lessons} from './lessons';
      export const course = {
        slug: '${slug}', code: 'MS3103', title: 'Pindah Panas', subtitle: 'Materi dan soal',
        domain: '${slug}.tutor.adihnursyam.com',
        curriculum: ${JSON.stringify(curriculum)},
        modules: [{id:'m1',title:'Konduksi',items:lessons}],
        translations: {en:{title:'Heat Transfer',subtitle:'Materials and solutions',modules:{m1:{title:'Conduction',items:{intro:{title:'Basics',body:'Core content.'}}}}}},
        ${extra}
      };`);
  };
  try {
    await writeCourse('starter');
    await writeCourse('demo', "catalog:{listed:true,status:'published'}");
    await writeCourse('hidden', 'catalog:{listed:false}');
    await writeCourse('draft', "catalog:{status:'draft'}");
    const empty = await generateCatalog({ rootDir, outputPath });
    assert.deepEqual(empty.courses, [], 'demo, templates, drafts, and hidden courses do not fill an empty public catalog');
    await writeCourse('perpan');
    const first = await generateCatalog({ rootDir, outputPath });
    assert.equal(first.courses.length, 1);
    assert.equal(first.schemaVersion, 2);
    assert.deepEqual(first.courses[0].curriculum, curriculum);
    assert.equal(first.courses[0].slug, 'perpan');
    assert.deepEqual(first.courses[0].counts, { modules: 1, materials: 1, practices: 0, problems: 1 });
    assert.deepEqual(first.courses[0].exams, [{ term: 'UTS', year: 2025, problems: 1 }]);
    assert.equal(first.courses[0].locales.id.status, 'source');
    assert.equal(first.courses[0].locales.en.title, 'Heat Transfer');
    assert.equal(first.courses[0].locales.en.status, 'partial');
    assert.equal(first.courses[0].locales.en.translatedItems, 1);
    assert.equal(first.courses[0].locales.en.totalItems, 2);

    await writeCourse('fluida');
    const next = await generateCatalog({ rootDir, outputPath });
    assert.deepEqual(next.courses.map((course) => course.slug), ['fluida', 'perpan']);
    assert.deepEqual(JSON.parse(await readFile(outputPath, 'utf8')), next);
    const serialized = await readFile(outputPath, 'utf8');
    await generateCatalog({ rootDir, outputPath });
    assert.equal(await readFile(outputPath, 'utf8'), serialized, 'unchanged metadata has stable build output');
  } finally {
    await rm(rootDir, { recursive: true, force: true });
  }
});

test('catalog fails build for duplicate destinations instead of publishing ambiguous links', async () => {
  const rootDir = await mkdtemp(join(tmpdir(), 'tutor-catalog-duplicate-'));
  try {
    for (const slug of ['first', 'second']) {
      const directory = join(rootDir, 'apps', slug, 'src/content');
      await mkdir(directory, { recursive: true });
      await writeFile(join(directory, 'course.ts'), `export default {
        slug: '${slug}', code:'FI1101', title:'Course',subtitle:'Lessons',domain:'same.tutor.adihnursyam.com',
        curriculum: ${JSON.stringify(curriculum)},
        modules:[{id:'m1',title:'Module',items:[{id:'a',slug:'a',kind:'material',title:'Lesson',body:'Text'}]}]
      };`);
    }
    await assert.rejects(generateCatalog({ rootDir, outputPath: join(rootDir, 'catalog.json') }), /More than one course/);
  } finally {
    await rm(rootDir, { recursive: true, force: true });
  }
});

test('both catalog generation and deployment validation read actual exports and reject missing classification', async () => {
  const rootDir = await mkdtemp(join(tmpdir(), 'tutor-curriculum-gate-'));
  const directory = join(rootDir, 'apps', 'unclassified', 'src/content');
  const course = { slug: 'unclassified', code: 'MS3103', title: 'Course', subtitle: 'Lessons', domain: 'unclassified.tutor.adihnursyam.com', catalog: { status: 'published' }, modules: [{ id: 'm', title: 'Module', items: [{ id: 'lesson', kind: 'material', slug: 'lesson', title: 'Lesson', body: 'Text' }] }] };
  try {
    await mkdir(directory, { recursive: true });
    const write = () => writeFile(join(directory, 'course.ts'), `export default ${JSON.stringify(course)};`);
    await write();
    await assert.rejects(generateCatalog({ rootDir, outputPath: join(rootDir, 'catalog.json') }), /require curriculum metadata/);
    assert.ok((await validateCourseCurricula(rootDir)).some((issue) => issue.message.includes('require curriculum metadata')));
    course.curriculum = curriculum;
    await write();
    assert.deepEqual(await validateCourseCurricula(rootDir), []);
    assert.deepEqual((await generateCatalog({ rootDir, outputPath: join(rootDir, 'catalog.json') })).courses[0].curriculum, curriculum);
    course.curriculum = { ...curriculum, placements: [{ ...curriculum.placements[0], semester: 0 }] };
    await write();
    await assert.rejects(generateCatalog({ rootDir, outputPath: join(rootDir, 'catalog.json') }), /\.semester/);
    assert.ok((await validateCourseCurricula(rootDir)).some((issue) => issue.message.includes('.semester')));
    course.catalog.status = 'draft';
    delete course.curriculum;
    await write();
    assert.deepEqual(await validateCourseCurricula(rootDir), []);
    assert.deepEqual((await generateCatalog({ rootDir, outputPath: join(rootDir, 'catalog.json') })).courses, []);
  } finally { await rm(rootDir, { recursive: true, force: true }); }
});
