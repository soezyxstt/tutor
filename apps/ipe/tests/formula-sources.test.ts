import test from 'node:test';
import assert from 'node:assert/strict';
import katex from 'katex';
import type { FormulaSource, ProblemItem } from '@tutor/core';
import { course } from '../src/content/course';
import { resolveCourseLocale } from '../../../packages/core/src/i18n/course-localization';

const problems = course.modules.flatMap(module => module.items).filter((item): item is ProblemItem => item.kind === 'problem');
const steps = problems.flatMap(problem => problem.steps);
const byId = new Map(steps.map(step => [step.id, step]));
const sources = (id: string) => byId.get(id)?.formulaSources ?? [];

// Source inventory checked against the supplied PDFs, independently of the map.
const pdfPages = {
  '1Jr_rHWlZKSQPUH87TGEL7w8GgDuixE0A': 17,
  '1VyFbwvvW_N_A9vbipKjYTGkX3CnjXONr': 10,
  '1UnGPrB_172dW6P9SGHRdpHQbjk2TleJJ': 26,
} as const;
const reviewedWeb = new Set([
  'https://openstax.org/books/university-physics-volume-1/pages/17-7-the-doppler-effect',
  'https://openstax.org/books/university-physics-volume-2/pages/9-5-electrical-energy-and-power',
  'https://www.pcb.com/resources/technical-information/introduction-to-accelerometers',
  'https://www.emerson.com/en/measurement-instrumentation/catalog/flow-measurement/coriolis-flow-meters',
]);

test('all 47 IPE problems and 419 steps have selected, explained references', () => {
  assert.equal(problems.length, 47);
  assert.equal(steps.length, 419);
  for (const step of steps) {
    assert.ok(step.formulaSources?.length, `${step.id}: missing source`);
    assert.ok(step.formulaSources!.length <= 2, `${step.id}: review a broad reference list`);
    assert.equal(new Set(step.formulaSources!.map(source => `${source.url}:${source.pages?.join(',')}`)).size, step.formulaSources!.length, `${step.id}: duplicate citation`);
    for (const source of step.formulaSources!) {
      assert.ok(source.label.trim() && source.note?.trim(), `${step.id}: explain how the source is used`);
    }
  }
});

test('locators open reviewed files or primary web sections and use real PDF page ranges', () => {
  for (const step of steps) for (const source of step.formulaSources!) {
    const url = new URL(source.url);
    assert.equal(url.protocol, 'https:');
    if (url.hostname !== 'drive.google.com') {
      assert.ok(reviewedWeb.has(source.url), `${step.id}: unknown web source`);
      assert.equal(source.pages, undefined, 'Do not invent page numbers for a web section.');
      continue;
    }
    const fileId = url.pathname.match(/^\/file\/d\/([^/]+)\/view$/)?.[1] as keyof typeof pdfPages;
    assert.ok(fileId in pdfPages, `${step.id}: source must be an inventoried file`);
    assert.ok(source.pages?.length, `${step.id}: missing PDF page`);
    for (const page of source.pages!) assert.ok(Number.isInteger(page) && page > 0 && page <= pdfPages[fileId], `${step.id}: invalid page ${page}`);
  }
});

test('English translates every label and note while preserving source URLs and pages', () => {
  const result = resolveCourseLocale(course, 'en');
  for (const problem of problems) assert.ok(!result.missingItemIds.includes(problem.id), `${problem.id}: incomplete English overlay`);
  const translated = result.course.modules.flatMap(module => module.items).filter((item): item is ProblemItem => item.kind === 'problem');
  for (const problem of translated) for (const step of problem.steps) {
    const original = sources(step.id);
    assert.equal(step.formulaSources?.length, original.length, step.id);
    for (let index = 0; index < original.length; index++) {
      const english = step.formulaSources![index];
      assert.equal(english.url, original[index].url, step.id);
      assert.deepEqual(english.pages, original[index].pages, step.id);
      assert.notEqual(english.note, original[index].note, `${step.id}: untranslated note`);
      assert.doesNotMatch(english.note!, /\b(?:rumus|sumber|langkah|pembahasan|soal|diturunkan|keluaran)\b/i, step.id);
      if (original[index].label.startsWith('Pengukuran')) assert.match(english.label, /^Engineering Measurement, Part [123]/);
    }
  }
});

test('sensitive derivations keep exact source locations and state what is derived', () => {
  const has = (id: string, file: keyof typeof pdfPages, page: number) => sources(id).some(source => source.url.includes(file) && source.pages?.includes(page));
  assert.ok(has('2025-uts1-q1-step-2', '1Jr_rHWlZKSQPUH87TGEL7w8GgDuixE0A', 12));
  assert.ok(has('2025-uts1-q4-step-2', '1Jr_rHWlZKSQPUH87TGEL7w8GgDuixE0A', 14));
  assert.ok(has('2024-uts1-q4-step-1', '1VyFbwvvW_N_A9vbipKjYTGkX3CnjXONr', 7));
  assert.ok(has('2025-uts2-q2-step-4', '1UnGPrB_172dW6P9SGHRdpHQbjk2TleJJ', 25));
  assert.ok(has('2025-uts2-q4-step-9', '1UnGPrB_172dW6P9SGHRdpHQbjk2TleJJ', 20));
  const notes = (id: string) => sources(id).map(source => source.note).join(' ');
  assert.match(notes('2025-uts1-q2-step-5'), /menurunkan.*h\^2\/3/);
  assert.match(notes('2025-uts1-q2-step-5'), /bukan rumus yang tercetak/);
  assert.match(notes('2025-uas-q5-step-2'), /kedua fluida/);
  assert.match(notes('2025-uas-q5-step-2'), /slide mencetak bentuk sederhana/);
  assert.match(notes('2023-uts1-q3-step-4'), /tidak mencetak bentuk umum/);
  assert.match(notes('2025-uts2-q2-step-6'), /bukan tabel ringkas/);
  assert.match(notes('2023-uts2-q1-step-8'), /pilihan hitung.*tabel soal/);
  assert.match(notes('2025-uts1-q5-step-8'), /tidak diklaim/);
  assert.match(notes('2023-uas-q4-step-6'), /percepatan mutlak/);
  assert.ok(sources('2023-uts1-q5-step-7').some(source => source.url.includes('/9-5-electrical-energy-and-power')));
  assert.ok(sources('2023-uts2-q4-step-2').some(source => source.url.includes('/17-7-the-doppler-effect')));
});

test('all reference math renders and cross-references point to earlier steps', () => {
  const english = resolveCourseLocale(course, 'en').course;
  const notes: FormulaSource[] = [...steps.flatMap(step => step.formulaSources!), ...english.modules.flatMap(module => module.items).flatMap(item => item.kind === 'problem' ? item.steps.flatMap(step => step.formulaSources!) : [])];
  let formulas = 0;
  for (const source of notes) {
    assert.equal(((source.note ?? '').match(/(?<!\\)\$/g) ?? []).length % 2, 0, source.note);
    for (const match of (source.note ?? '').matchAll(/\$\$([\s\S]*?)\$\$|(?<!\$)\$([^$\n]+)\$(?!\$)/g)) {
      formulas++;
      assert.doesNotThrow(() => katex.renderToString(match[1] ?? match[2], { throwOnError: true, strict: 'ignore' }), source.note);
    }
  }
  assert.ok(formulas > 500);
  for (const step of steps) {
    const index = Number(step.id.split('-step-')[1]);
    for (const source of step.formulaSources!) for (const match of (source.note ?? '').matchAll(/(?:hasil|rumus|dari|pada|mengikuti|setelah) langkah (\d+)/g)) {
      assert.ok(Number(match[1]) < index, `${step.id}: reference must precede current step`);
    }
  }
});
