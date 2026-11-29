import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import katex from 'katex';
import type { CourseConfig, MockChoiceQuestion, MockExam } from '@tutor/core';
import { MathMarkdown } from '../../../packages/core/src/content/math-markdown';
import { resolveCourseLocale } from '../../../packages/core/src/i18n/course-localization';
import { mockExamSignature } from '../../../packages/core/src/mock/mock-attempt';
import { up3MockExams } from '../src/content/mock-up3';
import { up3MockTranslations } from '../src/content/mock-up3.en';
import { up4ChoiceExam, up4ChoiceSolutions, up4ChoiceSolutionTranslations, up4ChoiceTranslation } from '../src/content/mock-up4-choice';
import { up1ChoiceSeeds } from '../src/content/mock-up1-choice';
import { up2ChoiceSeeds } from '../src/content/mock-up2-choice';
import { buildEarlyEssays } from '../src/content/mock-up12-essays';

const originals = [up3MockExams.find((exam) => exam.id === 'up3-mc')!, up4ChoiceExam];
const reviewCourse: CourseConfig = {
  slug: 'heat-transfer', code: 'MS3103', title: '', subtitle: '', domain: '',
  modules: [{ id: 'review-solutions', title: '', items: up4ChoiceSolutions }],
  mockExams: originals,
  translations: { en: {
    mockExams: { 'up3-mc': up3MockTranslations['up3-mc'], 'up4-mc': up4ChoiceTranslation },
    modules: { 'review-solutions': { items: up4ChoiceSolutionTranslations } },
  } },
};
const englishCourse = resolveCourseLocale(reviewCourse, 'en');
const english = originals.map((exam) => englishCourse.course.mockExams!.find((translated) => translated.id === exam.id)!);
const choices = (exam: MockExam) => exam.questions.filter((question): question is MockChoiceQuestion => question.kind === 'choice');
const normalize = (text: string) => text.trim().replace(/\s+/g, ' ');
const decodeHtml = (text: string) => text.replace(/&(?:amp|lt|gt|quot|#x27|#39);/g, (entity) => ({
  '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#x27;': "'", '&#39;': "'",
})[entity]!);

function checkMarkdown(content: string, context: string) {
  const html = renderToStaticMarkup(createElement(MathMarkdown, { content }));
  const expected = [...content.matchAll(/\$\$([\s\S]*?)\$\$|(?<!\\)\$([^$\n]*?)(?<!\\)\$/g)]
    .map((match) => normalize(match[1] ?? match[2]));
  const rendered = [...html.matchAll(/<annotation encoding="application\/x-tex">([\s\S]*?)<\/annotation>/g)]
    .map((match) => normalize(decodeHtml(match[1])));
  assert.doesNotMatch(html, /class="katex-error"/, `${context}: math must not swallow prose`);
  assert.deepEqual(rendered, expected, `${context}: all authored equations must reach the real Markdown renderer`);
  const visibleText = html.replace(/<annotation\b[^>]*>[\s\S]*?<\/annotation>/g, '').replace(/<[^>]*>/g, '');
  assert.doesNotMatch(visibleText, /\$\$|\\(?:frac|mathrm|Delta|overline|varepsilon|partial)\b/, `${context}: no raw math outside KaTeX`);
}

test('editorial review preserves the original 80 prompts, choices, keys and saved-attempt identity', () => {
  // Captured from main 77bc21e before this editorial revision, including every option label.
  const invariantData = originals.map((exam) => ({
    id: exam.id, revision: exam.revision, durationMinutes: exam.durationMinutes,
    questions: choices(exam).map((question) => ({
      id: question.id, kind: question.kind, points: question.points, prompt: question.prompt,
      correctOptionId: question.correctOptionId, solutionId: question.solutionId,
      options: question.options.map(({ id, label }) => ({ id, label })),
    })),
  }));
  assert.equal(createHash('sha256').update(JSON.stringify(invariantData)).digest('hex'),
    '9f655d88187c6cdf8d7611512c111c17eb99317aace960464dc3dc4e1499eacc');
  originals.forEach((exam, index) => assert.equal(mockExamSignature(exam), mockExamSignature(english[index])));
});

test('all 80 choices explain every option in both languages and keep review visuals translated', () => {
  for (const [locale, exams] of [['id', originals], ['en', english]] as const) {
    assert.equal(exams.flatMap(choices).length, 80);
    for (const exam of exams) {
      assert.ok(!englishCourse.missingMockExamIds.includes(exam.id), `${exam.id}: incomplete English review`);
      for (const question of choices(exam)) {
        assert.equal(question.options.length, 4, question.id);
        assert.equal(new Set(question.options.map((option) => option.feedback)).size, 4, `${question.id}: repeated feedback`);
        for (const option of question.options) {
          assert.ok(option.feedback?.trim(), `${locale}/${question.id}/${option.id}: feedback is required`);
          assert.notEqual(option.feedback, option.label, `${question.id}: explain the choice, not just repeat it`);
          if (option.id !== question.correctOptionId) assert.ok(option.misconceptionTag, `${question.id}/${option.id}`);
        }
        if (question.solutionSimulation) {
          assert.equal(question.solutionSimulation.playback, false);
          assert.ok(question.solutionSimulation.caption?.trim());
        }
      }
    }
  }
  for (let index = 0; index < originals.length; index++) {
    const sourceChoices = choices(originals[index]);
    const translatedChoices = choices(english[index]);
    for (let question = 0; question < sourceChoices.length; question++) {
      assert.deepEqual(translatedChoices[question].solutionSimulation?.data, sourceChoices[question].solutionSimulation?.data);
      assert.equal(translatedChoices[question].solutionSimulation?.id, sourceChoices[question].solutionSimulation?.id);
    }
  }
  assert.equal(originals.flatMap(choices).filter((question) => question.solutionSimulation).length, 49);
});

test('every review equation and option explanation survives actual Markdown SSR in both languages', () => {
  for (const [locale, exams] of [['id', originals], ['en', english]] as const) {
    for (const question of exams.flatMap(choices)) {
      checkMarkdown(question.explanation, `${locale}/${question.id}/analysis`);
      for (const option of question.options) checkMarkdown(option.feedback!, `${locale}/${question.id}/${option.id}`);
    }
  }
});

test('linked UAS solutions retain worked steps and explain each option in the full thermal analysis', () => {
  const translatedItems = englishCourse.course.modules.flatMap((module) => module.items);
  for (const source of up4ChoiceSolutions) {
    const translated = translatedItems.find((item) => item.id === source.id)!;
    assert.equal(translated.kind, 'problem');
    if (translated.kind !== 'problem') continue;
    for (const [locale, solution] of [['id', source], ['en', translated]] as const) {
      const reasons = solution.steps.find((step) => step.id === `${source.id}-options`)!;
      assert.ok(reasons, `${locale}/${source.id}: missing option analysis`);
      for (const letter of ['A', 'B', 'C', 'D']) assert.ok(reasons.content.includes(`**${letter}.**`));
      assert.ok(reasons.formulaSources?.length, `${source.id}: retain lecture provenance`);
      for (const step of solution.steps) checkMarkdown(step.content, `${locale}/${source.id}/${step.id}`);
    }
  }
});

const authoredMath = /\$\$([\s\S]*?)\$\$|(?<!\\)\$([^$\n]*?)(?<!\\)\$/g;
// KaTeX accepts these lost commands as sequences of variables. An underscore is
// deliberately a valid prefix here: T_infty was one of the authoring regressions.
const lostCommand = /(?<![\\A-Za-z])(?:alpha|beta|gamma|delta|epsilon|varepsilon|zeta|eta|theta|Theta|lambda|Lambda|mu|nu|xi|rho|sigma|Sigma|tau|phi|Phi|psi|omega|Omega|infty|mathrm|mathcal|mathbf|Delta|dot|bar|overline|ln|log|exp|sin|cos|tan|tanh|nabla|partial|frac|dfrac|sqrt|operatorname|circ|qquad|quad|leq|geq|neq|approx|propto|ll|gg|left|right)(?![A-Za-z])|(?<!\\)circmathrm/;

function checkNewTeachingMarkdown(content: string, context: string) {
  assert.doesNotMatch(content, /[\u0000-\u0008\u000b-\u001f\u007f]/u, `${context}: no JavaScript escape control characters`);
  const equations = [...content.matchAll(authoredMath)].map((match) => normalize(match[1] ?? match[2]));
  const prose = content.replace(authoredMath, ' ');
  assert.doesNotMatch(prose, /\\[A-Za-z]/, `${context}: LaTeX commands must not be inserted into prose`);
  assert.doesNotMatch(prose, /(?<!\\)\$/, `${context}: close every authored math span`);
  for (const equation of equations) {
    // Roman/text arguments may legitimately contain words such as "left".
    const symbols = equation
      .replace(/\\(?:text|textrm|mathrm|operatorname)\{[^{}]*\}/g, '')
      .replace(/\{\\rm\s+[^{}]*\}/g, '');
    assert.doesNotMatch(symbols, lostCommand, `${context}: restore the missing source backslash`);
    assert.doesNotThrow(() => katex.renderToString(equation, { throwOnError: true, strict: 'error' }), `${context}: invalid authored equation`);
  }
  const html = renderToStaticMarkup(createElement(MathMarkdown, { content }));
  assert.doesNotMatch(html, /class="katex-error"/, `${context}: real Markdown math must render`);
  const rendered = [...html.matchAll(/<annotation encoding="application\/x-tex">([\s\S]*?)<\/annotation>/g)]
    .map((match) => normalize(decodeHtml(match[1])));
  // The shared formatter also renders plain Celsius text as math. Every authored
  // equation must still appear unchanged and in order among those additions.
  let cursor = 0;
  for (const equation of equations) {
    const next = rendered.indexOf(equation, cursor);
    assert.ok(next >= 0, `${context}: authored equation missing from real Markdown output: ${equation}`);
    cursor = next + 1;
  }
}

function checkNewTeachingText(value: unknown, context: string): void {
  if (typeof value === 'string') {
    checkNewTeachingMarkdown(value, context);
  } else if (Array.isArray(value)) {
    value.forEach((entry, index) => checkNewTeachingText(entry, `${context}[${index}]`));
  } else if (value && typeof value === 'object') {
    for (const [key, entry] of Object.entries(value)) {
      // Physics data and immutable source material are not teaching prose.
      if (['id', 'slug', 'kind', 'type', 'url', 'data', 'diagram', 'diagramType', 'pattern', 'demand', 'sourceDetails'].includes(key)) continue;
      checkNewTeachingText(entry, `${context}.${key}`);
    }
  }
}

test('new teaching math rejects lost commands and commands inserted into prose even when KaTeX would parse them', () => {
  for (const content of [String.raw`$T_infty$`, String.raw`$q=sigma AT^4$`, String.raw`$85^circmathrm C$`, String.raw`t\etan\gga`]) {
    assert.throws(() => checkNewTeachingMarkdown(content, 'regression fixture'));
  }
  assert.doesNotThrow(() => checkNewTeachingMarkdown(String.raw`Suhu tetangga ialah $T_{\mathrm{tetangga}}$; suhu fluida ialah $T_\infty$.`, 'valid fixture'));
});

test('all new UP1 and UP2 choice prose and equations preserve their source symbols through actual Markdown', () => {
  assert.equal(up1ChoiceSeeds.length, 40);
  assert.equal(up2ChoiceSeeds.length, 40);
  for (const [term, seeds] of [[1, up1ChoiceSeeds], [2, up2ChoiceSeeds]] as const) {
    for (const seed of seeds) checkNewTeachingText(seed, `UP${term}-${seed.number}`);
  }
});

test('all four new essays preserve both languages of every prompt, model, step, rubric and answer through actual Markdown', () => {
  for (const english of [false, true]) {
    const content = buildEarlyEssays(english);
    assert.equal(content.solutions.length, 4);
    checkNewTeachingText(content, english ? 'en' : 'id');
  }
});
