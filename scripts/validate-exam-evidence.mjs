import { existsSync } from 'node:fs';
import { join } from 'node:path';

const nonempty = value => typeof value === 'string' && Boolean(value.trim());
const validPage = value => Number.isSafeInteger(value) && value > 0;
const publicImage = /^\/(?:[a-z\d_-]+\/)*[a-z\d_.-]+\.(?:svg|webp|png|jpe?g)$/i;

export function checkExamEvidence(course, appDir) {
  const issues = [];
  for (const item of course.modules.flatMap(module => module.items)) {
    if (item.kind !== 'problem') continue;
    const fail = message => issues.push(`${item.id}: ${message}`);
    for (const step of item.steps) for (const cited of step.formulaSources ?? []) {
      if (cited.sourceFormula === undefined) continue;
      if (!nonempty(cited.sourceFormula) || /(?<!\\)\$/.test(cited.sourceFormula)) {
        fail(`${step.id}: sourceFormula must contain raw TeX without unescaped dollar delimiters.`);
      }
      let citation;
      try { citation = new URL(cited.url); } catch {}
      if (citation?.protocol !== 'https:' || !nonempty(cited.label) || (cited.pages ?? []).some(page => !validPage(page))) {
        fail(`${step.id}: an inline source formula must have a valid source reference.`);
      }
    }
    const source = item.sourceDetails;
    // Legacy excerpts remain readable as summaries until an audit opts in.
    if (source?.originalStatus === 'verified' || item.examFacsimiles?.length || item.examFigures?.length) {
      let url;
      try { url = new URL(source?.url); } catch {}
      if (url?.protocol !== 'https:' || !nonempty(source?.file) || !source?.pages?.length || !source.pages.every(validPage)) {
        fail('Verified exam evidence needs a source link, file, and positive PDF page numbers.');
      }
    }
    for (const paper of source?.additionalPapers ?? []) {
      let url;
      try { url = new URL(paper.url); } catch {}
      if (url?.protocol !== 'https:' || !nonempty(paper.file) || !paper.pages?.length || !paper.pages.every(validPage)) {
        fail('Exam continuations need a source link, file and positive PDF page numbers.');
      }
    }
    if (source?.originalStatus === 'verified' && (!nonempty(source.original) || !['id', 'en'].includes(source.originalLanguage))) {
      fail('Verified exam text needs a complete transcription and its original language.');
    }
    if (item.examFacsimiles?.length && source?.originalStatus !== 'verified') {
      fail('An exam facsimile needs a verified accessible transcription.');
    }
    for (const image of [...(item.examFacsimiles ?? []), ...(item.examFigures ?? [])]) {
      if (!publicImage.test(image.src) || !existsSync(join(appDir, 'public', image.src.slice(1)))) {
        fail(`Exam image must be a safe path to a versioned course asset: ${image.src}.`);
      }
      if (!nonempty(image.alt) || !validPage(image.page) || !source?.pages?.includes(image.page)) {
        fail(`Exam image needs alternative text and an exact source page: ${image.src}.`);
      }
    }
  }
  return issues;
}
