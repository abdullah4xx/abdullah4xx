/**
 * Pulls the public repositories that are not already featured on the site
 * and writes them to src/data/github-projects.json.
 *
 * The build runs this first, so the "More from the workshop" block is always
 * current. If GitHub is unreachable, the previously committed snapshot is kept
 * and the build keeps going.
 */
import { readFile, writeFile } from 'node:fs/promises';

const OWNER = 'abdullah4xx';
const OUT = new URL('../src/data/github-projects.json', import.meta.url);
const CURATED = new Set([
  'computer-use-mcp',
  'GlassTodo',
  'Wird',
  'Gitdesk',
  'cloudlink',
  'lab',
]);
const PROFILE_REPO = OWNER;

const headers = {
  accept: 'application/vnd.github+json',
  'user-agent': `${OWNER}-portfolio-build`,
};
if (process.env.GITHUB_TOKEN) {
  headers.authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
}

async function fetchAll() {
  const all = [];
  for (let page = 1; page <= 3; page += 1) {
    const url = `https://api.github.com/users/${OWNER}/repos?per_page=100&page=${page}&sort=pushed&direction=desc`;
    const res = await fetch(url, { headers });
    if (!res.ok) throw new Error(`GitHub API ${res.status}`);
    const batch = await res.json();
    if (!Array.isArray(batch)) throw new Error('unexpected payload');
    all.push(...batch);
    if (batch.length < 100) break;
  }
  return all;
}

async function main() {
  const all = await fetchAll();
  const own = all.filter((repo) => !repo.fork);

  const repos = own
    .filter((repo) => repo.name !== PROFILE_REPO && !CURATED.has(repo.name))
    .map((repo) => ({
      name: repo.name,
      description: (repo.description ?? '').replace(/\s+/g, ' ').trim(),
      url: repo.html_url,
      homepage: repo.homepage || '',
      language: repo.language ?? '',
      stars: repo.stargazers_count ?? 0,
      pushedAt: (repo.pushed_at ?? '').slice(0, 10),
    }))
    .filter((repo) => repo.pushedAt)
    .sort((a, b) => b.pushedAt.localeCompare(a.pushedAt));

  const payload = {
    syncedAt: new Date().toISOString(),
    owner: OWNER,
    total: own.length,
    repos,
  };

  await writeFile(OUT, `${JSON.stringify(payload, null, 2)}\n`, 'utf8');
  console.log(`synced ${repos.length} repositories (${own.length} public, ${all.length} total)`);
}

try {
  await main();
} catch (error) {
  let previous = null;
  try {
    previous = JSON.parse(await readFile(OUT, 'utf8'));
  } catch {
    /* no snapshot yet */
  }
  console.warn(`project sync skipped: ${error.message}`);
  if (!previous) {
    await writeFile(
      OUT,
      `${JSON.stringify({ syncedAt: new Date().toISOString(), owner: OWNER, total: 0, repos: [] }, null, 2)}\n`,
      'utf8',
    );
  }
}
