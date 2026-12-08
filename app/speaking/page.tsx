import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMetadata } from '@/lib/site';
import { ShortBio } from '@/app/components/ShortBio';

const speakingDescription = 'Talks by Ben Stewart on leading engineering teams through AI: the guardrail as a price, what level a task deserves, and sustainable pace.';

export const metadata: Metadata = pageMetadata({
  title: 'Speaking on AI and engineering leadership',
  description: speakingDescription,
  path: '/speaking',
});

// ============================================
// ADD YOUR CONTENT HERE
/** Talks ready to give. `minutes` is the shortest and longest version; `slug` is the entry it comes from, if any. */
const talks: { title: string; abstract: string; formats: string[]; minutes: [number, number]; slug: string | null }[] = [
  {
    title: 'Distribute capability, centralise the guardrail',
    abstract: "Let anyone add capability and hold the line in one place. Most of the guardrails I've built are gates. This is the case for making the guardrail a price instead, and for the places where a gate is still the right call.",
    formats: ['Keynote', 'Podcast'],
    minutes: [30, 45],
    slug: null,
  },
  {
    title: 'What level does this task deserve?',
    abstract: 'Two questions I ask before I hand anything to AI: what does it cost if the output is wrong, and can I check what comes back? Score the task and leave the person out of it.',
    formats: ['Talk', 'Workshop', 'Podcast'],
    minutes: [25, 40],
    slug: 'what-level-does-this-task-deserve',
  },
  {
    title: 'Sustainable pace just got faster',
    abstract: "Speed won, so why are teams using AI more tired than before? Most of them kept the old process and put AI on top of it, which means doing everything twice. The fix is substitution, and it starts with deciding what to stop.",
    formats: ['Talk', 'Panel', 'Podcast'],
    minutes: [30, 30],
    slug: 'sustainable',
  },
];

/** YouTube embeds that play on the page. */
const videos: { videoId: string; title: string; event: string; date: string }[] = [
  { videoId: 'Y938vr126C4', title: 'Tech Leaders Forum', event: 'Tech Leaders Forum, Edinburgh (CreateFuture)', date: 'March 2025' },
];

/** External links. Each list shows up as its own section once it has something in it. */
const podcasts: { title: string; show: string; url: string; date: string }[] = [
  // { title: 'Episode Title', show: 'Podcast Name', url: 'https://...', date: 'Month YYYY' },
];

const articles: { title: string; publication: string; url: string; date: string }[] = [
  // { title: 'Article Title', publication: 'Publication Name', url: 'https://...', date: 'Month YYYY' },
];

const formats = ['Podcasts', 'Conference talks', 'Panels', 'Leadership offsites'];

function LinkList({ items }: { items: { title: string; where: string; url: string; date: string }[] }) {
  return (
    <ul role="list" className="entry-list mt-4">
      {items.map((it) => (
        <li key={it.url}>
          <a href={it.url} target="_blank" rel="noopener noreferrer">
            {it.title}
            <span className="block text-[0.9375rem] font-normal text-grey">{it.where}, {it.date}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function SpeakingPage() {
  return (
    <div className="col-full">
      <div className="wrap">
        <header className="page-head">
          <p className="label">Talks</p>
          <h1 className="display">What I talk about.</h1>
          <p className="intro">
            I talk to engineering and product leaders about what AI is actually doing to the way teams work. I&apos;ll do {formats.slice(0, -1).join(', ').toLowerCase()} and {formats.at(-1)!.toLowerCase()}.
          </p>
        </header>

        <section aria-labelledby="talks-title" className="mt-20">
          <h2 id="talks-title" className="display section-title">Three talks, ready to go</h2>
          <ol role="list" className="mt-2">
            {talks.map((t) => (
              <li key={t.title} className="grid grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-x-10 gap-y-3 border-b border-rule py-8 cards:grid-cols-1">
                <h3 className="display text-[clamp(1.75rem,3vw,2.25rem)] leading-[1]">{t.title}</h3>
                <div>
                  <p className="text-[1.0625rem] leading-[1.6] text-body">{t.abstract}</p>
                  <p className="mt-3 text-[0.9375rem] font-semibold text-grey">
                    {t.formats.join(', ')}. {t.minutes[0] === t.minutes[1] ? `${t.minutes[0]} minutes` : `${t.minutes[0]} to ${t.minutes[1]} minutes`}.
                  </p>
                  <p className="mt-3 text-[0.9375rem]">
                    {t.slug ? (
                      <Link href={`/posts/${t.slug}`} className="text-link font-semibold">Read the entry first</Link>
                    ) : (
                      <span className="text-grey">New material, not written up yet.</span>
                    )}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="booking" aria-labelledby="booking-title" className="mt-20 scroll-mt-6 border-l-[10px] border-cone bg-pale px-8 py-8 mob:px-6">
          <h2 id="booking-title" className="display text-[clamp(2rem,4vw,3rem)] leading-[0.95]">Hosting a podcast or running an event?</h2>
          <p className="mt-4 max-w-[52ch] text-[1.1875rem] leading-[1.55]">
            Email <a href="mailto:ben@benstewart.ai?subject=Speaking%20or%20podcast" className="text-link font-bold">ben@benstewart.ai</a> with the date, who&apos;ll be there and the format, and I&apos;ll tell you if I can do it.
          </p>
        </section>

        {videos.length > 0 && (
          <section aria-labelledby="film-title" className="mt-20">
            <h2 id="film-title" className="display section-title">See one first</h2>
            <div className="mt-8 grid gap-8">
              {videos.map((v) => (
                <figure key={v.videoId} className="grid grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] items-end gap-8 tab:grid-cols-1">
                  <div className="aspect-video overflow-hidden border-4 border-ink bg-ink">
                    <iframe
                      className="h-full w-full"
                      src={`https://www.youtube-nocookie.com/embed/${v.videoId}`}
                      title={v.title}
                      loading="lazy"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allow="clipboard-write; encrypted-media; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                  <figcaption>
                    <span className="label block">{v.date}</span>
                    <span className="display mt-2 block text-[2rem] leading-[1]">{v.title}</span>
                    <span className="mt-2 block text-[1.0625rem] text-grey">{v.event}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {podcasts.length > 0 && (
          <section aria-labelledby="podcasts-title" className="mt-20">
            <h2 id="podcasts-title" className="display section-title">Podcasts</h2>
            <LinkList items={podcasts.map((p) => ({ title: p.title, where: p.show, url: p.url, date: p.date }))} />
          </section>
        )}

        {articles.length > 0 && (
          <section aria-labelledby="articles-title" className="mt-20">
            <h2 id="articles-title" className="display section-title">Written elsewhere</h2>
            <LinkList items={articles.map((a) => ({ title: a.title, where: a.publication, url: a.url, date: a.date }))} />
          </section>
        )}

        <section aria-labelledby="organisers-title" className="mt-20 max-w-[760px]">
          <h2 id="organisers-title" className="display section-title">For organisers</h2>
          <div className="mt-6">
            <ShortBio>
              <Link href="/bio" className="btn">Full bio</Link>
            </ShortBio>
          </div>
        </section>
      </div>
    </div>
  );
}
