#!/usr/bin/env node
/**
 * Turns an X (Twitter) archive into data/notes.json for the /notes page.
 *
 *   npm run import-x -- path/to/tweets.js
 *
 * Get the archive from X: Settings > Your account > Download an archive of
 * your data. Unzip it; the file is data/tweets.js inside. Only your own posts
 * are kept: reposts, replies to other people and posts that are only a link
 * are dropped. t.co links are expanded and the trailing media link is
 * removed. Nothing is fetched from X and nothing is written by hand: every
 * note is a post you made, word for word.
 */
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

export const HANDLE = 'benstewart__';

/** The archive is JavaScript (`window.YTD.tweets.part0 = [...]`); the JSON starts at the first `[`. */
export function parseArchive(source) {
  const start = source.indexOf('[');
  if (start === -1) throw new Error('No tweets found: is this the tweets.js file from the archive?');
  return JSON.parse(source.slice(start));
}

const decode = (s) => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'");

/** One archive item to a note, or null if it isn't one of yours to show. */
export function toNote(item, handle = HANDLE) {
  const t = item.tweet ?? item;
  const text0 = t.full_text ?? t.text ?? '';
  if (text0.startsWith('RT @')) return null;
  const replyTo = t.in_reply_to_screen_name;
  if (replyTo && replyTo.toLowerCase() !== handle.toLowerCase()) return null;
  if (replyTo && text0.trimStart().startsWith('@') && !text0.trimStart().toLowerCase().startsWith(`@${handle.toLowerCase()}`)) return null;

  let text = text0;
  for (const u of t.entities?.urls ?? []) {
    if (u.url) text = text.split(u.url).join(u.expanded_url ?? u.url);
  }
  for (const m of t.extended_entities?.media ?? t.entities?.media ?? []) {
    if (m.url) text = text.split(m.url).join('');
  }
  text = decode(text).replace(new RegExp(`^(@${handle}\\s+)+`, 'i'), '').trim();
  if (!text || /^https?:\/\/\S+$/.test(text)) return null;

  const date = new Date(t.created_at);
  if (Number.isNaN(date.getTime())) return null;
  return { id: String(t.id_str ?? t.id), date: date.toISOString(), text };
}

export function toNotes(items, handle = HANDLE) {
  return items
    .map((i) => toNote(i, handle))
    .filter(Boolean)
    .sort((a, b) => b.date.localeCompare(a.date));
}

async function main() {
  const file = process.argv[2];
  if (!file) {
    console.error('Usage: npm run import-x -- path/to/tweets.js');
    process.exit(1);
  }
  const notes = toNotes(parseArchive(await readFile(file, 'utf8')));
  const out = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'data', 'notes.json');
  await writeFile(out, JSON.stringify(notes, null, 2) + '\n');
  console.log(`Wrote ${notes.length} notes to data/notes.json`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  main();
}
