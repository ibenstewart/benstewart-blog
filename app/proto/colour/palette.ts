/** C: one saturated colour per chapter, with the text colour that passes on it. */
export const FIELD: Record<string, { bg: string; fg: string; tint: string }> = {
  people: { bg: '#1D4ED8', fg: '#ffffff', tint: '#e8eefc' },
  words: { bg: '#E5432A', fg: '#ffffff', tint: '#fdecea' },
  breaks: { bg: '#FFB000', fg: '#1a1306', tint: '#fff4d6' },
  ai: { bg: '#0B7A56', fg: '#ffffff', tint: '#e4f3ed' },
  self: { bg: '#F2C4D8', fg: '#2a1020', tint: '#fbeef4' },
};
