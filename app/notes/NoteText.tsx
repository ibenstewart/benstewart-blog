/** A note's text with its links made clickable. Text only: nothing from the note is rendered as HTML. */
export function NoteText({ text }: { text: string }) {
  const parts = text.split(/(https?:\/\/[^\s]+)/g);
  return (
    <p className="text">
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <a key={i} href={part} className="text-link" rel="noopener noreferrer nofollow" target="_blank">
            {part.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
          </a>
        ) : (
          part
        )
      )}
    </p>
  );
}
