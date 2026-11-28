import test from 'node:test';
import assert from 'node:assert/strict';
import katex from 'katex';
import { course } from '../src/content/course';
import { formulaSourcesByStep } from '../src/content/formula-sources';
import { getScene } from '../src/simulations/scenes';

const problems = course.modules.flatMap(module => module.items).filter(item => item.kind === 'problem');
const steps = problems.flatMap(problem => problem.steps);

// Physical PDF page counts from the source inventory, not from content metadata.
const materialPageCounts: Record<string, number> = {
  '11tqcS6DJzEqbM5USc2cFSHzbe5YLBR_w': 24,
  '12aIDHkwa0stnL1DKju9xZoJHmwZGR8RG': 18,
  '1L8yBv3L7Ca5GPIIIhzT__BxlH7ndnXBb': 24,
  '1lEqh-Lhc9yuLiAywEngW67aAwJ4hg8xW': 6,
  '18_PrRHUoJm04oBGxYVvw0wBYMlD0pMiS': 18,
  '1ojNmQ6-xNWr7m8RE7lvDWELI9k3WVcW4': 7,
  '1A8EZhJS7Si8gUhHk0hFebhCg1RKM236_': 7,
  '1pcxQsWzLbRk8D5G5KYeZ90D9Fj-K2Xwm': 17,
  '1znzYKBMfVkmftJfrWc7kNVYDeRFaXh1o': 7,
  '18zS_l8SLGjvrNF4Zfa4ymut3uTiJ9i3l': 11,
  '1S_tqChuQnN_ea6APY9B7PTM-QRbIBGWn': 11,
  '101JZj4sRgKEgocWW6jS8pTCoYfh9Ide9': 13,
};
const examPageCounts: Record<string, number> = {
  '1p-kouVq9WnIZLlpGVMobvX0MZSI7eXbO': 2,
  '1qjQ_e4cS4mWUUSFYjOBpZouoaWcrDnM7': 2,
  '1hocYU6SjWCFIZG9BPr-GBB69gG5JvGTU': 2,
  '1HMM_6jZIj5z5AQT-bdit3t0A6nsOWUS5': 3,
  '1L0DVKEs55BybuHpuhSQV3MboJDxafBw5': 3,
  '1dtj5WVK00DInxGPj7VKvsSrcc1RPVqkK': 3,
};
const photoPrintedPages: Record<string, number> = {
  '1lJUkxGVZ-lvyp1gece5pWKGWhCoG-8RV': 1,
  '1tvaCvoMe5ChtGfRvPGSMZm7OWvzrVv2E': 2,
  '1J7Xke6sgAvYocp58_qsSHnxwp5F76OQH': 1,
  '14BnVC6Gwx7csBN_9NL18ku44t6xc7_Gt': 2,
  '1nL9JLzBVIBkNF5M9qTFJbJ8R4eTBvuYJ': 3,
};

test('every source question and all 127 solution steps receive the reviewed mapping', () => {
  assert.equal(problems.length, 25);
  assert.equal(steps.length, 127);
  assert.deepEqual(steps.map(step => step.id).sort(), Object.keys(formulaSourcesByStep).sort());
  for (const step of steps) {
    assert.ok(step.formulaSources?.length, `${step.id}: missing formula sources`);
    assert.ok(step.formulaSources!.every(source => source.label && source.note), `${step.id}: unexplained reference`);
    assert.equal(new Set(step.formulaSources!.map(source => `${source.url}:${source.pages?.join(',')}`)).size, step.formulaSources!.length, `${step.id}: repeated reference`);
  }
});

test('page locators fit the verified source files and loose photos name their printed pages', () => {
  for (const step of steps) {
    for (const source of step.formulaSources!) {
      const url = new URL(source.url);
      assert.equal(url.protocol, 'https:');
      if (url.hostname !== 'drive.google.com') {
        assert.ok(['www.mwcomponents.com', 'mechanics.ju.se'].includes(url.hostname), `${step.id}: unreviewed external source`);
        assert.equal(source.pages, undefined, 'Web sources must not invent PDF pages.');
        continue;
      }
      const fileId = url.pathname.match(/^\/file\/d\/([^/]+)\/view$/)?.[1];
      assert.ok(fileId, `${step.id}: link must open a file, not a folder`);
      assert.ok(source.pages?.length, `${step.id}: file reference needs page numbers`);
      const photoPage = photoPrintedPages[fileId];
      if (photoPage) {
        assert.deepEqual(source.pages, [photoPage]);
        assert.match(source.label, new RegExp(`foto halaman ${photoPage}`));
      } else {
        const count = materialPageCounts[fileId] ?? examPageCounts[fileId];
        assert.ok(count, `${step.id}: source file has not been inventoried`);
        for (const page of source.pages!) assert.ok(Number.isInteger(page) && page >= 1 && page <= count, `${step.id}: invalid page ${page}`);
      }
    }
  }
});

test('formula notes render as math and distinguish source geometry from derived results', () => {
  for (const step of steps) {
    for (const source of step.formulaSources!) {
      for (const match of (source.note ?? '').matchAll(/\$\$([\s\S]*?)\$\$|(?<!\$)\$([^$\n]+)\$(?!\$)/g)) {
        assert.doesNotThrow(() => katex.renderToString(match[1] ?? match[2], { throwOnError: true, strict: 'ignore' }), `${step.id}: ${match[0]}`);
      }
    }
  }
  for (const stepId of ['gmd23u1q2-s1', 'gmd23u2q1-s4', 'gmd23u2q3-s4', '2025-uts2-q2-s1', '2025-uas-q3-s7']) {
    assert.ok(formulaSourcesByStep[stepId].some(source => /diturunkan/i.test(source.note ?? '')), `${stepId}: mark the original derivation`);
  }
  assert.ok(formulaSourcesByStep['gmd24uasq3-s1'].some(source => /memberi langsung/.test(source.note ?? '')));
  assert.ok(formulaSourcesByStep['2025-uts1-q3-s5'].some(source => /bukan aturan/.test(source.note ?? '')));
});

test('physical practicum models keep the mechanics FBD and label illustrative parameters', () => {
  assert.equal(course.analysisFormat, 'mechanics');
  for (const id of ['gmd-2024-uts1-3', '2025-uts1-q3']) {
    const problem = problems.find(item => item.id === id)!;
    assert.notEqual(problem.theoryOnly, true);
    assert.equal(problem.simulation?.data?.scene, 'vertical-free');
    assert.match(problem.simulation?.caption ?? '', /bukan data ujian/);
    assert.ok(!problem.simulation?.params.some(param => param.key === 'zeta'), 'The undamped FBD must not expose an unmodelled damping control.');
  }
  const bump = problems.find(item => item.id === '2025-uts2-q4')!;
  assert.notEqual(bump.theoryOnly, true);
  assert.equal(bump.simulation?.data?.scene, '2025-uts2-q4-trace');
  assert.ok(bump.simulations?.some(spec => spec.id === '2025-uts2-q4-phase-visual' && spec.data?.scene === '2025-uts2-q4'), 'The phase FBD must be available beside the source trace before the analysis.');
  assert.ok(bump.steps.every(step => step.simulation?.id !== '2025-uts2-q4-phase-visual'), 'Moving the FBD must not duplicate its persisted simulation ID.');
  const scene = getScene('vertical-free');
  assert.equal(scene.sample, true);
  assert.equal(scene.model.damping, 0);
  assert.ok(scene.equation.some(line => /mg/.test(line)), 'The vertical force balance must include gravity before subtracting static equilibrium.');
});
