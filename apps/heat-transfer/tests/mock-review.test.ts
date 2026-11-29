import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import type { CourseConfig, MockChoiceQuestion, MockExam } from '@tutor/core';
import { MathMarkdown } from '../../../packages/core/src/content/math-markdown';
import { resolveCourseLocale } from '../../../packages/core/src/i18n/course-localization';
import { mockExamSignature } from '../../../packages/core/src/mock/mock-attempt';
import { up3MockExams } from '../src/content/mock-up3';
import { up3MockTranslations } from '../src/content/mock-up3.en';
import { up4ChoiceExam, up4ChoiceSolutions, up4ChoiceSolutionTranslations, up4ChoiceTranslation } from '../src/content/mock-up4-choice';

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
