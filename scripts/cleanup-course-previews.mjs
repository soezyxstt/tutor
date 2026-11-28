import { existsSync, readdirSync, readFileSync, appendFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const previewPattern = /^tutor-([a-z0-9]+(?:-[a-z0-9]+)*)-pr-([1-9]\d*)$/;
const reservedSuffix = /-pr-\d+$/;

export function prNumber(value) {
  const n = String(value ?? '');
  if (!/^[1-9]\d*$/.test(n) || !Number.isSafeInteger(Number(n))) throw new Error('Invalid PR number');
  return Number(n);
}

export function previewName(slug, number) {
  if (!slugPattern.test(slug) || reservedSuffix.test(slug)) throw new Error('Invalid preview course slug');
  return 'tutor-' + slug + '-pr-' + prNumber(number);
}

export function mergedLocalPR(pr, repo) {
  return pr?.merged === true && pr.head?.repo?.full_name === repo &&
    pr.base?.repo?.full_name === repo && ['main', 'staging'].includes(pr.base.ref);
}

// Only names derived from real course directories are eligible for deletion.
// Also exclude any exact production name, even if a historical slug collides.
export function candidates(workerNames, courses, number) {
  const known = new Set(courses);
  return [...new Set(workerNames)].flatMap(name => {
    if (typeof name !== 'string') return [];
    const match = previewPattern.exec(name);
    if (!match || !known.has(match[1]) || known.has(name.slice(6)) || reservedSuffix.test(match[1])) return [];
    const pr = prNumber(match[2]);
    if (number !== undefined && pr !== number) return [];
    return [{ slug: match[1], pr }];
  });
}

export async function planPreviews({ workers, courses, previewCourses, number, getPR, repo }) {
  const entries = candidates(workers, courses, number);
  // Include preview-enabled courses on merge even if their Worker has not
  // appeared in the API yet. Cleanup shares the deployment concurrency group.
  if (number !== undefined) {
    for (const slug of previewCourses) {
      if (courses.includes(slug) && !reservedSuffix.test(slug) && !courses.includes(slug + '-pr-' + number)) entries.push({ slug, pr: number });
    }
  }
  const unique = new Map(entries.map(entry => [previewName(entry.slug, entry.pr), entry]));
  const checks = new Map();
  const result = [];
  for (const entry of unique.values()) {
    if (!checks.has(entry.pr)) checks.set(entry.pr, mergedLocalPR(await getPR(entry.pr), repo));
    if (checks.get(entry.pr)) result.push(entry);
  }
  return result;
}

export async function cleanPreview({ slug, number, courses, repo, getPR, listWorkers, listDomains, deleteWorker }) {
  number = prNumber(number);
  const name = previewName(slug, number);
  if (!courses.includes(slug) || courses.includes(slug + '-pr-' + number)) throw new Error('Unrecognized or protected course Worker: ' + name);
  if (!mergedLocalPR(await getPR(number), repo)) return 'not-merged';
  if (!(await listWorkers()).includes(name)) return 'absent';
  if ((await listDomains(name)).length) throw new Error('Preview has custom domains; preserving ' + name);
  await deleteWorker(name);
  if ((await listWorkers()).includes(name)) throw new Error('Worker still exists after cleanup: ' + name);
  return 'removed';
}

function inventory() {
  const courses = readdirSync('apps', { withFileTypes: true })
    .filter(entry => entry.isDirectory() && slugPattern.test(entry.name) && existsSync(resolve('apps', entry.name, 'wrangler.jsonc')))
    .map(entry => entry.name);
  const previewCourses = courses.filter(slug => {
    const path = resolve('.github/workflows', 'deploy-' + slug + '.yml');
    return existsSync(path) && readFileSync(path, 'utf8').includes('scripts/prepare-course-preview.mjs');
  });
  return { courses, previewCourses };
}

async function jsonRequest(url, token, method = 'GET', cloudflare = false) {
  const response = await fetch(url, {
    method,
    headers: { Authorization: 'Bearer ' + token, Accept: 'application/json' },
    signal: AbortSignal.timeout(20000),
  });
  const raw = await response.text();
  const body = raw ? JSON.parse(raw) : null;
  if (!response.ok || (cloudflare && body && body.success !== true)) {
    throw new Error('API request failed: ' + method + ' ' + response.status);
  }
  return cloudflare ? body?.result : body;
}

async function main() {
  const { GITHUB_REPOSITORY: repo, GH_TOKEN: githubToken, CLOUDFLARE_ACCOUNT_ID: account, CLOUDFLARE_API_TOKEN: cloudflareToken } = process.env;
  if (repo !== 'soezyxstt/tutor' || !githubToken || !account || !cloudflareToken) throw new Error('Required repository credentials are unavailable');
  const api = 'https://api.cloudflare.com/client/v4/accounts/' + encodeURIComponent(account) + '/workers';
  const getPR = number => jsonRequest('https://api.github.com/repos/' + repo + '/pulls/' + prNumber(number), githubToken);
  const listWorkers = async () => {
    const result = await jsonRequest(api + '/scripts', cloudflareToken, 'GET', true);
    if (!Array.isArray(result)) throw new Error('Invalid Worker list');
    return result.map(worker => worker.id);
  };
  const listDomains = async name => {
    const result = await jsonRequest(api + '/domains?service=' + encodeURIComponent(name), cloudflareToken, 'GET', true);
    if (!Array.isArray(result)) throw new Error('Invalid custom domain list');
    return result;
  };
  // Intentionally omit force: Cloudflare must refuse referenced Workers.
  const deleteWorker = name => jsonRequest(api + '/scripts/' + encodeURIComponent(name), cloudflareToken, 'DELETE', true);
  const { courses, previewCourses } = inventory();
  const [mode, slug, rawNumber] = process.argv.slice(2);
  if (mode === 'plan') {
    const number = process.env.PR_NUMBER ? prNumber(process.env.PR_NUMBER) : undefined;
    const entries = await planPreviews({ workers: await listWorkers(), courses, previewCourses, number, getPR, repo });
    appendFileSync(process.env.GITHUB_OUTPUT, 'matrix=' + JSON.stringify({ include: entries }) + '\n');
    appendFileSync(process.env.GITHUB_OUTPUT, 'count=' + entries.length + '\n');
    console.log('Eligible preview Workers: ' + entries.length);
  } else if (mode === 'clean') {
    const result = await cleanPreview({ slug, number: rawNumber, courses, repo, getPR, listWorkers, listDomains, deleteWorker });
    console.log(previewName(slug, rawNumber) + ': ' + result);
  } else {
    throw new Error('Expected plan or clean mode');
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await main();
