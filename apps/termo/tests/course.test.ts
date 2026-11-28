import assert from 'node:assert/strict';
import test from 'node:test';
import katex from 'katex';
import { course } from '../src/content/course';
import { mockSolutions } from '../src/content/mock-exams';
import { courseWithoutMockSolutions } from '../../../packages/core/src/mock/mock-access';
import { resolveCourseLocale } from '../../../packages/core/src/i18n/course-localization';
import { mockExamSignature } from '../../../packages/core/src/mock/mock-attempt';

test('the course covers all 11 supplied papers from 2023 onward exactly once', () => {
  const items = course.modules.flatMap(module => module.items);
  const expected = { '2023-up1': 4, '2023-up3': 3, '2023-up4': 3, '2024-up1': 5, '2024-up2': 4, '2024-up3': 4, '2024-up4': 4, '2025-up1': 3, '2025-up2': 3, '2025-up3': 4, '2025-up4': 4 };
  const actual: Record<string, number> = {};
  assert.equal(course.modules.length, 12);
  assert.equal(items.length, 80);
  assert.equal(new Set(items.map(item => item.id)).size, items.length);
  for (const item of items) {
    if (item.kind !== 'problem' || !item.exam) continue;
    assert.ok(item.exam.year >= 2023 && item.exam.year <= 2025);
    const key = item.id.replace(/^termo-/, '').replace(/-q\d+$/, '');
    actual[key] = (actual[key] ?? 0) + 1;
    assert.equal(item.analysisFormat, 'thermal-fluid');
    assert.ok(item.known?.trim() && item.asked?.trim() && item.given?.length && item.assumptions?.length, item.id);
    assert.ok(item.theoryOnly || item.simulation || item.simulations?.length, item.id);
    assert.ok(item.sourceDetails?.url?.includes('drive.google.com/file/d/'), item.id);
    assert.ok(item.sourceDetails?.pages?.length, item.id);
    assert.ok(item.steps.length >= 2, item.id);
    for (const step of item.steps) assert.ok(step.formulaSources?.length, `${item.id}/${step.id}`);
  }
  assert.deepEqual(actual, expected);
});

test('four timed mocks use essays, source-based durations and review-only worked solutions', () => {
  const exams = course.mockExams!;
  assert.deepEqual(exams.map(e => e.questions.length), [3, 3, 4, 4]);
  assert.deepEqual(exams.map(e => e.durationMinutes), [100, 105, 120, 180]);
  assert.ok(exams[3].aliases?.includes('UAS'));
  const visible = new Set(courseWithoutMockSolutions(course).modules.flatMap(module => module.items.map(item => item.id)));
  for (const exam of exams) {
    assert.equal(exam.questions.reduce((sum, q) => sum + q.points, 0), 100);
    for (const question of exam.questions) {
      assert.equal(question.kind, 'essay');
      if (question.kind !== 'essay') continue;
      assert.equal(question.rubric.reduce((sum, r) => sum + r.weight, 0), 100);
      const solution = mockSolutions.find(p => p.id === question.solutionId);
      assert.ok(solution && solution.steps.length >= 3, question.id);
      assert.ok(!visible.has(question.solutionId));
      assert.ok(solution.steps.every(s => s.formulaSources?.length));
    }
  }
});

test('both languages are complete and preserve exam identity, numbers and diagrams', () => {
  const english = resolveCourseLocale(course, 'en');
  assert.deepEqual(english.missingItemIds, []);
  assert.deepEqual(english.missingMockExamIds, []);
  assert.deepEqual(english.course.mockExams!.map(mockExamSignature), course.mockExams!.map(mockExamSignature));
  const original = course.modules.flatMap(m => m.items);
  english.course.modules.flatMap(m => m.items).forEach((item, i) => {
    assert.equal(item.id, original[i].id);
    assert.deepEqual(item.simulation?.data, original[i].simulation?.data);
    if (item.kind === 'problem' && original[i].kind === 'problem') {
      assert.deepEqual(item.steps.map(s => s.id), original[i].steps.map(s => s.id));
      assert.deepEqual(item.simulations?.map(s => s.data), original[i].simulations?.map(s => s.data));
    }
  });
});

test('all runtime math parses in both languages without escaped control characters or prose newlines', () => {
  let count = 0;
  const visit = (value: unknown, path = 'course') => {
    if (typeof value === 'string') {
      assert.ok(!/[\u0000-\u0009\u000b-\u001f]/.test(value), `${path}: control character`);
      let remainder = value;
      for (const match of value.matchAll(/\$\$([\s\S]*?)\$\$|(?<!\\)\$([^$]+?)(?<!\\)\$/g)) {
        const latex = match[1] ?? match[2];
        assert.doesNotThrow(() => katex.renderToString(latex, { throwOnError: true, strict: 'error' }), `${path}: ${latex}`);
        count++;
        remainder = remainder.replace(match[0], '');
      }
      assert.ok(!/(?<!\\)\$/.test(remainder), `${path}: unmatched math delimiter`);
      if (!path.includes('.data.')) assert.ok(!/\\n(?=[\sA-Z(])/.test(remainder), `${path}: literal prose newline`);
    } else if (Array.isArray(value)) value.forEach((entry, i) => visit(entry, `${path}[${i}]`));
    else if (value && typeof value === 'object') for (const [key, entry] of Object.entries(value)) visit(entry, `${path}.${key}`);
  };
  visit(course);
  assert.ok(count > 1000);
});
