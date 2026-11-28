import test from 'node:test';
import assert from 'node:assert/strict';
import { previewName, candidates, mergedLocalPR, planPreviews, cleanPreview } from '../scripts/cleanup-course-previews.mjs';

const repo = 'soezyxstt/tutor';
const courses = ['ipe', 'gmd', 'demo', 'catalog', 'protected-pr-14', 'protected'];
const merged = { merged: true, head: { repo: { full_name: repo } }, base: { repo: { full_name: repo }, ref: 'main' } };
const open = { ...merged, merged: false };

test('names are exact, course-owned and never production or manual preview names', () => {
  assert.equal(previewName('ipe', 14), 'tutor-ipe-pr-14');
  assert.throws(() => previewName('ipe', '../14'));
  assert.throws(() => previewName('ipe-pr-14', 15));
  assert.deepEqual(candidates([
    'tutor-ipe', 'tutor-ipe-pr-14', 'tutor-gmd-pr-14', 'tutor-ipe-pr-140',
    'tutor-ipe-preview', 'tutor-staging', 'another-ipe-pr-14', 'tutor-unknown-pr-14',
    'tutor-protected-pr-14', 'tutor-ipe-pr-14-extra',
  ], courses, 14), [{ slug: 'ipe', pr: 14 }, { slug: 'gmd', pr: 14 }]);
});

test('only merged local PRs to main or staging qualify', () => {
  assert.equal(mergedLocalPR(merged, repo), true);
  assert.equal(mergedLocalPR(open, repo), false);
  assert.equal(mergedLocalPR({ ...merged, head: { repo: { full_name: 'fork/tutor' } } }, repo), false);
  assert.equal(mergedLocalPR({ ...merged, base: { ...merged.base, ref: 'other' } }, repo), false);
  assert.equal(mergedLocalPR({ ...merged, base: { ...merged.base, ref: 'staging' } }, repo), true);
});

test('sweep ignores open PRs, and merge plan includes in-flight preview deployments', async () => {
  const input = { workers: ['tutor-ipe-pr-14', 'tutor-ipe-pr-15'], courses, previewCourses: ['ipe'], repo,
    getPR: async number => number === 14 || number === 16 ? merged : open };
  assert.deepEqual(await planPreviews(input), [{ slug: 'ipe', pr: 14 }]);
  assert.deepEqual(await planPreviews({ ...input, number: 16 }), [{ slug: 'ipe', pr: 16 }]);
  assert.deepEqual(await planPreviews({ ...input, number: 15 }), []);
});

test('cleanup is idempotent and fails closed for protected or routed Workers', async () => {
  let workers = ['tutor-ipe', 'tutor-ipe-pr-14', 'tutor-ipe-pr-15'];
  const deleted = [];
  const context = {
    slug: 'ipe', number: 14, courses, repo,
    getPR: async () => merged,
    listWorkers: async () => workers,
    listDomains: async () => [],
    deleteWorker: async name => { deleted.push(name); workers = workers.filter(w => w !== name); },
  };
  assert.equal(await cleanPreview({ ...context, getPR: async () => open }), 'not-merged');
  await assert.rejects(cleanPreview({ ...context, listDomains: async () => [{ hostname: 'production.example' }] }), /custom domains/);
  assert.deepEqual(deleted, []);
  assert.equal(await cleanPreview(context), 'removed');
  assert.equal(await cleanPreview(context), 'absent');
  assert.deepEqual(deleted, ['tutor-ipe-pr-14']);
  assert.deepEqual(workers, ['tutor-ipe', 'tutor-ipe-pr-15']);
});

test('permission errors and unsuccessful deletion must fail the cleanup', async () => {
  const context = { slug: 'ipe', number: 14, courses, repo, getPR: async () => merged,
    listWorkers: async () => ['tutor-ipe-pr-14'], listDomains: async () => [], deleteWorker: async () => {} };
  await assert.rejects(cleanPreview(context), /still exists/);
  await assert.rejects(cleanPreview({ ...context, listDomains: async () => { throw new Error('403'); } }), /403/);
  await assert.rejects(cleanPreview({ ...context, deleteWorker: async () => { throw new Error('403'); } }), /403/);
});
