/**
 * Shared MDX/JSX text-extraction helpers used by both lib/posts.ts (the
 * runtime posts index) and scripts/validate-posts.mjs (the merge-gating
 * validator). Kept as plain ESM (rather than .ts) so the validator script
 * can run directly under Node without a build step; lib/posts.ts imports it
 * via tsconfig's `allowJs`.
 *
 * These are intentionally simple regex/brace-counting helpers, not a real
 * MDX/JSX parser - they're good enough for our fixed set of metadata and
 * component shapes, but they are not a general-purpose parser.
 */

/** Un-escapes `\"` and `\'` back to plain quote characters. */
export function unescapeQuotes(value) {
  return value.replace(/\\(['"])/g, '$1');
}

/**
 * Strips fenced code blocks (```...```) from content, replacing each with a
 * single space. Used before running heading/word-count checks so text inside
 * code samples (e.g. a `# comment` in a snippet) isn't mistaken for real
 * document structure.
 */
export function stripFencedCodeBlocks(content) {
  return content.replace(/```[\s\S]*?```/g, ' ');
}

/**
 * Where the `export const metadata = {...}` block is: from `export` to just
 * past its closing brace and the `;` after it, if there is one. Braces inside
 * quoted strings don't count, so a `}` in a title doesn't end the block early.
 * Null when there's no metadata export.
 */
function metadataBounds(content) {
  const start = content.indexOf('export const metadata');
  if (start === -1) return null;
  const braceStart = content.indexOf('{', start);
  if (braceStart === -1) return null;

  let depth = 0;
  let quote = null;
  for (let i = braceStart; i < content.length; i++) {
    const ch = content[i];
    if (quote) {
      if (ch === '\\') i++;
      else if (ch === quote) quote = null;
    } else if (ch === '"' || ch === "'" || ch === '`') quote = ch;
    else if (ch === '{') depth++;
    else if (ch === '}' && --depth === 0) return { start, end: content[i + 1] === ';' ? i + 2 : i + 1 };
  }
  return null;
}

/** The raw metadata export, `export const metadata = {...};`, or null. */
export function extractMetadataBlock(content) {
  const bounds = metadataBounds(content);
  return bounds && content.slice(bounds.start, bounds.end);
}

/** The index just past the metadata export, or -1 when there isn't one. */
export function findMetadataBlockEnd(content) {
  return metadataBounds(content)?.end ?? -1;
}

/** The `date: "YYYY-MM-DD"` in a metadata block, or null. */
export function matchDate(block) {
  return block.match(/\bdate:\s*["'](\d{4}-\d{2}-\d{2})["']/)?.[1] ?? null;
}

/** Body words: the metadata export, fenced code and JSX tags left out. */
export function countWords(content) {
  let body = content;
  const block = extractMetadataBlock(content);
  if (block) body = body.replace(block, '');
  body = stripFencedCodeBlocks(body).replace(/<[^>]+>/g, ' ');
  return body.split(/\s+/).filter(Boolean).length;
}

/** Reading time at 230 words a minute, rounded, never under 1. */
export function readingMinutes(words) {
  return Math.max(1, Math.round(words / 230));
}

/**
 * True when the post's metadata export sets `draft: true`. Drafts build and
 * stay reachable by URL, but every listing, feed and sitemap skips them.
 */
export function isDraft(content) {
  const block = extractMetadataBlock(content);
  return block !== null && /\bdraft:\s*true\b/.test(block);
}

/**
 * Extracts a `key: "value"` or `key: 'value'` pair from a metadata-style
 * object literal, escape-aware (handles `\"` / `\'` inside the value).
 */
export function matchQuoted(content, key) {
  const double = content.match(new RegExp(`${key}:\\s*"((?:[^"\\\\]|\\\\.)*)"`));
  if (double) return unescapeQuotes(double[1]);
  const single = content.match(new RegExp(`${key}:\\s*'((?:[^'\\\\]|\\\\.)*)'`));
  if (single) return unescapeQuotes(single[1]);
  return null;
}

/**
 * Extracts a `prop="value"` attribute (double-quoted, with escaped-quote
 * support) from the first `<tag ...>` occurrence in content.
 */
export function matchQuotedProp(content, tag, prop) {
  const tagMatch = content.match(new RegExp(`<${tag}[^>]*>`));
  if (!tagMatch) return null;
  return matchQuotedPropInTag(tagMatch[0], prop);
}

/**
 * Extracts a `prop="value"` attribute (double-quoted, with escaped-quote
 * support) from an already-extracted JSX tag source string, e.g. the result
 * of matching `<PostHeader ... />`.
 */
export function matchQuotedPropInTag(tagSource, prop) {
  const propMatch = tagSource.match(new RegExp(`\\b${prop}\\s*=\\s*"((?:[^"\\\\]|\\\\.)*)"`));
  return propMatch ? unescapeQuotes(propMatch[1]) : null;
}
