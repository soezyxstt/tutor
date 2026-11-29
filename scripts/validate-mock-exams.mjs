import { build } from 'esbuild';
import { readdir, mkdtemp, mkdir, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { checkExamEvidence } from './validate-exam-evidence.mjs';
import { checkReferenceTables } from './validate-reference-tables.mjs';

export function checkMockExams(course) {
  const errors = [];
  const lessons = new Map((course.modules ?? []).flatMap((module) => module.items ?? []).map((item) => [item.id, item]));
  const examIds = new Set();
  const validId = (id) => typeof id === 'string' && /^[a-z0-9][a-z0-9_-]*$/i.test(id);
  const nonempty = (value) => typeof value === 'string' && !!value.trim();
  for (const exam of course.mockExams ?? []) {
    const fail = (message) => errors.push(`${exam.id ?? 'mock'}: ${message}`);
    if (!validId(exam.id) || examIds.has(exam.id)) fail('Mock exam ID must be valid and unique.');
    examIds.add(exam.id);
    if (![exam.title, exam.term, exam.description].every(nonempty)) fail('Title, term and description are required.');
    if (!Number.isFinite(exam.durationMinutes) || exam.durationMinutes <= 0) fail('Duration must be a positive number.');
    if (!Array.isArray(exam.instructions) || !exam.instructions.length || !exam.instructions.every(nonempty)) fail('Instructions are required.');
    if (!Array.isArray(exam.questions) || !exam.questions.length) { fail('At least one question is required.'); continue; }
    const ids = new Set();
    for (const question of exam.questions) {
      if (!validId(question.id) || ids.has(question.id)) fail(`Invalid or repeated question ID: ${question.id}.`);
      ids.add(question.id);
      if (!nonempty(question.prompt) || !Number.isFinite(question.points) || question.points <= 0) fail(`${question.id}: prompt and positive points are required.`);
      if ((question.kind === 'essay' || question.solutionId !== undefined) && (!validId(question.solutionId) || lessons.get(question.solutionId)?.kind !== 'problem')) fail(`${question.id}: solutionId must reference a worked problem in this course.`);
      if (question.kind === 'choice') {
        if (!Array.isArray(question.options) || question.options.length < 2) { fail(`${question.id}: at least two choices are required.`); continue; }
        const optionIds = question.options.map((option) => option.id);
        if (new Set(optionIds).size !== optionIds.length || !optionIds.every(validId) || !question.options.every((option) => nonempty(option.label))) fail(`${question.id}: choices must have distinct IDs and labels.`);
        if (!optionIds.includes(question.correctOptionId) || !nonempty(question.explanation)) fail(`${question.id}: a valid answer key and explanation are required.`);
        if (!question.options.every((option) => nonempty(option.feedback))) fail(`${question.id}: every option needs feedback explaining why it is correct or incorrect.`);
        if (question.solutionSimulation !== undefined) {
          const visual = question.solutionSimulation;
          if (!visual || !validId(visual.id) || !nonempty(visual.type) || !nonempty(visual.title) || !Array.isArray(visual.params)) fail(`${question.id}: solutionSimulation needs an ID, type, title and parameter list.`);
        }
      } else if (question.kind === 'essay') {
        if (!Array.isArray(question.rubric) || !question.rubric.length || Math.abs(question.rubric.reduce((sum, criterion) => sum + criterion.weight, 0) - 100) > 0.001
          || !question.rubric.every((criterion) => validId(criterion.id) && nonempty(criterion.label) && nonempty(criterion.fullCredit) && Number.isFinite(criterion.weight) && criterion.weight > 0)
          || new Set(question.rubric.map((criterion) => criterion.id)).size !== question.rubric.length) fail(`${question.id}: rubric criteria must have distinct IDs, full-credit guidance and positive weights totalling 100%.`);
      } else fail(`${question.id}: unsupported question kind.`);
    }
  }
  return errors;
}

export async function validateMockExamCourses(rootDir) {
  const failures = [];
  const cache = join(rootDir, 'node_modules', '.cache');
  await mkdir(cache, { recursive: true });
  const directory = await mkdtemp(join(cache, 'mock-validation-'));
  try {
    for (const app of await readdir(join(rootDir, 'apps'), { withFileTypes: true })) {
      const source = join(rootDir, 'apps', app.name, 'src', 'content', 'course.ts');
      if (!app.isDirectory() || !existsSync(source)) continue;
      const output = join(directory, `${app.name}.mjs`);
      await build({ entryPoints: [source], bundle: true, platform: 'node', format: 'esm', packages: 'external', outfile: output, logLevel: 'silent' });
      const exports = await import(pathToFileURL(output).href);
      const courses = [...new Set(Object.values(exports).filter((value) => value && typeof value === 'object' && value.slug === app.name && Array.isArray(value.modules)))];
      for (const course of courses) for (const issue of [...checkMockExams(course), ...checkReferenceTables(course), ...checkExamEvidence(course, join(rootDir, 'apps', app.name))]) failures.push({ file: `apps/${app.name}/src/content/course.ts`, message: issue });
    }
  } finally { await rm(directory, { recursive: true, force: true }); }
  return failures;
}
