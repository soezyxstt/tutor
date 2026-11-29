import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import katex from 'katex';
import type { CourseConfig, ProblemItem } from '@tutor/core';
import { resolveCourseLocale } from '../../../packages/core/src/i18n/course-localization';
import { LanguageProvider } from '../../../packages/core/src/i18n/language-provider';
import { ProblemView } from '../../../packages/core/src/content/problem-view';
import { MathMarkdown } from '../../../packages/core/src/content/math-markdown';
import { course } from '../src/content/course';
import { module as dynamics, english as dynamicsEn } from '../src/content/m4-dynamics';
import { module as flow, english as flowEn } from '../src/content/m6-flow';
import { module as position, english as positionEn } from '../src/content/m8-position';
import { applyEngineeringFormats, applyEngineeringFormatTranslations, measurementDetailProblemIds } from '../src/content/engineering-formats';

const T = String.raw;
const measurementIds = [
  '2025-uts2-q1', '2025-uas-q5', '2024-uts2-q3', '2024-uas-q4',
  '2023-uts2-q1', '2023-uas-q1', '2024-uts1-q4',
];
const mechanicsIds = ['2023-uas-q4', '2025-uts2-q4', '2025-uts1-q3', '2025-uas-q6'];
const problemMap = (config: CourseConfig) => new Map(config.modules.flatMap(module => module.items).filter((item): item is ProblemItem => item.kind === 'problem').map(item => [item.id, item]));
const sourceModules = [dynamics, flow, position];
const isolatedCourse: CourseConfig = {
  slug: 'ipe-format-check', code: 'MS3105', title: 'IPE', subtitle: '', domain: 'example.test', sourceLanguage: 'id', analysisFormat: 'general',
  modules: applyEngineeringFormats(sourceModules),
  translations: { en: applyEngineeringFormatTranslations({ modules: { 'ipe-dynamics': dynamicsEn, 'ipe-flow': flowEn, 'ipe-position': positionEn } }) },
};

// Mathematical data transcribed independently from the seven source statements
// and their tables. Compare both languages against the same quantities/units;
// prose edits may vary, but added data must not change or invent values.
const expectedAddedData: Record<string, string[]> = {
  '2025-uts2-q1': [
    T`\rho=870\ \mathrm{kg/m^3}`, T`\mu=0.059\ \mathrm{Pa\,s}`,
    'C_d', 'd/D', 'Re_D', '10^4', '10^5', '10^6', '10^7',
  ],
  '2025-uas-q5': [
    T`D=300\ \mathrm{mm}=0.300\ \mathrm m`, T`d=180\ \mathrm{mm}=0.180\ \mathrm m`, T`h=100\ \mathrm{mm}=0.100\ \mathrm m`,
    T`\rho_m=13600\ \mathrm{kg/m^3}`, T`\rho_f=900\ \mathrm{kg/m^3}`, 'C_d', 'd/D', 'Re=10^4', '10^7', T`\mu`,
  ],
  '2024-uts2-q3': [
    T`D=100\ \mathrm{mm}=0.100\ \mathrm m`, T`\rho_w=1000\ \mathrm{kg/m^3}`, T`\rho_m=13600\ \mathrm{kg/m^3}`,
    T`\mu=8.62\times10^{-3}\ \mathrm{Pa\,s}`, T`g=10\ \mathrm{m/s^2}`, T`h_m=5\ \mathrm{mm}=0.005\ \mathrm m`,
    T`v_{\max}=2v_{\mathrm{avg}}`, T`v_{\max}=1.23v_{\mathrm{avg}}`,
  ],
  '2024-uas-q4': [
    T`D=90\ \mathrm{mm}=0.090\ \mathrm m`, T`d_o=30\ \mathrm{mm}=0.030\ \mathrm m`, 'C_d=0.65', 'C_c=0.67',
    T`\Delta P=0.3\ \mathrm{bar}=30000\ \mathrm{Pa}`, T`\rho=1000\ \mathrm{kg/m^3}`,
  ],
  '2023-uts2-q1': [
    T`\rho_w=1000\ \mathrm{kg/m^3}`, T`\rho_m=13600\ \mathrm{kg/m^3}`, T`25^\circ\mathrm C`,
    T`\mu=9.53\times10^{-3}\ \mathrm{Pa\,s}`, 'd/D=0.2', 'C_d=[0.600,0.595,0.594,0.594]', 'Re=[10^4,10^5,10^6,10^7]',
  ],
  '2023-uas-q1': [
    T`D_A=80\ \mathrm{mm}=0.080\ \mathrm m`, T`D_B=20\ \mathrm{mm}=0.020\ \mathrm m`,
    T`\rho=950\ \mathrm{kg/m^3}`, T`\rho_m=13600\ \mathrm{kg/m^3}`, T`h=50\ \mathrm{mm}=0.050\ \mathrm m`, 'C_d=0.97',
  ],
  '2024-uts1-q4': [
    T`M=0.05\ \mathrm{kg}`, T`A=0.001\ \mathrm{m^2}`, T`C=0.2\ \mathrm{J/(kg\,{}^\circ C)}`,
    T`U_a=0.2\ \mathrm{W/(m^2\,{}^\circ C)}`, T`U_w=1.0\ \mathrm{W/(m^2\,{}^\circ C)}`,
    T`20^\circ\mathrm C`, T`100^\circ\mathrm C`, 't=0', T`t=60\ \mathrm s`, T`\tau=MC/(UA)`,
  ],
};

test('IPE uses its general measurement layout and never applies the thermal-course format', () => {
  assert.equal(course.analysisFormat, 'general');
  assert.deepEqual([...measurementDetailProblemIds].sort(), [...measurementIds].sort());
  for (const locale of ['id', 'en'] as const) {
    const localized = resolveCourseLocale(course, locale).course;
    assert.equal(localized.analysisFormat, 'general');
    for (const problem of problemMap(localized).values()) {
      assert.notEqual(problem.analysisFormat ?? localized.analysisFormat, 'thermal-fluid', `${problem.id}.${locale}: IPE is an instrumentation course`);
    }
  }
  const actual = problemMap(course);
  for (const id of measurementIds) {
    const problem = actual.get(id)!;
    assert.equal(problem.analysisFormat, undefined, `${id}: must inherit the general IPE layout`);
    assert.ok(problem.known && problem.asked && problem.given?.length && problem.assumptions?.length, `${id}: incomplete measurement data or model`);
    assert.ok(problem.simulation, `${id}: missing schematic`);
  }
  for (const id of mechanicsIds) assert.equal(actual.get(id)?.analysisFormat, 'mechanics', id);
  assert.notEqual(actual.get('2024-uas-q3')?.analysisFormat, 'mechanics', 'Do not infer a new seismic transfer function from the problem title.');
});

test('the general IPE renderer keeps source data, targets, assumptions, diagrams, and analysis visible in both languages', () => {
  const descriptor = Object.getOwnPropertyDescriptor(globalThis, 'navigator');
  try {
    for (const locale of ['id', 'en'] as const) {
      Object.defineProperty(globalThis, 'navigator', { configurable: true, value: { languages: [locale], language: locale } });
      const localized = resolveCourseLocale(course, locale).course;
      const problems = problemMap(localized);
      for (const id of measurementIds) {
        const problem = problems.get(id)!;
        const html = renderToStaticMarkup(createElement(LanguageProvider, null,
          createElement(ProblemView, { courseSlug: 'ipe', courseAnalysisFormat: localized.analysisFormat, problem })));
        const headings = [...html.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/g)].map(match => match[1]);
        for (const expected of locale === 'id' ? ['Soal', 'Data dan model', 'Analisis'] : ['Problem', 'Data and model', 'Analysis']) {
          assert.ok(headings.includes(expected), `${id}.${locale}: missing ${expected}`);
        }
        for (const forbidden of ['KNOWN', 'FIND', 'SCHEMATIC', 'GIVEN DATA', 'ENGINEERING MODELS (assumptions)', 'ANALYSIS']) {
          assert.ok(!headings.includes(forbidden), `${id}.${locale}: unexpected thermal-course heading ${forbidden}`);
        }
        const rendered = (content: string, className?: string) => renderToStaticMarkup(createElement(MathMarkdown, { content, className }));
        const source = problem.sourceDetails;
        if (source?.originalStatus === 'verified') {
          assert.match(html, /data-question-copy="verbatim"/);
          const original = source.originalFormat === 'markdown'
            ? rendered(source.original)
            : renderToStaticMarkup(createElement('span', null, source.original)).slice(6, -7);
          assert.ok(html.includes(original), `${id}.${locale}: verified exam wording disappeared`);
        } else {
          assert.ok(html.includes(rendered(problem.statement)), `${id}.${locale}: labeled question summary disappeared`);
        }
        for (const given of problem.given ?? []) assert.ok(html.includes(rendered(given, 'min-w-0 text-sm')), `${id}.${locale}: given data disappeared`);
        assert.ok(html.includes(rendered(problem.asked!, 'text-sm')), `${id}.${locale}: target disappeared`);
        for (const assumption of problem.assumptions ?? []) assert.ok(html.includes(rendered(assumption, 'text-sm')), `${id}.${locale}: model assumption disappeared`);
        assert.ok(html.includes(`data-ai-anchor="ipe:${id}:simulation:${problem.simulation!.id}"`), `${id}.${locale}: diagram unavailable`);
        assert.match(html, /data-reading-section="analysis"/);
      }
    }
  } finally {
    if (descriptor) Object.defineProperty(globalThis, 'navigator', descriptor);
    else Reflect.deleteProperty(globalThis, 'navigator');
  }
});

test('additional given data match the source quantities exactly in Indonesian and English', () => {
  const source = new Map(sourceModules.flatMap(module => module.items).filter((item): item is ProblemItem => item.kind === 'problem').map(item => [item.id, item]));
  for (const locale of ['id', 'en'] as const) {
    const localized = problemMap(resolveCourseLocale(isolatedCourse, locale).course);
    for (const id of measurementIds) {
      const additions = localized.get(id)!.given!.slice(source.get(id)!.given?.length ?? 0);
      const quantities = additions.flatMap(value => [...value.matchAll(/\$([^$]+)\$/g)].map(match => match[1]));
      assert.deepEqual(quantities, expectedAddedData[id], `${id}.${locale}: source values, units, or missing-data notation changed`);
    }
  }
});

test('format helpers retain original data, assumptions, calculations, figures, and source evidence', () => {
  const once = applyEngineeringFormats(sourceModules);
  assert.deepEqual(applyEngineeringFormats(once), once, 'Repeated assembly must not append duplicate sections.');
  sourceModules.forEach((module, mi) => module.items.forEach((item, ii) => {
    const result = once[mi].items[ii];
    if (item.kind !== 'problem' || result.kind !== 'problem') return;
    assert.deepEqual(result.given?.slice(0, item.given?.length ?? 0) ?? [], item.given ?? [], `${item.id}: original givens`);
    assert.deepEqual(result.assumptions?.slice(0, item.assumptions?.length ?? 0) ?? [], item.assumptions ?? [], `${item.id}: original assumptions`);
    const promotedStep = item.id === '2023-uas-q4' ? 5 : item.id === '2025-uts2-q4' ? 6 : undefined;
    if (promotedStep === undefined) {
      assert.equal(result.steps, item.steps, `${item.id}: equations or detailed solution changed`);
      assert.equal(result.simulations, item.simulations);
    } else {
      item.steps.forEach((step, index) => {
        if (index !== promotedStep) assert.equal(result.steps[index], step);
        else {
          const { simulation, ...analysis } = step;
          assert.deepEqual(result.steps[index], analysis, `${item.id}: moved FBD changed its analysis`);
          const { title: _sourceTitle, ...sourceFigure } = simulation!;
          const { title: _setupTitle, ...setupFigure } = result.simulations!.at(-1)!;
          assert.deepEqual(setupFigure, sourceFigure, `${item.id}: source FBD data or caption changed`);
        }
      });
    }
    assert.equal(result.statement, item.statement);
    assert.equal(result.finalAnswer, item.finalAnswer);
    assert.equal(result.sourceDetails, item.sourceDetails);
    assert.equal(result.simulation, item.simulation);
    if (![...measurementIds, ...mechanicsIds].includes(item.id)) assert.equal(result, item, `${item.id}: unrelated question changed`);
  }));
});

test('all four mechanics FBDs appear in the setup before analysis, with unique retained visual identities', () => {
  const expected = [
    ['2023-uas-q4', '2023-uas-q4-step-6-visual', 'accelerometer'],
    ['2025-uts2-q4', '2025-uts2-q4-step-7-visual', 'strain'],
    ['2025-uts1-q3', '2025-uts1-q3-visual', 'frequency'],
    ['2025-uas-q6', '2025-uas-q6-visual', 'accelerometer'],
  ] as const;
  const descriptor = Object.getOwnPropertyDescriptor(globalThis, 'navigator');
  try {
    for (const locale of ['id', 'en'] as const) {
      Object.defineProperty(globalThis, 'navigator', { configurable: true, value: { languages: [locale], language: locale } });
      const localized = problemMap(resolveCourseLocale(course, locale).course);
      for (const [problemId, visualId, kind] of expected) {
        const problem = localized.get(problemId)!;
        const setup = [...(problem.simulation ? [problem.simulation] : []), ...(problem.simulations ?? [])];
        const fbd = setup.find(spec => spec.id === visualId);
        assert.equal(fbd?.data?.visualKind, kind, `${problemId}.${locale}: physical FBD must be available before any analysis step`);
        const allFigures = [...setup, ...problem.steps.flatMap(step => step.simulation ? [step.simulation] : [])];
        assert.equal(allFigures.filter(spec => spec.id === visualId).length, 1, `${problemId}: FBD identity duplicated`);
        const html = renderToStaticMarkup(createElement(LanguageProvider, null,
          createElement(ProblemView, { courseSlug: 'ipe', problem })));
        const setupStart = html.indexOf('data-reading-section="setup"');
        const fbdStart = html.indexOf(`data-ai-anchor="ipe:${problemId}:simulation:${visualId}"`);
        const analysisStart = html.indexOf('data-reading-section="analysis"');
        // Closed Radix panels omit their content, so the actual figure anchor
        // also proves that the mechanics setup exposes this FBD immediately.
        assert.ok(setupStart >= 0 && fbdStart > setupStart && analysisStart > fbdStart,
          `${problemId}.${locale}: FBD missing from the open setup before analysis`);
        if (visualId.includes('-step-')) assert.match(fbd!.title, locale === 'id' ? /^Bagian \(c\): FBD/ : /^Part \(c\):/);
      }
    }
  } finally {
    if (descriptor) Object.defineProperty(globalThis, 'navigator', descriptor);
    else Reflect.deleteProperty(globalThis, 'navigator');
  }
});

test('new engineering sections translate fully and all added mathematical labels parse', () => {
  assert.deepEqual(applyEngineeringFormatTranslations(isolatedCourse.translations!.en!), isolatedCourse.translations!.en!, 'Repeated translation assembly must not duplicate or restore a moved figure.');
  const translated = resolveCourseLocale(isolatedCourse, 'en');
  assert.deepEqual(translated.missingItemIds, []);
  assert.deepEqual(translated.partiallyTranslatedItemIds, []);
  const english = problemMap(translated.course), indonesian = problemMap(isolatedCourse);
  for (const id of measurementIds) {
    assert.notEqual(english.get(id)!.known, indonesian.get(id)!.known);
    assert.notEqual(english.get(id)!.asked, indonesian.get(id)!.asked);
    assert.equal(english.get(id)!.given!.length, indonesian.get(id)!.given!.length);
    assert.equal(english.get(id)!.assumptions!.length, indonesian.get(id)!.assumptions!.length);
    for (const problem of [english.get(id)!, indonesian.get(id)!]) {
      for (const value of [problem.known!, problem.asked!, ...problem.given!, ...problem.assumptions!]) {
        for (const match of value.matchAll(/\$([^$]+)\$/g)) assert.doesNotThrow(() => katex.renderToString(match[1], { throwOnError: true, strict: 'ignore' }), `${id}: ${match[0]}`);
      }
    }
  }
});
