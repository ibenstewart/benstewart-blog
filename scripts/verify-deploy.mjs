#!/usr/bin/env node

/**
 * Checks a live deploy after a push to main. Waits until the site reports
 * the expected commit at /version.txt, then checks that the home page,
 * /posts, the feed, both sitemaps and every published entry answer 200,
 * and that no hidden entry shows up in /posts, the feed or the sitemaps.
 *
 * Run: node scripts/verify-deploy.mjs [origin] [sha]
 *   origin defaults to https://www.benstewart.ai
 *   sha (optional) is the commit to wait for; without it, no waiting
 * Env: VERIFY_TIMEOUT_MS (default 15 minutes) for the wait.
 */

import { readdir, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { isDraft } from '../lib/mdx-parsing.mjs';

const POSTS_DIR = fileURLToPath(new URL('../app/posts', import.meta.url));
const LISTINGS = ['/', '/posts', '/feed.xml', '/sitemap.xml', '/sitemap.md'];

/** Hidden slugs linked from a listing's body (a link to foo-bar is not a link to foo). */
function leakedDrafts(body, drafts) {
  return drafts.filter((slug) => new RegExp(`/posts/${slug}(?![a-z0-9-])`).test(body));
}

async function posts() {
  const published = [];
  const drafts = [];
  for (const entry of await readdir(POSTS_DIR, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    let content;
    try {
      content = await readFile(`${POSTS_DIR}/${entry.name}/page.mdx`, 'utf8');
    } catch {
      continue;
    }
    (isDraft(content) ? drafts : published).push(entry.name);
  }
  return { published, drafts };
}

async function get(url) {
  const res = await fetch(url, { headers: { 'cache-control': 'no-cache' }, redirect: 'follow' });
  return { status: res.status, body: await res.text() };
}

async function waitForCommit(origin, sha, timeoutMs) {
  const deadline = Date.now() + timeoutMs;
  let seen = '';
  while (Date.now() < deadline) {
    try {
      const { status, body } = await get(`${origin}/version.txt?t=${Date.now()}`);
      seen = body.trim();
      if (status === 200 && seen === sha) return;
    } catch {
      // Network blip: try again.
    }
    await new Promise((r) => setTimeout(r, 20_000));
  }
  throw new Error(`the site still reports ${seen || 'nothing'} at /version.txt, not ${sha}`);
}

async function main() {
  const origin = (process.argv[2] || 'https://www.benstewart.ai').replace(/\/$/, '');
  const sha = process.argv[3];
  const timeoutMs = Number(process.env.VERIFY_TIMEOUT_MS || 15 * 60_000);
  const failures = [];

  if (sha) {
    console.log(`Waiting for ${origin} to serve ${sha.slice(0, 7)}...`);
    await waitForCommit(origin, sha, timeoutMs);
  }

  const { published, drafts } = await posts();
  for (const path of LISTINGS) {
    const { status, body } = await get(origin + path);
    if (status !== 200) failures.push(`${path} answered ${status}`);
    for (const slug of leakedDrafts(body, drafts)) failures.push(`hidden entry ${slug} is listed on ${path}`);
  }
  for (const slug of published) {
    const { status, body } = await get(`${origin}/posts/${slug}`);
    if (status !== 200) failures.push(`/posts/${slug} answered ${status}`);
    else if (!/<h1[\s>]/.test(body)) failures.push(`/posts/${slug} has no heading`);
  }

  if (failures.length > 0) {
    for (const failure of failures) console.error(`  FAIL  ${failure}`);
    console.error(`\n${failures.length} problem(s) on ${origin}. Roll back in Vercel, then fix forward.`);
    process.exit(1);
  }
  console.log(`${origin}: ${LISTINGS.length} listings and ${published.length} entries OK, ${drafts.length} hidden entries stay hidden`);
}

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];
if (isMain) {
  main().catch((err) => {
    console.error(`verify-deploy: ${err.message}`);
    process.exit(1);
  });
}
