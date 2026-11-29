import assert from 'node:assert/strict';
import test from 'node:test';
import { resolveLegacyHeatLink } from '../src/legacy-links';
import { course } from '../src/content/course';
import archivedQuestionIds from '../src/content/legacy-question-ids.json';

const origin = 'https://perpan.tutor.adihnursyam.com';

test('an archived historical fragment opens the current lesson slug before Tutor starts', () => {
  const current = course.modules.flatMap(module => module.items).find(item => item.id === 'ht-2025-e1-q1');
  assert.ok(current);
  assert.deepEqual(resolveLegacyHeatLink(origin + '/#2025-e1-q1', course), {
    kind: 'replace-url', href: origin + '/?item=' + current.slug,
  });
  const renamed = { ...course, modules: course.modules.map(module => ({ ...module, items: module.items.map(item => item.id === current.id ? { ...item, slug: 'source-matched-sphere' } : item) })) };
  assert.equal(resolveLegacyHeatLink(origin + '/#2025-e1-q1', renamed)?.href, origin + '/?item=source-matched-sphere');
});

test('excluded or unmatched archived questions retain their exact archive destination', () => {
  assert.equal(archivedQuestionIds.length, 275);
  assert.equal(new Set(archivedQuestionIds).size, 275);
  assert.deepEqual(resolveLegacyHeatLink(origin + '/#2022-uts-q1', course), {
    kind: 'open-archive', href: 'https://perpan.pages.dev/#2022-uts-q1',
  });
  assert.equal(resolveLegacyHeatLink(origin + '/#2022-uts-q99', course), null, 'A plausible pattern is insufficient without an observed source ID.');
});

test('legacy mock deep links stay in the archive and do not open new mock solutions', () => {
  for (const id of ['mc01', 'mc40', 'es01', 'es08']) {
    const expected = { kind: 'open-archive', href: 'https://perpan.pages.dev/mock-up3#' + id };
    assert.deepEqual(resolveLegacyHeatLink(origin + '/?mock=all#' + id, course), expected);
    assert.deepEqual(resolveLegacyHeatLink(origin + '/mock-up3#' + id, course), expected);
    assert.deepEqual(resolveLegacyHeatLink(origin + '/mock-up3.html#' + id, course), expected);
  }
  const exam = course.mockExams![0];
  const protectedCourse = { ...course, mockExams: [{ ...exam, questions: [{ ...exam.questions[0], solutionId: 'ht-2025-e1-q1' }] }] };
  assert.equal(resolveLegacyHeatLink(origin + '/#2025-e1-q1', protectedCourse)?.kind, 'open-archive', 'A future mock solution must never gain access through a historical alias.');
});

test('current routes, unknown fragments, and unrelated queries remain unchanged', () => {
  for (const suffix of [
    '/#unknown', '/#2025-e9-q99', '/#mc01', '/#%E0%A4%A',
    '/?item=ht-2025-e1-q2#2025-e1-q1', '/?item=#2025-e1-q1',
    '/?lang=en#2025-e1-q1', '/?x=1#2025-e1-q1', '/other#2025-e1-q1',
    '/?mock=all', '/?mock=up3-mc#mc01', '/?mock=all&x=1#mc01',
    '/?mock=all#mc00', '/?mock=all#mc41', '/?mock=all#es09',
    '/?mock=all&item=ht-2025-e1-q1#mc01', '/mock-up3?x=1#mc01',
  ]) assert.equal(resolveLegacyHeatLink(origin + suffix, course), null, suffix);
});
