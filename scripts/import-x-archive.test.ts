import { describe, expect, it } from 'vitest';
import { parseArchive, toNotes } from './import-x-archive.mjs';

// Shapes follow X's archive format; the text is made up for the test only.
const item = (over: Record<string, unknown>) => ({
  tweet: {
    id_str: '1',
    created_at: 'Mon Dec 01 10:00:00 +0000 2025',
    full_text: 'Test note one',
    entities: { urls: [] },
    ...over,
  },
});

describe('import-x-archive', () => {
  it('reads the archive file format', () => {
    const src = 'window.YTD.tweets.part0 = [' + JSON.stringify(item({})) + ']';
    const [parsed] = parseArchive(src);
    expect(parsed.tweet.full_text).toBe('Test note one');
  });

  it('keeps own posts and self-replies, drops reposts, replies to others and bare links', () => {
    const notes = toNotes([
      item({ id_str: '1' }),
      item({ id_str: '2', full_text: 'RT @someone: not mine' }),
      item({ id_str: '3', full_text: '@someone a reply', in_reply_to_screen_name: 'someone' }),
      item({ id_str: '4', full_text: '@benstewart__ thread part two', in_reply_to_screen_name: 'benstewart__', created_at: 'Tue Dec 02 10:00:00 +0000 2025' }),
      item({ id_str: '5', full_text: 'https://t.co/abc', entities: { urls: [{ url: 'https://t.co/abc', expanded_url: 'https://example.com' }] } }),
    ]);
    expect(notes.map((n: { id: string }) => n.id)).toEqual(['4', '1']);
    expect(notes[0].text).toBe('thread part two');
  });

  it('expands t.co links, drops media links and decodes entities', () => {
    const [note] = toNotes([
      item({
        full_text: 'Read this &amp; that https://t.co/a https://t.co/m',
        entities: { urls: [{ url: 'https://t.co/a', expanded_url: 'https://example.com/a' }] },
        extended_entities: { media: [{ url: 'https://t.co/m' }] },
      }),
    ]);
    expect(note.text).toBe('Read this & that https://example.com/a');
    expect(note.date).toBe('2025-12-01T10:00:00.000Z');
  });
});
