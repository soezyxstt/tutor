import test from 'node:test';
import assert from 'node:assert/strict';
import katex from 'katex';
import type { PracticeQuestion, SimulationSpec } from '@tutor/core';
import { course } from '../src/content/course';
import { getScene } from '../src/simulations/scenes';

const items = course.modules.flatMap(module => module.items);
const problems = items.filter(item => item.kind === 'problem');
const materials = items.filter(item => item.kind === 'material' && item.id !== 'gmd-study-guide');
const practices = items.filter(item => item.kind === 'practice');

function checkQuestion(question: PracticeQuestion) {
  assert.ok(question.options.length >= 3, question.id);
  assert.equal(new Set(question.options.map(option => option.id)).size, question.options.length);
  assert.equal(question.options.filter(option => option.id === question.correctOptionId).length, 1, question.id);
  for (const option of question.options) {
    assert.ok(option.feedback, `${question.id}: missing targeted feedback`);
    if (option.id !== question.correctOptionId) assert.ok(option.misconceptionTag, question.id);
  }
  assert.ok(question.explanation, question.id);
}

test('assembled course includes all 25 source questions and all eight exam sets', () => {
  assert.equal(course.modules.length, 10);
  assert.equal(materials.length, 10);
  assert.equal(practices.length, 10);
  assert.equal(problems.length, 25);
  assert.equal(new Set(items.map(item => item.id)).size, items.length);
  assert.equal(new Set(items.map(item => item.slug)).size, items.length);
  const expected = [
    [2023, 'UTS 1', 3], [2023, 'UTS 2', 3],
    [2024, 'UTS 1', 3], [2024, 'UTS 2', 3], [2024, 'UAS', 3],
    [2025, 'UTS 1', 3], [2025, 'UTS 2', 4], [2025, 'UAS', 3],
  ] as const;
  for (const [year, term, count] of expected) {
    assert.deepEqual(
      problems.filter(problem => problem.exam?.year === year && problem.exam.term === term)
        .map(problem => problem.exam!.number).sort(),
      Array.from({ length: count }, (_, index) => index + 1), `${term} ${year}`,
    );
  }
  assert.ok(!problems.some(problem => problem.exam?.year === 2023 && problem.exam.term === 'UAS'));
  for (const problem of problems) {
    assert.ok(problem.sourceDetails?.original && problem.sourceDetails.pages.length, problem.id);
    assert.ok(problem.sourceDetails.url.startsWith('https://drive.google.com/'), problem.id);
    assert.ok(problem.assumptions?.length && problem.given?.length && problem.asked, problem.id);
    assert.ok(problem.steps.length >= 4 && problem.steps.every(step => step.rationale?.whyThisMethod), problem.id);
    assert.equal(new Set(problem.steps.map(step => step.id)).size, problem.steps.length, problem.id);
    assert.ok(problem.finalAnswer && problem.takeaway, problem.id);
  }
});

test('each topic provides bounded theory, decision checks, and all three practice stages', () => {
  let units = 0;
  for (const material of materials) {
    assert.ok(material.examHook?.prompt && material.examHook.targetOutcome, material.id);
    assert.ok(material.microUnits?.length && material.keyFormula && material.simulation, material.id);
    for (const unit of material.microUnits!) {
      const words = [unit.intuition, unit.formal, unit.validityBounds].join(' ').trim().split(/\s+/).length;
      assert.ok(words <= 180, `${unit.id}: ${words} words`);
      assert.ok(unit.decisionCheck, unit.id);
      checkQuestion(unit.decisionCheck!);
      units++;
    }
  }
  assert.equal(units, 38);
  for (const practice of practices) {
    assert.equal(practice.questions.length, 3, practice.id);
    practice.questions.forEach(checkQuestion);
    assert.equal(practice.guidedTasks?.length, 1, practice.id);
    practice.guidedTasks!.forEach(task => checkQuestion(task.question));
    assert.equal(practice.essayTasks?.length, 1, practice.id);
    for (const task of practice.essayTasks!) {
      assert.equal(task.hints.length, 3, task.id);
      assert.equal(task.rubric.reduce((total, row) => total + row.weight, 0), 100, task.id);
      assert.ok(task.verifiedOutline && task.sections?.length, task.id);
    }
  }
});

test('course formulas parse and every linked simulation resolves with valid controls', () => {
  let formulaCount = 0;
  let visualCount = 0;
  const walk = (value: unknown, key = '') => {
    if (typeof value === 'string') {
      const formulas = key === 'latex' ? [value] : [...value.matchAll(/\$\$([\s\S]*?)\$\$|(?<!\$)\$([^$\n]+)\$(?!\$)/g)].map(match => match[1] ?? match[2]);
      for (const formula of formulas) {
        assert.doesNotThrow(() => katex.renderToString(formula, { throwOnError: true, strict: 'ignore' }), formula);
        formulaCount++;
      }
    } else if (Array.isArray(value)) {
      value.forEach(entry => walk(entry));
    } else if (value && typeof value === 'object') {
      const object = value as Record<string, unknown>;
      if (object.type === 'gmd-mechanics') {
        const spec = value as SimulationSpec;
        assert.ok(spec.data?.scene, spec.id);
        const scene = getScene(String(spec.data!.scene), spec.data);
        assert.ok(scene.model.mass > 0, spec.id);
        for (const parameter of spec.params) {
          assert.ok(Number.isFinite(parameter.defaultValue), `${spec.id}/${parameter.key}`);
          assert.ok(parameter.min <= parameter.defaultValue && parameter.defaultValue <= parameter.max, `${spec.id}/${parameter.key}`);
          assert.ok(parameter.step > 0, `${spec.id}/${parameter.key}`);
        }
        visualCount++;
      }
      Object.entries(object).forEach(([name, entry]) => walk(entry, name));
    }
  };
  walk(course);
  assert.ok(formulaCount > 1000, `Expected complete mathematical content, got ${formulaCount} formulas`);
  assert.ok(visualCount >= 30, `Expected source visuals and topic models, got ${visualCount}`);
});
