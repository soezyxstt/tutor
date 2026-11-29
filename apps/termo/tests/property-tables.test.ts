import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import katex from 'katex';
import { course } from '../src/content/course';
import { mockExams as originalExams } from '../src/content/mock-exams';
import data from '../src/content/mock-values.json';
import { checkReferenceTables } from '../../../scripts/validate-reference-tables.mjs';
import { resolveCourseLocale } from '../../../packages/core/src/i18n/course-localization';
import { eligibleReferenceTables } from '../../../packages/core/src/content/reference-table-model';
import { MathMarkdown } from '../../../packages/core/src/content/math-markdown';
import { mockExamSignature } from '../../../packages/core/src/mock/mock-attempt';
import type { ReferenceTableUse } from '@tutor/core';

const tables = course.referenceTables!;
const table = (id: string) => {
  const found = tables.find(entry => entry.id === id);
  assert.ok(found, id); return found;
};
const row = (tableId: string, rowId: string) => {
  const found = table(tableId).rows.find(entry => entry.id === rowId);
  assert.ok(found, tableId + '/' + rowId); return found.values;
};
const item = (id: string) => {
  const found = course.modules.flatMap(module=>module.items).find(entry=>entry.id===id);
  assert.ok(found,id); return found;
};
const step = (itemId: string, stepId: string) => {
  const found = item(itemId);
  assert.equal(found.kind,'problem');
  if(found.kind!=='problem') throw new Error(itemId);
  const selected = found.steps.find(entry=>entry.id===stepId);
  assert.ok(selected,stepId); return selected;
};
const near = (actual: number, expected: number, tolerance: number, label: string) =>
  assert.ok(Math.abs(actual-expected)<=tolerance, label+': '+actual+' ≠ '+expected);
function visitUses(value: unknown, action: (uses: ReferenceTableUse[])=>void) {
  if(Array.isArray(value)) for(const entry of value) visitUses(entry,action);
  else if(value && typeof value==='object') {
    for(const [key,entry] of Object.entries(value)) {
      if(key==='referenceTables') action(entry as ReferenceTableUse[]);
      else visitUses(entry,action);
    }
  }
}
function strings(value: unknown): string[] {
  if(typeof value==='string') return [value];
  if(Array.isArray(value)) return value.flatMap(strings);
  return value && typeof value==='object' ? Object.values(value).flatMap(strings) : [];
}

test('Thermodynamics tables have precise sources, valid cells, and broad contextual coverage', () => {
  assert.deepEqual(checkReferenceTables(course),[]);
  assert.ok(tables.length>=20);
  assert.ok(tables.some(entry=>entry.presentation==='sheet'));
  assert.ok(tables.some(entry=>entry.presentation==='inline'));
  const items=course.modules.flatMap(module=>module.items);
  const uses=(value:unknown)=>{let count=0;visitUses(value,entries=>count+=entries.length);return count;};
  assert.ok(items.filter(entry=>entry.kind==='material'&&uses(entry)>0).length>=10);
  assert.ok(items.filter(entry=>entry.kind==='problem'&&!entry.id.includes('-mock-')&&uses(entry)>0).length>=20);
  assert.ok(course.mockExams!.flatMap(exam=>exam.questions).filter(question=>uses(question)>0).length>=13);
  for(const source of tables.flatMap(entry=>entry.sources)) {
    if(source.url.includes('drive.google.com')) assert.ok(source.pages?.length,source.url);
  }
  visitUses(course.modules,uses=>{
    for(const use of uses) for(const highlight of use.highlights??[]) {
      for(const column of highlight.columnIds) assert.notEqual(row(use.tableId,highlight.rowId)[column],'—');
    }
  });
});

test('bilingual table labels and captions preserve values, highlights, and existing mock identity', () => {
  const english=resolveCourseLocale(course,'en');
  assert.deepEqual(english.missingReferenceTableIds,[]);
  assert.deepEqual(english.missingItemIds,[]);
  assert.deepEqual(english.missingMockExamIds,[]);
  for(const [index,source] of tables.entries()) {
    const localized=english.course.referenceTables![index];
    assert.deepEqual(localized.rows.map(entry=>entry.values),source.rows.map(entry=>entry.values));
    assert.deepEqual(localized.columns.map(entry=>entry.unit),source.columns.map(entry=>entry.unit));
    assert.deepEqual(localized.sources.map(entry=>[entry.url,entry.pages]),source.sources.map(entry=>[entry.url,entry.pages]));
  }
  const getHighlights=(value:unknown)=>{const out:unknown[]=[];visitUses(value,uses=>out.push(...uses.map(use=>[use.tableId,use.highlights])));return out;};
  assert.deepEqual(getHighlights(english.course.modules),getHighlights(course.modules));
  assert.deepEqual(getHighlights(english.course.mockExams),getHighlights(course.mockExams));
  assert.deepEqual(course.mockExams!.map(mockExamSignature),originalExams.map(mockExamSignature));
  assert.deepEqual(course.mockExams!.flatMap(exam=>exam.questions.map(q=>q.prompt)),
    originalExams.flatMap(exam=>exam.questions.map(q=>q.prompt)));
});

test('only neutral general source excerpts are available in an active mock', () => {
  const allowed=eligibleReferenceTables(tables,true);
  assert.deepEqual(allowed.map(entry=>entry.id).sort(),[
    'termo-moran-a2','termo-moran-a4','termo-moran-a20-air','termo-moran-a21','termo-moran-a25',
  ].sort());
  assert.ok(allowed.every(entry=>entry.provenance==='source-excerpt'));
  assert.ok(!allowed.some(entry=>entry.id.includes('mock')||entry.id==='termo-mixture-entropy'||entry.id==='termo-r134a-lecture'));
});

test('real A-2/A-4 excerpts preserve scales and reproduce the two lecture examples', () => {
  const low=row('termo-moran-a4','p1-200'),high=row('termo-moran-a4','p1-240');
  assert.equal(low.v,'0.2060');assert.equal(high.v,'0.2275');
  const interpolated=+low.v+(215-(+low.T))/(+high.T-(+low.T))*(+high.v-(+low.v));
  near(interpolated,0.2140625,1e-12,'A-4 volume at 215°C');
  const saturated=row('termo-moran-a2','t100');
  assert.equal(saturated.vf,'0.0010435');
  near(.1*(+saturated.vf)+.9*(+saturated.vg),1.50580435,1e-10,'A-2 quality-weighted volume');
  for(const entry of table('termo-moran-a4').rows) {
    const v=entry.values;
    near(+v.h-(+v.u),+v.p*1000*(+v.v),.2,'h=u+pv '+entry.id);
  }
  const material=item('termo-m03-material');
  const highlights=material.referenceTables!.find(use=>use.tableId==='termo-moran-a4')!.highlights!;
  assert.deepEqual(highlights,[{rowId:'p1-200',columnIds:['p','T','v']},{rowId:'p1-240',columnIds:['p','T','v']}]);
  assert.deepEqual(table('termo-moran-a2').sources[0].pages,[14]);
  assert.deepEqual(table('termo-moran-a4').sources[0].pages,[6,12]);
});

test('source entropy interpolation and Shomate interpolation highlight both actual bounds', () => {
  const low=row('termo-mixture-entropy','t510'),high=row('termo-mixture-entropy','t520');
  assert.equal(high.o2,'221.812');
  const T=510+(233.42-(+low.F))/(+high.F-(+low.F))*10;
  near(T,517.560975609756,1e-9,'source entropy interpolation');
  const review=step('termo-2024-up4-q2','s3').referenceTables!.find(use=>use.tableId==='termo-mixture-entropy')!;
  assert.deepEqual(review.highlights!.filter(entry=>entry.columnIds.includes('F')).map(entry=>entry.rowId),['t510','t520']);
  const sum=(id:string)=>{
    const values=row('termo-nist-sensible-high',id);
    return 2*(+values.co2)+3*(+values.h2o)+13.16*(+values.n2);
  };
  const target=1453088.532;
  assert.ok(sum('t2400')<target && sum('t2500')>target);
  const Tlinear=2400+(target-sum('t2400'))/(sum('t2500')-sum('t2400'))*100;
  near(Tlinear,2413.983686,.03,'NIST linear interpolation versus the existing direct root');
  const highReview=step('termo-mock-up4-q4','termo-mock-up4-q4-s2').referenceTables![0];
  assert.deepEqual(highReview.highlights,[
    {rowId:'t2400',columnIds:['T','co2','h2o','n2']},
    {rowId:'t2500',columnIds:['T','co2','h2o','n2']},
  ]);
  for(const [T,source] of Object.entries(data.up4q4.table)) {
    const value=row('termo-nist-sensible-high','t'+T);
    assert.equal(value.co2,source.CO2.toFixed(3));assert.equal(value.h2o,source.H2O.toFixed(3));assert.equal(value.n2,source.N2.toFixed(3));
  }
});

test('model tables keep existing values and separate refrigerant/combustion references', () => {
  assert.equal(row('termo-r134a-lecture','s1').h,'242.54');
  assert.equal(row('termo-refrigerants-ashrae','r134a-g').h,'118.633');
  assert.equal(row('termo-r134a-mock-cycle','s1').h,data.up3q4.s1.H.toFixed(4));
  assert.equal(row('termo-r134a-mock-valve','exit').h,data.up1q1.exit.H.toFixed(4));
  assert.match(table('termo-r134a-mock-cycle').notes!.join(' '),/IIR/);
  assert.match(table('termo-refrigerants-ashrae').notes!.join(' '),/ASHRAE/);
  assert.equal(row('termo-moran-a25','ch4').hf,'-74850');
  assert.equal(row('termo-nist-formation','ch4').hf,'-74873.1');
  assert.equal(row('termo-moist-air-saturation','t30-if97').psat,'4.2467');
  assert.equal(row('termo-moist-air-saturation','t30-heos').psat,'4.24697');
  assert.equal(row('termo-air-model-check','historical-1').T,'400');
  assert.equal(row('termo-if97-mock','t150-f').v,(1/data.up1q3.sat150[0].D).toFixed(7));
});

test('all new table text and worked table-reading math render without lost commands', () => {
  const decode=(text:string)=>text.replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#x27;/g,"'");
  const normalize=(text:string)=>text.trim().replace(/\s+/g,' ');
  let equations=0;
  for(const localized of [course,resolveCourseLocale(course,'en').course]) {
    const copy:string[]=strings(localized.referenceTables);
    visitUses(localized.modules,uses=>copy.push(...uses.flatMap(use=>use.caption?[use.caption]:[])));
    visitUses(localized.mockExams,uses=>copy.push(...uses.flatMap(use=>use.caption?[use.caption]:[])));
    const material=localized.modules.flatMap(module=>module.items).find(entry=>entry.id==='termo-m03-material')!;
    if(material.kind==='material') copy.push(...strings(material.derivations?.find(entry=>entry.id.endsWith('-read-table'))));
    for(const value of new Set(copy)) {
      assert.doesNotMatch(value,/[\u0000-\u0009\u000b-\u001f]/);
      const expressions=[...value.matchAll(/\$\$([\s\S]*?)\$\$|\$([^$\n]*?)\$/g)].map(match=>match[1]??match[2]);
      let prose=value.replace(/\$\$[\s\S]*?\$\$|\$[^$\n]*?\$/g,'');
      assert.doesNotMatch(prose,/\$(?!\d)|\\(?:frac|mathrm|omega|theta|Delta|bar|circ|varepsilon|alpha|beta)\b/);
      for(const latex of expressions) {
        assert.doesNotThrow(()=>katex.renderToString(latex,{throwOnError:true,strict:'error'}),latex);equations++;
        assert.doesNotMatch(latex,/(?<![A-Za-z\\])(?:mathrm|frac|omega|theta|varepsilon|alpha|beta|circ|infty)(?![A-Za-z])/);
      }
      const html=renderToStaticMarkup(createElement(MathMarkdown,{content:value}));
      assert.doesNotMatch(html,/class="katex-error"/);
      const rendered=[...html.matchAll(/<annotation encoding="application\/x-tex">([\s\S]*?)<\/annotation>/g)].map(match=>normalize(decode(match[1])));
      assert.deepEqual(rendered,expressions.map(normalize),value);
    }
  }
  assert.ok(equations>100);
});
