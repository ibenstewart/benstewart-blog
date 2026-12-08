/** F: a deep, text-safe colour per chapter (all pass 4.5:1 on white). */
export const INK: Record<string, string> = {
  people: '#1D4ED8',
  words: '#C42E18',
  breaks: '#9A5800',
  ai: '#0B7A56',
  self: '#A8326A',
};
export const inkVars = (id: string) => ({ '--c': INK[id] ?? '#0f6e4c' }) as React.CSSProperties;
