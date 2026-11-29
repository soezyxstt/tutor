import assert from 'node:assert/strict';
import test from 'node:test';
import type { CourseConfig } from '../src/types/course';
import { readTutorRoute, tutorRouteParams } from '../src/navigation/app-route';
import { patchUrlSearchParams } from '../src/navigation/url-state';

const course: CourseConfig = {
  slug: 'example', code: 'MS3103', title: 'Heat Transfer', subtitle: 'Study', domain: 'example.test', enableShowcase: true,
  modules: [{ id: 'm', title: 'Unit', items: [
    { id: 'solution', slug: 'worked-wall', kind: 'problem', title: 'Solution', statement: 'Find heat', difficulty: 'dasar', steps: [], finalAnswer: '1 W' },
    { id: 'lesson', slug: 'plane-wall', kind: 'material', title: 'Wall', body: 'Heat' },
    { id: 'other', slug: 'other-lesson', kind: 'material', title: 'Other', body: 'Heat' },
  ] }],
  mockExams: [{ id: 'up1', title: 'UP1', term: 'UP-1', durationMinutes: 10, description: 'Practice', instructions: [], questions: [
    { id: 'q1', kind: 'choice', prompt: 'Find heat', points: 1, options: [{ id: 'a', label: '1 W' }], correctOptionId: 'a', explanation: 'Balance', solutionId: 'solution' },
    { id: 'q2', kind: 'choice', prompt: 'Find temperature', points: 1, options: [{ id: 'a', label: '1 K' }], correctOptionId: 'a', explanation: 'Balance' },
  ] }],
};

test('lesson, mock, and showcase routes use stable IDs and skip mock solutions in the default lesson', () => {
  assert.deepEqual(readTutorRoute('', course), { view: 'lesson', itemId: 'lesson', mockId: null, mode: null, questionId: null });
  assert.equal(readTutorRoute('?item=plane-wall', course).itemId, 'lesson');
  assert.equal(readTutorRoute('?item=other', course).itemId, 'other');
  assert.equal(readTutorRoute('?view=components', course).view, 'showcase');
  assert.equal(readTutorRoute('?view=components', { ...course, enableShowcase: false }).view, 'lesson');
  assert.deepEqual(readTutorRoute('?mock=all', course), { view: 'mock', itemId: 'lesson', mockId: null, mode: null, questionId: null });
  assert.deepEqual(readTutorRoute('?mock=up1&mode=study&question=q2', course), { view: 'mock', itemId: 'lesson', mockId: 'up1', mode: 'study', questionId: 'q2' });
});

test('solution routes retain the matching exam, study mode and question across a canonical reload', () => {
  const search = '?lang=en&item=solution&mock=up1&mode=study&question=q1&group=exam';
  const route = readTutorRoute(search, course);
  assert.deepEqual(route, { view: 'lesson', itemId: 'solution', mockId: 'up1', mode: 'study', questionId: 'q1' });
  const url = new URL(patchUrlSearchParams(`https://example.test/${search}`, tutorRouteParams(route, course.modules[0].items)));
  assert.equal(url.searchParams.get('item'), 'worked-wall');
  assert.equal(url.searchParams.get('lang'), 'en');
  assert.equal(url.searchParams.get('group'), 'exam');
  assert.deepEqual(readTutorRoute(url.search, course), route);
  assert.equal(readTutorRoute('?item=worked-wall&mock=up1&mode=study', course).questionId, 'q1');
  for (const value of ['q2', 'gone', 'q1&question=q1']) {
    const unrelated = readTutorRoute(`?item=worked-wall&mock=up1&mode=study&question=${value}`, course);
    assert.equal(unrelated.mockId, null);
    assert.equal(unrelated.mode, null, 'An explicitly mismatched question must not grant study access to a different solution.');
  }
  assert.deepEqual(readTutorRoute('?item=other&mock=up1&mode=study&question=q1', course), { view: 'lesson', itemId: 'other', mockId: null, mode: null, questionId: null });
});

test('unknown, repeated, malformed and removed route values have safe defaults', () => {
  for (const search of ['?item=gone', '?item=plane-wall&item=other', '?item=%E0%A4%A', '?mode=study&question=q1']) {
    assert.deepEqual(readTutorRoute(search, course), readTutorRoute('', course));
  }
  for (const search of ['?mock=gone&mode=study&question=q1', '?mock=up1&mock=up1&mode=study']) {
    assert.deepEqual(readTutorRoute(search, course), readTutorRoute('?mock=all', course));
  }
  for (const search of ['?mock=up1&mode=other&question=gone', '?mock=up1&mode=exam&mode=study&question=q1&question=q2']) {
    const route = readTutorRoute(search, course);
    assert.equal(route.mode, null); assert.equal(route.questionId, null);
  }
  assert.equal(readTutorRoute('?mock=up1&mode=study&question=q1', { ...course, mockExams: [] }).mockId, null);
  const empty = readTutorRoute('?item=gone&mock=up1', { ...course, modules: [], mockExams: [] });
  assert.equal(empty.itemId, null);
});
