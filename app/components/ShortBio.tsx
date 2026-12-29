'use client';

import { useState } from 'react';

/** The one short bio, shown on /bio and /speaking. Edit it here only. */
export const SHORT_BIO =
  "Ben Stewart is VP of Engineering at Skyscanner, based in Glasgow. He writes field reports at benstewart.ai about leading engineering teams through AI: what's working, what's breaking and what the data says, in plain English. He started his career writing SQL in 2006.";

/** The short bio in a ruled box, with Copy, Download photo and any extra links after them. */
export function ShortBio({ children }: { children?: React.ReactNode }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SHORT_BIO);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Clipboard blocked: the bio is on the page to select by hand.
    }
  };
  return (
    <div>
      <p className="short-bio">{SHORT_BIO}</p>
      <div className="mt-4 flex flex-wrap gap-2.5">
        <button type="button" onClick={copy} className="btn btn-ink">
          {copied ? 'Copied' : 'Copy short bio'}
        </button>
        <a href="/images/ben-stewart-2.jpg" download className="btn">Download photo</a>
        {children}
      </div>
      <span className="sr-only" aria-live="polite">{copied ? 'Short bio copied to the clipboard' : ''}</span>
    </div>
  );
}
