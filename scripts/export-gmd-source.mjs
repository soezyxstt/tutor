import { build } from 'esbuild';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const temporary = await mkdtemp(join(tmpdir(), 'gmd-source-'));
try {
  const output = join(temporary, 'course.mjs');
  await build({ stdin: { contents: "export { course } from './apps/gmd/src/content/course'; export { getScene } from './apps/gmd/src/simulations/scenes';", resolveDir: resolve('.'), loader: 'ts' }, outfile: output, bundle: true, format: 'esm', platform: 'node', packages: 'external' });
  const { course, getScene } = await import(pathToFileURL(output).href);
  const { translations, ...source } = course;
  const visualTitles = {};
  const visit = (value) => {
    if (!value || typeof value !== 'object') return;
    if (value.type === 'gmd-mechanics' && value.data?.scene) {
      const scene = getScene(value.data.scene, value.data);
      if (value.title === scene.title[0]) visualTitles[scene.title[0]] = scene.title[1];
    }
    for (const child of Object.values(value)) visit(child);
  };
  visit(source.modules);
  await writeFile(process.argv[2], JSON.stringify({ ...source, visualTitles, reviewedTranslation: translations?.en }, null, 2));
} finally {
  await rm(temporary, { recursive: true, force: true });
}
