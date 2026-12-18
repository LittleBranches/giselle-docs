#!/usr/bin/env node
/**
 * sync-docs.mjs
 *
 * Copies each sibling repository's docs/ folder into .synced-docs/<name>
 * before `docusaurus start` and `docusaurus build`.
 *
 * Why a copy: the site's bundler renders no page of a docs folder that lives
 * outside the site folder (every such page fails with "Cannot read properties
 * of undefined (reading 'id')"), and a symlink does not help because it is
 * followed back to the outside path. A copy inside the site folder builds.
 *
 * .synced-docs/ is ignored by git, so no sibling repository's text is ever
 * committed here.
 */
import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// The sibling docs are private until the checks before going public are done.
// Refuse to copy them on Vercel, so a deploy can never carry them.
if (process.env.VERCEL) {
  console.error('sync-docs: refusing to copy private docs on Vercel. Build locally until the public-release checks are done.');
  process.exit(1);
}

const siteDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SIBLINGS = ['giselle-mui', 'giselle-sections-sdk', 'giselle-ui'];
const target = join(siteDir, '.synced-docs');
// The folder that holds the sibling repositories. Next to this site by default;
// set DOCS_SIBLINGS_DIR when running from a git worktree.
const siblingsDir = process.env.DOCS_SIBLINGS_DIR ?? join(siteDir, '..');

rmSync(target, { recursive: true, force: true });
mkdirSync(target, { recursive: true });

let missing = 0;
for (const name of SIBLINGS) {
  const source = join(siblingsDir, name, 'docs');
  if (!existsSync(source)) {
    console.error(`sync-docs: ${source} not found. Clone ${name} next to this site, or set DOCS_SIBLINGS_DIR.`);
    missing += 1;
    continue;
  }
  cpSync(source, join(target, name), { recursive: true });
  console.log(`sync-docs: copied ${name}/docs`);
}
process.exit(missing > 0 ? 1 : 0);
