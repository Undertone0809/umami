import { readFileSync, writeFileSync } from 'node:fs';

const commit = process.env.RELEASE_SHA || process.env.VERCEL_GIT_COMMIT_SHA;
if (process.env.VERCEL && /^[a-f0-9]{40}$/.test(commit)) {
  const { version } = JSON.parse(readFileSync('package.json', 'utf8'));
  const release_notes = 'Use the dedicated PostgreSQL connection pool for analytics.';
  writeFileSync('public/version.json', JSON.stringify({ version, commit, release_notes }));
}
