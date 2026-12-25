#!/usr/bin/env node

/**
 * The publish guard. Fails when a range of commits makes an entry visible
 * (removes `draft: true`, or adds a post without it) unless one of the
 * commits in the range carries a `Publish: <slug>` line in its message.
 *
 * Hidden entries stay hidden until Ben says "publish"; the line is how a
 * commit records that he did. It stops accidents (a metadata rewrite that
 * drops the draft line), not a deliberate override.
 *
 * Run: node scripts/publish-guard.mjs [base] [head]
 *   base defaults to $PUBLISH_GUARD_BASE, then origin/main
 *   head defaults to $PUBLISH_GUARD_HEAD, then HEAD
 * An all-zero base (a brand-new branch) compares against head's first parent.
 */

import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { isDraft } from '../lib/mdx-parsing.mjs';

const POSTS_PREFIX = 'app/posts/';
const ZERO_SHA = /^0+$/;

/**
 * Slug to visibility for one commit: 'draft' or 'published'. Posts are the
 * folders under app/posts that hold a page.mdx.
 * `files` maps slug to the raw page.mdx.
 */
export function visibility(files) {
  const result = new Map();
  for (const [slug, content] of files) {
    result.set(slug, isDraft(content) ? 'draft' : 'published');
  }
  return result;
}

/** Slugs named on `Publish: <slug>` lines (several per message allowed). */
export function approvedSlugs(messages) {
  const slugs = new Set();
  for (const message of messages) {
    for (const match of message.matchAll(/^Publish:[ \t]*([a-z0-9-]+)[ \t]*$/gim)) {
      slugs.add(match[1].toLowerCase());
    }
  }
  return slugs;
}

/**
 * The entries that become visible between `before` and `after` (maps from
 * visibility()) without a matching Publish line. Returns slugs, sorted.
 */
export function unapprovedPublishes(before, after, messages) {
  const approved = approvedSlugs(messages);
  const newlyVisible = [...after]
    .filter(([slug, state]) => state === 'published' && before.get(slug) !== 'published')
    .map(([slug]) => slug);
  return newlyVisible.filter((slug) => !approved.has(slug)).sort();
}

function git(args) {
  return execFileSync('git', args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
}

function postsAt(ref) {
  const files = new Map();
  const listing = git(['ls-tree', '-r', '--name-only', ref, '--', POSTS_PREFIX]);
  for (const path of listing.split('\n')) {
    const match = path.match(/^app\/posts\/([^/]+)\/page\.mdx$/);
    if (match) files.set(match[1], git(['show', `${ref}:${path}`]));
  }
  return files;
}

function main() {
  const head = process.argv[3] || process.env.PUBLISH_GUARD_HEAD || 'HEAD';
  let base = process.argv[2] || process.env.PUBLISH_GUARD_BASE || 'origin/main';
  if (ZERO_SHA.test(base)) base = `${head}^`;

  try {
    git(['rev-parse', '--verify', '--quiet', `${base}^{commit}`]);
  } catch {
    console.error(`publish-guard: can't find the base commit ${base}. Fetch it (fetch-depth: 0 in CI) and try again.`);
    process.exit(1);
  }

  const before = visibility(postsAt(base));
  const after = visibility(postsAt(head));
  const messages = git(['log', '--format=%B%x00', `${base}..${head}`]).split('\0');
  const missing = unapprovedPublishes(before, after, messages);

  if (missing.length === 0) {
    console.log('publish-guard: no entry goes public without a Publish line');
    return;
  }
  for (const slug of missing) {
    console.error(`  FAIL  ${slug} becomes visible, but no commit says "Publish: ${slug}"`);
  }
  console.error(
    '\nHidden entries go public only when Ben says publish. If he has, add a "Publish: <slug>" line to the commit message.' +
      ' If not, put draft: true back.'
  );
  process.exit(1);
}

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];
if (isMain) main();
