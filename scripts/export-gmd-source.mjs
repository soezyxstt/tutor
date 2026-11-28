import { build } from 'esbuild';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const temporary = await mkdtemp(join(tmpdir(), 'gmd-source-'));
try {
  const output = join(temporary, 'course.mjs');
  await build({ entryPoints: [resolve('apps/gmd/src/content/course.ts')], outfile: output, bundle: true, format: 'esm', platform: 'node', packages: 'external' });
  const { course } = await import(pathToFileURL(output).href);
  const { translations, ...source } = course;
  await writeFile(process.argv[2], JSON.stringify(source, null, 2));
} finally {
  await rm(temporary, { recursive: true, force: true });
}
