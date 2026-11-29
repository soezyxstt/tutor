import { build } from 'esbuild';
import { readdir, mkdtemp, mkdir, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const examples = new Set(['demo', 'starter']);
const record = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
const text = (value) => typeof value === 'string' && value.length > 0 && value === value.trim();

/** Check recorded source metadata offline; authors still verify the actual SIX table. */
export function checkCourseCurriculum(course) {
  const failures = [];
  const curriculum = course.curriculum;
  const required = !examples.has(course.slug) && course.catalog?.status !== 'draft';
  if (curriculum === undefined) {
    if (required) failures.push('Published courses require curriculum metadata. Verify the course code, program, and semester at https://six.itb.ac.id/pub/kur2024 before publishing.');
    return failures;
  }
  if (!record(curriculum)) return ['curriculum must be an object.'];
  if (curriculum.institution !== 'ITB' || curriculum.year !== 2024) {
    failures.push('curriculum must use institution ITB and year 2024. Add support explicitly before using another curriculum.');
  }
  if (!text(course.code)) failures.push('A canonical course code is required for curriculum classification.');
  if (!Array.isArray(curriculum.placements) || curriculum.placements.length === 0) {
    failures.push('curriculum.placements must contain at least one verified program and semester.');
    return failures;
  }
  const seen = new Set();
  for (const [index, placement] of curriculum.placements.entries()) {
    const label = `curriculum.placements[${index}]`;
    if (!record(placement)) { failures.push(`${label} must be an object.`); continue; }
    if (typeof placement.programCode !== 'string' || !/^\d{3}$/.test(placement.programCode)) {
      failures.push(`${label}.programCode must be the three-digit SIX program code.`);
    }
    if (!record(placement.programName) || !['id', 'en'].every((locale) => text(placement.programName[locale]))) {
      failures.push(`${label}.programName must provide nonempty id and en names without surrounding whitespace.`);
    }
    // The supported undergraduate curriculum has semesters 1–8; never infer them from a course code.
    if (!Number.isInteger(placement.semester) || placement.semester < 1 || placement.semester > 8) {
      failures.push(`${label}.semester must be an integer from 1 to 8, copied from the curriculum table.`);
    }
    const identity = `${placement.programCode}:${placement.semester}`;
    if (seen.has(identity)) failures.push(`${label} repeats program ${placement.programCode}, semester ${placement.semester}.`);
    seen.add(identity);
    try {
      if (!text(placement.sourceUrl)) throw new Error('missing source');
      const source = new URL(placement.sourceUrl);
      if (source.origin !== 'https://six.itb.ac.id' || source.username || source.password || source.search || source.hash
        || source.pathname.replace(/\/$/, '') !== `/pub/kur${curriculum.year}/${placement.programCode}`) {
        throw new Error('wrong source');
      }
    } catch {
      failures.push(`${label}.sourceUrl must be the HTTPS SIX curriculum page for this year and program, without credentials, query, or fragment.`);
    }
  }
  return failures;
}

export function assertCourseCurriculum(course) {
  const failures = checkCourseCurriculum(course);
  if (failures.length) throw new Error(`${course.slug}: ${failures.join(' ')}`);
}

/** A stable program code must keep the same label across all course apps. */
export function checkProgramNames(courses) {
  const failures = [];
  const programs = new Map();
  for (const course of courses) {
    for (const placement of course.curriculum?.placements ?? []) {
      const key = `${course.curriculum.institution}:${placement.programCode}`;
      const existing = programs.get(key);
      if (existing && ['id', 'en'].some((locale) => existing.name[locale] !== placement.programName[locale])) {
        failures.push({ slug: course.slug, message: `Program ${placement.programCode} must use the same id/en names as ${existing.slug}.` });
      } else if (!existing) programs.set(key, { name: placement.programName, slug: course.slug });
    }
  }
  return failures;
}

export async function validateCourseCurricula(rootDir) {
  const failures = [];
  const validCourses = [];
  const cache = join(rootDir, 'node_modules', '.cache');
  await mkdir(cache, { recursive: true });
  const directory = await mkdtemp(join(cache, 'curriculum-validation-'));
  try {
    for (const app of await readdir(join(rootDir, 'apps'), { withFileTypes: true })) {
      const source = join(rootDir, 'apps', app.name, 'src', 'content', 'course.ts');
      if (!app.isDirectory() || !existsSync(source)) continue;
      const file = `apps/${app.name}/src/content/course.ts`;
      const output = join(directory, `${app.name}.mjs`);
      await build({ entryPoints: [source], bundle: true, platform: 'node', format: 'esm', packages: 'external', outfile: output, logLevel: 'silent' });
      const exports = await import(pathToFileURL(output).href);
      const courses = [...new Set(Object.values(exports).filter((value) => record(value) && value.slug === app.name && Array.isArray(value.modules)))];
      if (courses.length !== 1) {
        failures.push({ file, message: `Export exactly one course with slug '${app.name}'.` });
        continue;
      }
      const issues = checkCourseCurriculum(courses[0]);
      for (const message of issues) failures.push({ file, message });
      if (!issues.length) validCourses.push(courses[0]);
    }
    for (const { slug, message } of checkProgramNames(validCourses)) {
      failures.push({ file: `apps/${slug}/src/content/course.ts`, message });
    }
  } finally { await rm(directory, { recursive: true, force: true }); }
  return failures;
}
