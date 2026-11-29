import assert from 'node:assert/strict';
import test from 'node:test';
import { course } from '../src/content/course';
import { up1ChoiceSeeds, up1ChoiceMock } from '../src/content/mock-up1-choice';
import { up2ChoiceSeeds, up2ChoiceMock } from '../src/content/mock-up2-choice';
import { buildEarlyEssays } from '../src/content/mock-up12-essays';
import { up12MockExams, up12MockSolutions } from '../src/content/mock-up12';
import { createThermalField } from '../src/simulations/spatial-field';
import { courseWithoutMockSolutions, mockSolutionAccess } from '../../../packages/core/src/mock/mock-access';
import { resolveCourseLocale } from '../../../packages/core/src/i18n/course-localization';
import { mockExamSignature, scoreMockAttempt, setMockAnswer, startMockAttempt } from '../../../packages/core/src/mock/mock-attempt';

const close = (actual: number, expected: number, tolerance = 1e-7) =>
  assert.ok(Math.abs(actual - expected) <= tolerance * Math.max(1, Math.abs(expected)), actual + ' differs from ' + expected);

test('UP1 and UP2 each have a source-adapted 40-choice pack and a two-essay pack', () => {
  assert.equal(up12MockExams.length, 4);
  for (const term of ['UP-1', 'UP-2']) {
    const packs = up12MockExams.filter(pack => pack.term === term);
    const choices = packs.find(pack => pack.questions.every(question => question.kind === 'choice'))!;
    const essays = packs.find(pack => pack.questions.every(question => question.kind === 'essay'))!;
    assert.equal(choices.questions.length, 40);
    assert.equal(choices.durationMinutes, 50);
    assert.equal(essays.questions.length, 2);
    assert.equal(essays.durationMinutes, 60);
    for (const pack of packs) {
      assert.equal(pack.questions.reduce((sum, question) => sum + question.points, 0), 100);
      assert.ok(pack.instructions.some(text => /latihan/i.test(text)));
      assert.ok(pack.sources?.every(source => source.url.includes('drive.google.com/file/d/') && source.pages?.length));
    }
    assert.deepEqual([2, 3, 4].map(points => choices.questions.filter(question => question.points === points).length), [23, 14, 3]);
    for (const question of essays.questions) if (question.kind === 'essay') {
      assert.equal(question.rubric.reduce((sum, item) => sum + item.weight, 0), 100);
      assert.ok(question.rubric.every(item => item.fullCredit && item.commonPartialError));
    }
  }
  for (const seeds of [up1ChoiceSeeds, up2ChoiceSeeds]) {
    assert.equal(seeds.filter(seed => seed.demand === 'calculation').length, 4);
    assert.equal(new Set(seeds.map(seed => seed.number)).size, 40);
    assert.ok(seeds.every(seed => /^ht-202[45]-/.test(seed.pattern)));
  }
  for (const pack of [up1ChoiceMock, up2ChoiceMock]) {
    assert.deepEqual(['a', 'b', 'c', 'd'].map(key => pack.questions.filter(q => q.kind === 'choice' && q.correctOptionId === key).length), [10, 10, 10, 10]);
  }
});

test('all 84 new solutions are linked once, use thermal structure, and cite every analytic step', () => {
  const lessons = course.modules.flatMap(module => module.items);
  const linked = up12MockExams.flatMap(exam => exam.questions.map(question => question.solutionId));
  assert.equal(up12MockSolutions.length, 84);
  assert.equal(new Set(linked).size, 84);
  assert.deepEqual(new Set(linked), new Set(up12MockSolutions.map(solution => solution.id)));
  for (const solution of up12MockSolutions) {
    assert.equal(lessons.filter(item => item.id === solution.id).length, 1, solution.id);
    assert.equal(solution.analysisFormat, 'thermal-fluid');
    assert.ok(solution.known && solution.asked && solution.given?.length && solution.assumptions?.length, solution.id);
    assert.ok(solution.theoryOnly || solution.simulation, solution.id + ': schematic required');
    assert.ok(solution.sourceNotes?.some(text => /drive\.google\.com\/file\/d\//.test(text)), solution.id);
    assert.ok(solution.tags?.some(tag => /^m(?:0[1-9]|10)$/.test(tag)), solution.id);
    for (const step of solution.steps) {
      assert.ok(step.formulaSources?.length, solution.id + '/' + step.id);
      assert.ok(step.formulaSources?.every(source => source.url.startsWith('https://drive.google.com/file/d/') && source.note), step.id);
    }
  }
  for (const exam of [up1ChoiceMock, up2ChoiceMock]) for (const q of exam.questions) {
    if (q.kind !== 'choice') continue;
    assert.equal(q.options.length, 4);
    assert.equal(new Set(q.options.map(option => option.label)).size, 4, q.id);
    assert.ok(q.options.every(option => option.feedback?.trim()), q.id);
    assert.equal(new Set(q.options.map(option => option.feedback)).size, 4, q.id + ': option-specific feedback');
    assert.ok(q.options.filter(option => option.id !== q.correctOptionId).every(option => option.misconceptionTag), q.id);
  }
});

test('new packs and solutions are fully bilingual without changing keys, points, sources, or physics', () => {
  const result = resolveCourseLocale(course, 'en');
  const englishItems = result.course.modules.flatMap(module => module.items);
  for (const solution of up12MockSolutions) {
    assert.ok(result.translatedItemIds.includes(solution.id), solution.id + ': incomplete English');
    const translated = englishItems.find(item => item.id === solution.id)!;
    assert.equal(translated.kind, 'problem');
    if (translated.kind !== 'problem') continue;
    assert.notEqual(translated.title, solution.title);
    assert.deepEqual(translated.steps.map(step => step.id), solution.steps.map(step => step.id));
    assert.deepEqual(translated.simulation?.data, solution.simulation?.data);
    assert.deepEqual(translated.simulations?.map(spec => spec.data), solution.simulations?.map(spec => spec.data));
    assert.deepEqual(translated.steps.map(step => step.formulaSources?.map(source => [source.url, source.pages])),
      solution.steps.map(step => step.formulaSources?.map(source => [source.url, source.pages])));
  }
  for (const exam of up12MockExams) {
    assert.ok(result.translatedMockExamIds.includes(exam.id), exam.id + ': incomplete English');
    const translated = result.course.mockExams!.find(candidate => candidate.id === exam.id)!;
    assert.equal(mockExamSignature(translated), mockExamSignature(exam), exam.id);
    assert.deepEqual(translated.questions.map(q => q.id), exam.questions.map(q => q.id));
    assert.deepEqual(translated.questions.map(q => q.solutionId), exam.questions.map(q => q.solutionId));
    if (!exam.questions.every(q => q.kind === 'choice')) continue;
    let attempt = startMockAttempt(exam, 1000);
    for (const q of exam.questions) if (q.kind === 'choice') attempt = setMockAnswer(attempt, q, q.correctOptionId, 1001);
    assert.equal(scoreMockAttempt(translated, attempt).earnedPoints, 100);
  }
});

test('new solutions stay out of ordinary navigation and direct study grants only matching access', () => {
  const ordinary = new Set(courseWithoutMockSolutions(course).modules.flatMap(module => module.items.map(item => item.id)));
  for (const exam of up12MockExams) for (const question of exam.questions) {
    assert.ok(!ordinary.has(question.solutionId!), question.id);
    assert.deepEqual(mockSolutionAccess(course, question.solutionId, () => null, null, 2000), { kind: 'locked', examId: exam.id });
    assert.deepEqual(mockSolutionAccess(course, question.solutionId, () => null, null, 2000,
      { examId: exam.id, mode: 'study', questionId: question.id }), { kind: 'study', examId: exam.id });
    assert.equal(mockSolutionAccess(course, question.solutionId, () => null, null, 2000,
      { examId: exam.id, mode: 'study', questionId: 'unrelated-question' }).kind, 'locked');
  }
});

test('all eight short numerical choices independently match the selected answer', () => {
  const cases: Array<[typeof up1ChoiceMock, number, number, number]> = [
    [up1ChoiceMock, 5, 25 + 120 / (50 * .040), .001],
    [up1ChoiceMock, 14, (100 - 28) / (.020 / .50 + .030 / .15), .001],
    [up1ChoiceMock, 21, .25 * 2e-4 * 1000, .00001],
    [up1ChoiceMock, 30, (.060 / 12 - .002) * 1000, .00001],
    [up2ChoiceMock, 5, .1 * 1.2 / (.012 / 6), .00001],
    [up2ChoiceMock, 17, -.030 * -4000 / (80 - 20), .00001],
    [up2ChoiceMock, 19, 40 / 3, .005],
    [up2ChoiceMock, 36, 100 - 80 * Math.exp(-1), .05],
  ];
  for (const [exam, number, calculated, tolerance] of cases) {
    const q = exam.questions[number - 1];
    assert.equal(q.kind, 'choice');
    if (q.kind !== 'choice') continue;
    const label = q.options.find(option => option.id === q.correctOptionId)!.label;
    const stated = Number(label.match(/-?\d+(?:\.\d+)?/)?.[0]);
    assert.ok(Math.abs(stated - calculated) < tolerance, q.id + ': ' + label + ' differs from ' + calculated);
  }
});

test('four essay balances reproduce the stated numerical results independently', () => {
  const R = .04, generation = 180000, k = 12, h = 60, ambient = 25;
  const power = generation * 4 * Math.PI * R ** 3 / 3;
  const surface = ambient + power / (h * 4 * Math.PI * R ** 2);
  const center = surface + generation * R ** 2 / (6 * k);
  close(power, 48.2548631591); close(surface, 65); close(center, 69);
  close(generation * R / (3 * (60 - ambient - (center - surface))), 77.4193548387);
  const shape = 2 * Math.PI / Math.acosh(2 * 1.2 / .16);
  const loss = .75 * shape * 65, oilMass = 850 * .8 * Math.PI * .16 ** 2 / 4;
  const drop = loss * 120 / (oilMass * 2100);
  close(shape, 1.84794979828); close(loss, 90.0875526659); close(oilMass, 13.6722112284); close(80 - drop, 79.6234800599);
  const exactOutlet = 15 + 65 * Math.exp(-.75 * shape * 120 / (oilMass * 2100));
  assert.ok(Math.abs(exactOutlet - (80 - drop)) < .0011, 'Fixed-pipe-temperature approximation remains justified');
  const reSphere = .780 * 4 * .012 / 2.50e-5;
  const nuSphere = 2 + (.4 * Math.sqrt(reSphere) + .06 * reSphere ** (2 / 3)) * .720 ** .4 * (2.50 / 2.10) ** .25;
  const hSphere = nuSphere * .036 / .012, tau = 7800 * 480 * .012 / (6 * hSphere);
  close(reSphere, 1497.6); close(nuSphere, 23.3717779450); close(hSphere * .012 / (6 * 45), .00311623705934);
  close(tau * Math.log((180 - 25) / (180 - 140)), 144.6593400945);
  close(7800 * Math.PI * .012 ** 3 / 6 * 480 * (140 - 25), 389.5615102837);
  const rePipe = 4 * .040 / (Math.PI * .025 * .020), graetz = rePipe * 250 * .025 / 10;
  const nuPipe = 3.66 + .0668 * graetz / (1 + .04 * graetz ** (2 / 3));
  const hPipe = nuPipe * .160 / .025, area = Math.PI * .025 * 10, capacity = .040 * 2000;
  const outlet = 140 - 100 * Math.exp(-hPipe * area / capacity), heat = capacity * (outlet - 40);
  const lmtd = (100 - (140 - outlet)) / Math.log(100 / (140 - outlet));
  close(rePipe, 101.8591635788); close(.05 * rePipe * 250 * .025, 31.8309886184); close(nuPipe, 6.25663214282);
  close(hPipe, 40.0424457140); close(outlet, 72.5049410495); close(heat, 2600.39528396); close(lmtd, 82.6854116535);
  close(hPipe * area * lmtd, heat);
  const solutions = buildEarlyEssays().solutions;
  assert.match(solutions[0].finalAnswer, /69\.00/); assert.match(solutions[1].finalAnswer, /79\.6235/);
  assert.match(solutions[2].finalAnswer, /144\.659/); assert.match(solutions[3].finalAnswer, /72\.5049/);
});

test('new sphere visual uses question data and preserves original example defaults', () => {
  const sphere = up12MockSolutions.find(solution => solution.id === 'ht-up1-es01')!;
  const spec = sphere.simulations!.find(candidate => candidate.type === 'heat-transfer-spatial')!;
  const field = createThermalField('sphere', {}, spec.data);
  close(field.outerRadius, .04);
  assert.deepEqual(field.coordinateRange, [0, 40]); assert.deepEqual(field.temperatureRange, [25, 75]);
  close(field.surfaceTemperature!, 65);
  close(field.sample(0, 0).values[0], 69); close(field.sample(0, 100).values[0], 65);
  close(field.sample(0, 100).values[2], 48.2548631591); close(field.sample(0, 100).values[3], 2400);
  close(field.sample(0, 100).values[3] * 4 * Math.PI * .04 ** 2, field.sample(0, 100).values[2]);
  for (const probe of [0, 25, 50, 75, 100]) {
    const frame = field.sample(0, probe);
    close(frame.values[0], frame.temperature(frame.probePoint)!);
    close(frame.values[0], frame.profile[Math.round(probe / 100 * 80)]);
    close(frame.values[0], 65 + 180000 * (.04 ** 2 - (.04 * probe / 100) ** 2) / (6 * 12));
    assert.deepEqual(field.temperatureRange, [25, 75]);
  }
  const original = createThermalField('sphere', {});
  close(original.outerRadius, .05); close(original.surfaceTemperature!, 20); close(original.sample(0, 0).values[0], 24.1666666667);
  assert.deepEqual(original.temperatureRange, [20, 45]); assert.deepEqual(original.coordinateRange, [0, 50]);
  assert.throws(() => createThermalField('sphere', {}, { radius: 0 }), /Invalid/);
  assert.throws(() => createThermalField('sphere', {}, { conductivity: -1 }), /Invalid/);
  assert.throws(() => createThermalField('sphere', {}, { surfaceTemperature: '65' }), /Invalid/);
  assert.throws(() => createThermalField('sphere', {}, { temperatureMin: 70, temperatureMax: 60 }), /Invalid/);
});
