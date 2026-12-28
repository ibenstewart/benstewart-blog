import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMetadata } from '@/lib/site';
import { PostImage } from '@/app/components/PostImage';

/*
 * PROTOTYPE (28 Dec 2026): the hire-me page, for Ben to review on a preview.
 * Hidden on purpose until he says go: noindex, not in the nav, the sitemap or
 * llms.txt. Copy in [square brackets] is his to fill in.
 */
export const metadata: Metadata = {
  ...pageMetadata({
    title: 'Work with Ben Stewart: engineering leadership, permanent or fractional',
    description:
      'Engineering leader with 20 years in, most recently running a 250-engineer org through the AI transition. Looking for a permanent role or fractional work.',
    path: '/work',
    absolute: true,
  }),
  robots: { index: false, follow: false },
};

const EMAIL = 'ben@benstewart.ai';

type Entry = { slug: string; title: string };
type Problem = {
  id: string;
  problem: string;
  take: string;
  start: string;
  reading: Entry[];
  image?: { src: string; alt: string };
};

/**
 * The problems, in the words of the person hiring. `take` and `start` (the
 * first thing Ben would do) both come from the entries listed under each one.
 */
const PROBLEMS: Problem[] = [
  {
    id: 'faster',
    problem: 'Everyone has AI tools and nothing ships any faster.',
    take: "Writing code got a lot quicker, and it was rarely the slow part. Work sits waiting on decisions, on review and on someone knowing what good looks like, so more AI mostly gets you a bigger pile.",
    start: 'Follow a few real changes from idea to customer and time where each one sits. Wherever it sits longest is your bottleneck.',
    reading: [
      { slug: 'find-where-the-work-waits', title: 'Code was never the slow part' },
      { slug: 'sustainable', title: 'Sustainable pace just got faster' },
    ],
    image: {
      src: '/images/posts/find-where-the-work-waits-3.png',
      alt: 'A factory sends pull requests up a conveyor belt onto a huge heap, beside a tiny booth marked Review with one person in the doorway.',
    },
  },
  {
    id: 'trust',
    problem: 'Nobody agrees what AI should be trusted with.',
    take: "It doesn't matter who I talk to, they're worried they're behind on AI. Giving people a score for it doesn't help. I'd score the task instead, since the same person can let go completely on one job and need to stay close on the next.",
    start: 'Ask two questions about every task. What does it cost if the output is wrong? How can you verify what comes back?',
    reading: [
      { slug: 'what-level-does-this-task-deserve', title: 'What level does this task deserve?' },
      { slug: 'ralph-isnt-the-point', title: "Ralph isn't the point. The PRD is." },
    ],
    image: {
      src: '/images/work/trust.jpg',
      alt: 'A grinning robot takes wire cutters to a cartoon bomb on an office desk while three colleagues on the sofa react: one thumbs up, one covering their eyes, one bracing.',
    },
  },
  {
    id: 'gate',
    problem: 'Everyone has ideas and engineering is the queue.',
    take: "For 20 years a small group of engineers were the only people who could build anyone's ideas. I was one of them, and I liked it. That's changing, and engineering's next job is building the guardrails that mean anybody can ship.",
    start: 'Agree what only engineers should touch (infrastructure, databases and security), then build the guardrails for everything else.',
    reading: [{ slug: 'you-shall-not-pass', title: 'You shall not pass' }],
    image: {
      src: '/images/posts/you-shall-not-pass-8.png',
      alt: 'A builder fits guardrails to a wide arched gate as people carrying ideas walk through, while app icons and pop-ups tip into a skip labelled Feature bloat.',
    },
  },
  {
    id: 'managers',
    problem: 'Your managers are great engineers that nobody taught to manage.',
    take: "I joined Skyscanner to build manager culture and teams across several countries. New managers tend to find one style and lean on it 100% of the time, and it doesn't work.",
    start: "25/50/25. A quarter of the time you're their boss, half the time you're their peer and a quarter of the time you work for them.",
    reading: [
      { slug: 'the-basic-boss-formula', title: 'The basic boss formula' },
      { slug: 'waist', title: 'W.A.I.S.T. (Why Am I Still Talking)' },
      { slug: 'leadership-as-a-service', title: 'Leadership as a service' },
    ],
    image: {
      src: '/images/work/managers.jpg',
      alt: 'A nervous engineer in a hoodie wobbles on a unicycle on a high wire, juggling three hats, with a single traffic cone below instead of a safety net.',
    },
  },
  {
    id: 'watermelon',
    problem: 'Every status report is green and the project is on fire.',
    take: "That's a watermelon: green on the outside, red when you delve into it. People hide bad news when they think it'll make them look bad, so leaders have to go first and admit when something isn't going well.",
    start: "Say 'I don't know' out loud in your own status meeting instead of making something up, and see what everyone else owns up to.",
    reading: [
      { slug: 'leaders-dont-lie', title: "Leaders don't lie" },
      { slug: 'managing-up-up-down-down-left-right', title: 'Managing up, up, down, down, left, right' },
    ],
    image: {
      src: '/images/work/watermelon.jpg',
      alt: 'A boardroom applauds a shiny green watermelon on the table while the one person who can see the cut side stares at the fire inside it.',
    },
  },
  {
    id: 'incidents',
    problem: 'The same incidents keep coming back.',
    take: "If people are scared of the postmortem they'll hide things, and you'll keep having the same incidents over and over. A new template won't fix that if the meeting is really about finding someone to blame.",
    start: 'Have the manager take accountability, open the postmortem to anyone who wants to come, and ask questions instead of handing out answers.',
    reading: [
      { slug: 'practical-postmortems', title: 'Practical postmortems' },
      { slug: 'you-cant-hum-while-holding-your-nose', title: "You can't hum while holding your nose" },
    ],
    image: {
      src: '/images/work/incidents.jpg',
      alt: 'A cheerful worker wheels a server rack towards a cliff edge, past a knocked-over traffic cone, with a heap of smashed racks smoking below.',
    },
  },
];

/** Things built with AI, as proof the tools get used and not just talked about. */
const BUILT: Entry[] = [
  { slug: 'i-built-this-blog-with-claude-code', title: 'This site, built and run with Claude Code' },
  { slug: 'multi-agent-ai-strategy', title: 'Six AI agents that argue about a strategy before I commit to it' },
  { slug: 'the-three-pound-question', title: 'A £3 experiment on reactive versus proactive AI' },
];

export default function WorkPage() {
  const facts: [string, string][] = [
    ['20', 'years in engineering'],
    ['250', 'engineers in my last org'],
    // UK, US, Malaysia, China (Shenzhen) and Spain (Barcelona), per Ben 28 Dec 2026.
    ['5', 'countries I’ve run teams in'],
  ];

  return (
    <div className="col-full">
      <div className="wrap">
        <header className="page-head">
          <p className="label">Available for work</p>
          <h1 className="display">Call me when&hellip;</h1>
          <p className="intro">
            I&apos;m Ben. I&apos;ve been in engineering for 20 years, most recently as VP of Engineering at Skyscanner, running a 250-engineer org through the AI transition. I&apos;m looking for a permanent leadership role and I&apos;m open to fractional work too. If any of these six sound like your week, get in touch.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href={`mailto:${EMAIL}?subject=Working%20together`} className="btn btn-ink">Email me</a>
            <a href="#doors" className="text-link font-semibold">Permanent or fractional?</a>
          </div>
        </header>

        <PostImage
          src="/images/work/hero.jpg"
          alt="A bronze general on horseback in a rainy Glasgow square, traffic cone on his head, leaning down to answer a red telephone."
          maxWidth={1160}
          className="mt-12 w-full"
        />

        <dl className="mt-12 grid grid-cols-3 border-t-4 border-ink">
          {facts.map(([n, what]) => (
            <div key={what} className="flex flex-col-reverse gap-1 border-b border-rule py-5 pr-6">
              <dt className="text-[0.9375rem] text-grey">{what}</dt>
              <dd className="display text-[clamp(2.5rem,5vw,3.5rem)] leading-none text-cone-deep">{n}</dd>
            </div>
          ))}
        </dl>

        <section aria-labelledby="problems-title" className="mt-20">
          <h2 id="problems-title" className="display section-title">Six things I can help with</h2>
          <ol role="list" className="mt-2">
            {PROBLEMS.map((p, i) => (
              <li key={p.id} id={p.id} className="grid scroll-mt-6 grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-x-10 gap-y-4 border-b border-rule py-10 cards:grid-cols-1">
                <div>
                  <span className="label block text-grey">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="display mt-2 text-[clamp(1.75rem,3vw,2.375rem)] leading-[1]">{p.problem}</h3>
                  {p.image && (
                    <PostImage src={p.image.src} alt={p.image.alt} maxWidth={680} className="mt-6 w-full" />
                  )}
                </div>
                <div>
                  <p className="text-[1.1875rem] leading-[1.6] text-body">{p.take}</p>
                  <div className="mt-6 border-l-[6px] border-cone pl-5">
                    <p className="label">Where I&apos;d start</p>
                    <p className="mt-1.5 text-[1.1875rem] font-semibold leading-[1.5] text-ink">{p.start}</p>
                  </div>
                  <p className="label mt-6 text-grey">The longer version</p>
                  <ul role="list" className="mt-2 grid gap-1.5">
                    {p.reading.map((r) => (
                      <li key={r.slug}>
                        <Link href={`/posts/${r.slug}`} className="text-link font-semibold">{r.title}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="built-title" className="mt-20 max-w-[760px]">
          <h2 id="built-title" className="display section-title">I build with this stuff too</h2>
          <ul role="list" className="entry-list mt-4">
            {BUILT.map((b) => (
              <li key={b.slug}>
                <Link href={`/posts/${b.slug}`}>{b.title}</Link>
              </li>
            ))}
            <li>
              <Link href="/speaking">My talk at Tech Leaders Forum in Edinburgh, and three more ready to give</Link>
            </li>
          </ul>
        </section>

        <section id="doors" aria-labelledby="doors-title" className="mt-20 scroll-mt-6">
          <h2 id="doors-title" className="display section-title">Two ways to work together</h2>
          <div className="mt-8 grid grid-cols-2 gap-8 cards:grid-cols-1">
            <div className="border-l-[10px] border-ink bg-raise px-8 py-8 mob:px-6">
              <h3 className="display text-[clamp(2rem,4vw,2.75rem)] leading-[0.95]">A permanent role</h3>
              <p className="mt-4 text-[1.1875rem] leading-[1.55]">
                [What you&apos;re after: VP or head of engineering, the size of org, the kind of company.] Remote from Glasgow, and happy to travel.
              </p>
              <a href={`mailto:${EMAIL}?subject=A%20role`} className="btn btn-ink mt-6">Email me about a role</a>
            </div>
            <div className="border-l-[10px] border-cone bg-pale px-8 py-8 mob:px-6">
              <h3 className="display text-[clamp(2rem,4vw,2.75rem)] leading-[0.95]">Fractional</h3>
              <p className="mt-4 text-[1.1875rem] leading-[1.55]">
                [What a fractional engagement looks like: days a week, how long, and the kind of company it suits.]
              </p>
              <a href={`mailto:${EMAIL}?subject=Fractional%20work`} className="btn mt-6">Email me about fractional work</a>
            </div>
          </div>
        </section>

        <p className="mt-16 max-w-[60ch] text-[1.0625rem] leading-[1.6] text-grey">
          Want the longer version first? <Link href="/bio" className="text-link font-semibold">The route so far</Link> goes from writing SQL at Arnold Clark in 2006 to VP of Engineering at Skyscanner.
        </p>
      </div>
    </div>
  );
}
