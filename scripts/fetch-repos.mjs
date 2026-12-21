/**
 * Manual, local-only refresh of the committed repo snapshot.
 *
 *   npm run fetch:repos        # uses GITHUB_TOKEN if set (see .env.example)
 *
 * This is intentionally NOT part of `npm run build`: Vercel builds must
 * never depend on the GitHub API (rate limits, network, auth), so the app
 * ships the committed fallback in src/data/repos.generated.json plus the
 * hand-written project copy in src/data/projects.ts. Run this script
 * locally, review the diff, and commit the updated snapshot.
 *
 * On any failure (rate limit, network, auth) the existing snapshot is
 * left untouched and the script exits 0 as long as a fallback exists.
 */
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const outPath = fileURLToPath(new URL('../src/data/repos.generated.json', import.meta.url));
const owner = process.env.GITHUB_OWNER || 'vaishnavi0624';
const token = process.env.GITHUB_TOKEN?.trim();

async function main() {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'vaishnavi-jadhav-portfolio fetch:repos',
    'X-GitHub-Api-Version': '2022-11-28',
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const url = `https://api.github.com/users/${owner}/repos?type=owner&per_page=100&sort=updated`;
  const res = await fetch(url, { headers });
  if (!res.ok) {
    throw new Error(`GitHub API ${res.status} ${res.statusText} for ${owner} (rate-limited or GITHUB_TOKEN invalid?)`);
  }

  const repos = (await res.json()).map((r) => ({
    name: r.name,
    fullName: r.full_name,
    htmlUrl: r.html_url,
    description: r.description ?? null,
    homepage: r.homepage || null,
    language: r.language ?? null,
    topics: r.topics ?? [],
    stars: r.stargazers_count,
    forks: r.forks_count,
    fork: r.fork,
    archived: r.archived,
    defaultBranch: r.default_branch,
    pushedAt: r.pushed_at,
    updatedAt: r.updated_at,
  }));

  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, `${JSON.stringify(repos, null, 2)}\n`);
  console.log(`fetch:repos — wrote ${repos.length} repos for "${owner}" to src/data/repos.generated.json`);
}

main().catch((err) => {
  if (existsSync(outPath)) {
    console.warn(`fetch:repos — ${err.message}`);
    console.warn('fetch:repos — keeping the committed fallback src/data/repos.generated.json unchanged.');
    return;
  }
  console.error(`fetch:repos — ${err.message}`);
  console.error('fetch:repos — no fallback snapshot exists, failing.');
  process.exit(1);
});
