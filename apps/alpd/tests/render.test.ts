import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MathMarkdown } from '../../../packages/core/src/content/math-markdown';
import { ProblemView } from '../../../packages/core/src/content/problem-view';
import { FadedPractice } from '../../../packages/core/src/content/faded-practice';
import { LanguageProvider } from '../../../packages/core/src/i18n/language-provider';
import { resolveCourseLocale } from '../../../packages/core/src/i18n/course-localization';
import { course } from '../src/content/course';
import MathLab from '../src/simulations/math-lab';

function renderLocalized(locale: 'id' | 'en', node: ReturnType<typeof createElement>) {
  const original = Object.getOwnPropertyDescriptor(globalThis, 'navigator');
  try {
    Object.defineProperty(globalThis, 'navigator', { configurable: true, value: { languages: [locale], language: locale } });
    return renderToStaticMarkup(createElement(LanguageProvider, null, node));
  } finally {
    if (original) Object.defineProperty(globalThis, 'navigator', original);
    else Reflect.deleteProperty(globalThis, 'navigator');
  }
}

function assertPlain(value: string | undefined, path: string) {
  if (value) assert.doesNotMatch(value, /\$|\\[a-zA-Z]+|\\[()[\]]/, `${path} is rendered as plain text`);
}

for (const locale of ['id', 'en'] as const) {
  const localized = resolveCourseLocale(course, locale).course;
  const lessons = localized.modules.flatMap(module => module.items);

  test(`all ALPD ${locale} equations render through the actual Markdown pipeline`, context => {
    const errors: string[] = [];
    let checked = 0;
    const visit = (value: unknown, path: string, key = '') => {
      if (typeof value === 'string' && (key === 'latex' || /\$|\\[([]/.test(value))) {
        checked++;
        const content = key === 'latex' ? `$$\n${value}\n$$` : value;
        const html = renderToStaticMarkup(createElement(MathMarkdown, { content }));
        if (/katex-error|data-math-error/.test(html)) errors.push(path);
        // A syntactically valid equation can still disappear into a code block.
        if (!html.includes('encoding="application/x-tex"')) errors.push(`${path}: math was not typeset`);
      } else if (Array.isArray(value)) value.forEach((entry, index) => visit(entry, `${path}[${index}]`));
      else if (value && typeof value === 'object') {
        Object.entries(value).forEach(([field, entry]) => visit(entry, `${path}.${field}`, field));
      }
    };
    lessons.forEach(item => visit(item, item.id));
    assert.ok(checked > 400, `The audit must include hidden solutions, feedback, and notes (${checked} checked)`);
    assert.deepEqual(errors, []);
    context.diagnostic(`${checked} math-bearing fields rendered without errors`);
  });

  test(`ALPD ${locale} headings and controls respect the plain-text renderer contract`, () => {
    for (const item of lessons) {
      assertPlain(item.title, `${item.id}.title`);
      if (item.simulation) {
        assertPlain(item.simulation.title, `${item.id}.simulation.title`);
        assertPlain(item.simulation.caption, `${item.id}.simulation.caption`);
        item.simulation.params.forEach(param => assertPlain(param.label, `${item.id}.param.${param.key}`));
      }
      if (item.kind === 'material') {
        assertPlain(item.keyFormula?.label, `${item.id}.keyFormula.label`);
        item.microUnits?.forEach(unit => assertPlain(unit.title, `${item.id}.${unit.id}.title`));
        item.derivations?.forEach(derivation => assertPlain(derivation.title, `${item.id}.${derivation.id}.title`));
        item.checkpoints?.forEach((value, index) => assertPlain(value, `${item.id}.checkpoints[${index}]`));
      } else if (item.kind === 'problem') {
        assertPlain(item.source, `${item.id}.source`);
        item.steps.forEach(step => assertPlain(step.title, `${item.id}.${step.id}.title`));
      } else {
        item.guidedTasks?.forEach(task => assertPlain(task.title, `${item.id}.${task.id}.title`));
        item.essayTasks?.forEach(task => {
          assertPlain(task.title, `${item.id}.${task.id}.title`);
          task.sections?.forEach((value, index) => assertPlain(value, `${item.id}.${task.id}.sections[${index}]`));
          task.rubric.forEach(criterion => assertPlain(criterion.label, `${item.id}.${task.id}.${criterion.id}.label`));
        });
      }
    }
  });

  test(`ALPD ${locale} diagrams render real equations at default and extreme parameter values`, () => {
    for (const item of lessons) {
      const spec = item.simulation;
      if (!spec) continue;
      for (const state of ['defaultValue', 'min', 'max'] as const) {
        const params = Object.fromEntries(spec.params.map(param => [param.key, param[state]]));
        const html = renderLocalized(locale, createElement(MathLab, { spec, params, playing: false, resetSignal: 0 }));
        assert.doesNotMatch(html, /katex-error|data-math-error|\b(?:NaN|Infinity)\b/, `${spec.id}: ${state}`);
        assert.match(html, /class="katex"/, `${spec.id}: symbols must be typeset`);
        if (spec.data?.model === 'ode') {
          assert.match(html, /<mover\b/, 'The derivative must have an overdot');
          assert.match(html, /<mi>λ<\/mi>/, 'Eigenvalue labels must use lambda, not literal letters');
          assert.match(html, /<mtable/, 'The system matrix must render as a matrix');
        }
        if (spec.data?.model === 'quadratic') assert.match(html, /<mi>θ<\/mi>/, 'The angle must use theta');
      }
    }
  });

  test(`ALPD ${locale} teaches a mathematical solution flow on every exam and practice page`, () => {
    assert.equal(localized.analysisFormat, 'mathematics');
    const expectedHeadings = locale === 'id'
      ? ['Soal', 'Pembahasan', 'Jawaban dan pemeriksaan']
      : ['Problem', 'Solution', 'Answer and checks'];
    for (const item of lessons) {
      if (item.kind === 'problem') {
        const html = renderLocalized(locale, createElement(ProblemView, {
          courseSlug: course.slug, courseAnalysisFormat: localized.analysisFormat, problem: item,
        }));
        assert.deepEqual([...html.matchAll(/<h2\b[^>]*>(.*?)<\/h2>/g)].map(match => match[1]), expectedHeadings, item.id);
        assert.deepEqual([...html.matchAll(/data-reading-section="([^"]+)"/g)].map(match => match[1]), ['question', 'analysis', 'result'], item.id);
        if (item.assumptions?.length) assert.ok(html.includes(`data-ai-anchor="${course.slug}:${item.id}:setup"`), `${item.id}: highlighted solution notes keep their own discussion anchor`);
        assert.match(html, /data-question-copy="verbatim"/, item.id);
        assert.doesNotMatch(html, /Redaksi lengkap belum diverifikasi|The full wording has not been verified/, item.id);
        if (item.id === 'alpd-ms2102-uas23-q2') {
          assert.match(html, /src="\/exam-figures\/ms2102-2023-uas-2a\.svg"/);
          assert.match(html, /Find Laplace transform for given/);
        }
        assert.doesNotMatch(html, /katex-error|data-math-error/, item.id);
        assert.match(html, /application\/x-tex/, `${item.id}: the solution equations stay visible`);
      } else if (item.kind === 'practice') {
        const html = renderLocalized(locale, createElement(FadedPractice, {
          courseSlug: course.slug, courseAnalysisFormat: localized.analysisFormat, practice: item,
        }));
        assert.ok(html.includes(locale === 'id' ? 'metode dan langkah hitung atau bukti' : 'method and calculation or proof steps'));
        assert.doesNotMatch(html, /model choice|pilihan model/);
      }
    }
  });
}
