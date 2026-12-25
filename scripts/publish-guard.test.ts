import { describe, expect, it } from 'vitest';
import { approvedSlugs, unapprovedPublishes, visibility } from './publish-guard.mjs';

const post = (draft: boolean) =>
  `export const metadata = {\n  title: "T",\n  date: "2026-12-15",\n${draft ? '  draft: true,\n' : ''}};\n\nBody.`;

const files = (entries: Record<string, boolean>) =>
  visibility(new Map(Object.entries(entries).map(([slug, draft]) => [slug, post(draft)])));

describe('publish guard', () => {
  it('lets a draft stay a draft, and edits to published entries through', () => {
    const before = files({ hidden: true, live: false });
    const after = files({ hidden: true, live: false });
    expect(unapprovedPublishes(before, after, ['Edit both entries'])).toEqual([]);
  });

  it('lets a new entry in when it arrives as a draft', () => {
    expect(unapprovedPublishes(files({}), files({ fresh: true }), ['Add draft'])).toEqual([]);
  });

  it('fails when a draft loses draft: true without a Publish line', () => {
    expect(unapprovedPublishes(files({ hidden: true }), files({ hidden: false }), ['Tidy metadata'])).toEqual([
      'hidden',
    ]);
  });

  it('fails when a new entry arrives already published', () => {
    expect(unapprovedPublishes(files({}), files({ fresh: false }), ['Add entry'])).toEqual(['fresh']);
  });

  it('passes a publish when any commit in the range names the slug', () => {
    const messages = ['Polish', 'Publish You Shall Not Pass\n\nPublish: hidden\n\nCo-Authored-By: x'];
    expect(unapprovedPublishes(files({ hidden: true }), files({ hidden: false }), messages)).toEqual([]);
  });

  it('only counts the slug that is named', () => {
    const before = files({ a: true, b: true });
    const after = files({ a: false, b: false });
    expect(unapprovedPublishes(before, after, ['Publish: a'])).toEqual(['b']);
  });

  it('reads Publish lines only at the start of a line', () => {
    expect([...approvedSlugs(['We should Publish: a later', 'publish: B\nPublish: c'])].sort()).toEqual(['b', 'c']);
  });

  it('needs the slug on the same line as Publish:', () => {
    expect([...approvedSlugs(['Publish:\nmy-entry'])]).toEqual([]);
  });
});
