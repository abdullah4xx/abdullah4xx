/**
 * The built site must work at any mount point: a preview proxy, a GitHub Pages
 * project path, or a domain root. Astro emits root-absolute asset URLs, so after
 * the build we rewrite them relative to each page's own depth.
 */
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const dist = path.resolve('dist');

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(full)));
    else if (entry.name.endsWith('.html')) files.push(full);
  }
  return files;
}

const files = await walk(dist);
let rewritten = 0;

for (const file of files) {
  const rel = path.relative(dist, path.dirname(file));
  const depth = rel ? rel.split(path.sep).filter(Boolean).length : 0;
  const prefix = '../'.repeat(depth);
  const html = await readFile(file, 'utf8');
  const next = html.replace(/(\s(?:href|src)=")\/(?!\/)/g, `$1${prefix}`);
  if (next !== html) {
    await writeFile(file, next);
    rewritten += 1;
  }
}

console.log(`relativize: ${rewritten}/${files.length} page(s) rewritten`);
