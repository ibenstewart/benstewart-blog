import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMetadata } from '@/lib/site';
import { getAllPosts } from '@/lib/posts';
import { Cone } from '@/app/components/cone/Cone';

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
type Problem = { id: string; problem: string; take: string; quote?: { text: string; slug: string }; reading: Entry[] };

/**
 * The problems, in the words of the person hiring. `take` is how Ben goes at
 * it, drawn from the entries listed; `quote` is lifted from one of them.
 */
const PROBLEMS: Problem[] = [
  {
    id: 'faster',
    problem: 'Everyone has AI tools and nothing ships any faster.',
    take: "Code was rarely the slow part. Before anyone builds an AI software factory I'd find where the work actually waits (reviews, decisions, handoffs, approvals) and fix that first. Then I'd look at what the team can stop doing, so AI replaces work rather than piling on top of it.",
    quote: { text: "Speed up a bit of the system that isn't the bottleneck and nothing extra comes out the end.", slug: 'find-where-the-work-waits' },
    reading: [
      { slug: 'find-where-the-work-waits', title: 'Code was never the slow part' },
      { slug: 'sustainable', title: 'Sustainable pace just got faster' },
    ],
  },
  {
    id: 'trust',
    problem: 'Nobody agrees what AI should be trusted with.',
    take: 'Half the room wants AI on everything and the other half wants it banned from production. I score the task, not the person, with two questions. What does it cost if the output is wrong? How can I check what comes back?',
    quote: { text: 'What does it cost if the output is wrong? How can I verify what comes back?', slug: 'what-level-does-this-task-deserve' },
    reading: [
      { slug: 'what-level-does-this-task-deserve', title: 'What level does this task deserve?' },
      { slug: 'ralph-isnt-the-point', title: "Ralph isn't the point. The PRD is." },
    ],
  },
  {
    id: 'gate',
    problem: 'People outside engineering want to build things, and engineering is the gate.',
    take: "For twenty years only engineers could build the idea. That's ending. I'd help engineering stop being the gate and start building the guardrails that let anybody ship safely, and be clear about the few places where a gate is still the right call.",
    quote: { text: "A customer doesn't really care who built the feature. They care that the feature works.", slug: 'you-shall-not-pass' },
    reading: [{ slug: 'you-shall-not-pass', title: 'You shall not pass' }],
  },
  {
    id: 'managers',
    problem: "Your managers are great engineers that nobody taught to manage.",
    take: "Most of us got promoted for being good at the job we then stopped doing. I've built manager culture across teams in several countries, and the basics I teach are on this site: when to be the boss, when to be a peer and when to work for your team, and when to stop talking.",
    quote: { text: "Don't shy away from being their boss.", slug: 'the-basic-boss-formula' },
    reading: [
      { slug: 'the-basic-boss-formula', title: 'The basic boss formula' },
      { slug: 'waist', title: 'W.A.I.S.T.' },
      { slug: 'leadership-as-a-service', title: 'Leadership as a service' },
    ],
  },
  {
    id: 'watermelon',
    problem: 'Every status report is green and the project is on fire.',
    take: "Nothing ever runs to plan, so the question is how fast the truth gets to the people who can do something about it. I'd make it safe to say red early, and make the reporting honest even when it looks bad on the person reporting.",
    quote: { text: 'Beware of the watermelon.', slug: 'leaders-dont-lie' },
    reading: [
      { slug: 'leaders-dont-lie', title: "Leaders don't lie" },
      { slug: 'managing-up-up-down-down-left-right', title: 'Managing up, up, down, down, left, right' },
    ],
  },
  {
    id: 'incidents',
    problem: 'The same incidents keep coming back.',
    take: "Software is going to fail. What matters is whether the team learns from it, and that needs postmortems people can be honest in, and leaders who guide the fix instead of being the hero.",
    quote: { text: "Software is bound to fail; it's just a fact of building things for a living.", slug: 'you-cant-hum-while-holding-your-nose' },
    reading: [
      { slug: 'practical-postmortems', title: 'Practical postmortems' },
      { slug: 'you-cant-hum-while-holding-your-nose', title: "You can't hum while holding your nose" },
    ],
  },
];

/** Things built with AI, as proof the tools get used and not just talked about. */
const BUILT: Entry[] = [
  { slug: 'i-built-this-blog-with-claude-code', title: 'This site, built and run with Claude Code' },
  { slug: 'multi-agent-ai-strategy', title: 'Six AI agents that argue about a strategy before I commit to it' },
  { slug: 'the-three-pound-question', title: 'A £3 experiment on reactive versus proactive AI' },
];

export default async function WorkPage() {
  const count = (await getAllPosts()).length;
  const facts: [string, string][] = [
    ['20', 'years in engineering'],
    ['250', 'engineers in my last org'],
    // UK, US, Malaysia, China (Shenzhen) and Spain (Barcelona), per Ben 28 Dec 2026.
    ['5', 'countries I’ve run teams in'],
    [String(count), 'entries filed here'],
  ];

  return (
    <div className="col-full">
      <div className="wrap">
        <header className="page-head relative">
          <p className="label">Work with me</p>
          <h1 className="display">Call me when&hellip;</h1>
          <p className="intro">
            I&apos;m looking for what&apos;s next: a permanent engineering leadership role, or fractional work with a company that needs a hand for a few days a week. These are the problems I&apos;m good at. Each one links to an entry where I&apos;ve written down how I think about it, so you can judge for yourself.
          </p>
          <div className="mt-8 flex flex-wrap gap-2.5">
            <a href={`mailto:${EMAIL}?subject=A%20role`} className="btn btn-ink">Talk about a role</a>
            <a href={`mailto:${EMAIL}?subject=Fractional%20work`} className="btn">Talk about fractional work</a>
          </div>
          <span aria-hidden="true" className="absolute right-0 top-0 w-[120px] mob:hidden"><Cone tilt={10} /></span>
        </header>

        <dl className="mt-16 grid grid-cols-4 border-t-4 border-ink cards:grid-cols-2">
          {facts.map(([n, what]) => (
            <div key={what} className="flex flex-col-reverse gap-1 border-b border-rule py-5 pr-6">
              <dt className="text-[0.9375rem] text-grey">{what}</dt>
              <dd className="display text-[clamp(2.5rem,5vw,3.5rem)] leading-none text-cone-deep">{n}</dd>
            </div>
          ))}
        </dl>

        <section aria-labelledby="problems-title" className="mt-20">
          <h2 id="problems-title" className="display section-title">Six problems I&apos;d like to be called about</h2>
          <ol role="list" className="mt-2">
            {PROBLEMS.map((p, i) => (
              <li key={p.id} id={p.id} className="grid scroll-mt-6 grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-x-10 gap-y-4 border-b border-rule py-10 cards:grid-cols-1">
                <div>
                  <span className="label block text-grey">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="display mt-2 text-[clamp(1.75rem,3vw,2.375rem)] leading-[1]">{p.problem}</h3>
                </div>
                <div>
                  <p className="text-[1.1875rem] leading-[1.6] text-body">{p.take}</p>
                  {p.quote && (
                    <blockquote className="mt-5 border-l-[6px] border-cone pl-4 text-[1.0625rem] font-semibold leading-[1.45] text-ink">
                      &ldquo;{p.quote.text}&rdquo;
                    </blockquote>
                  )}
                  <p className="label mt-6 text-grey">Read how I think about it</p>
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
          <h2 id="built-title" className="display section-title">I use the tools, not just talk about them</h2>
          <ul role="list" className="entry-list mt-4">
            {BUILT.map((b) => (
              <li key={b.slug}>
                <Link href={`/posts/${b.slug}`}>{b.title}</Link>
              </li>
            ))}
            <li>
              <Link href="/speaking">Three talks on AI and engineering leadership, ready to give</Link>
            </li>
          </ul>
        </section>

        <section aria-labelledby="doors-title" className="mt-20">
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
          Want the longer version first? <Link href="/bio" className="text-link font-semibold">The route so far</Link> has twenty years from writing SQL at Arnold Clark to running engineering at Skyscanner.
        </p>
      </div>
    </div>
  );
}
