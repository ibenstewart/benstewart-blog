# Ben Stewart's Blog

## Project Overview
Personal blog for Ben Stewart - engineer turned leader at Skyscanner. Writing about software engineering and leadership.

**Site URL:** https://www.benstewart.ai

## Tech Stack
- **Framework:** Next.js 15 with App Router
- **Styling:** Tailwind CSS v4
- **Content:** MDX files in `app/posts/[slug]/page.mdx`
- **Fonts:** Libre Franklin (everything you read) and Antonio 700 (headlines and labels, upper case), both via next/font Google Fonts. Code uses the system mono
- **Design system:** The cone, spec in `docs/design/cone/DESIGN.md` (Field manual and Glasgow Civic are superseded)
- **Deployment:** Vercel (auto-deploys from GitHub)
- **Repo:** https://github.com/ibenstewart/benstewart-blog

## Quick Commands
```bash
npm run dev              # Start dev server (uses Turbopack)
npm run write            # The writing desk: edit posts in the browser with the real page live beside them
npm run build            # Build for production (uses webpack)
npm run validate-posts   # Check all posts have required SEO metadata, themes and quotes
npm test                 # Unit and component tests (Vitest)
npm run test:e2e         # After a build: every page at desktop and phone widths, plus axe-core (Playwright, e2e/)
npm run og-cards         # Render every share card (add -- <slug> for one)
npm run check            # Everything the pre-push hook runs before a push to main
npm run verify-deploy    # Check the live site: every page answers, hidden entries stay hidden
```

## Blog Post Structure
Posts live in `app/posts/[slug]/page.mdx` with this format:

```mdx
export const metadata = {
  title: "Post Title",
  date: "YYYY-MM-DD",
  themes: ["ai", "people"],
  quote: "One pull line from the post, used on cards and the share card.",
  subtitle: "Optional subtitle",
  description: "A concise description for SEO and social sharing.",
  alternates: {
    canonical: 'https://www.benstewart.ai/posts/[slug]'
  },
  openGraph: {
    type: "article",
    siteName: "Ben Stewart",
    publishedTime: "YYYY-MM-DD",
    authors: ["https://www.benstewart.ai/bio"],
    title: "Post Title",
    description: "A concise description for SEO and social sharing.",
    url: "https://www.benstewart.ai/posts/[slug]",
    images: [{ url: "/images/posts/[slug]-og.png", width: 1200, height: 630 }],
  }
};

<PostHeader title="Post Title" slug="[slug]" />

<PostSchema
  title="Post Title"
  description="A concise description for SEO and social sharing."
  date="YYYY-MM-DD"
  slug="[slug]"
  image="https://www.benstewart.ai/images/posts/[slug]-og.png"
/>

Content goes here...

<PostNav slug="[slug]" related={["other-slug", "another-slug"]} />
```

**Note:** Every post ends with `<PostNav slug="[slug]" />`. It renders the end of the entry: the `related` entries as "Also worth a read" links (optional; pass 2-3 slugs), newer and older by date, and a two-line author note.

**Note:** `themes` is one to five of `people` (Leading people), `words` (Saying it well), `breaks` (When it breaks), `ai` (Working with AI) and `self` (Looking after yourself). The **first** theme is the post's chapter and decides its entry number. `quote` is a line lifted from the post itself, in Ben's own words: copy it from the body, trimming a sentence short at most. Never paraphrase, never write a new line for it, and never use someone else's quote (the post may quote Eisenhower; the `quote` field may not).

**Note:** A post's `openGraph` replaces the root layout's rather than merging with it, so each post carries `type: "article"`, `siteName` and `publishedTime` (the same date as `date`) itself; the validator checks for them. Top-level pages use `pageMetadata()` from `lib/site.ts` for the same reason.

**Note:** The share image is the post's cone card, `/images/posts/[slug]-og.png`, made by `npm run og-cards -- [slug]`. Use the relative path in `openGraph.images` and the **absolute** URL in the `<PostSchema>` `image` prop (JSON-LD requires it).

**Important:** The `title`, `description`, and `date` in `<PostSchema>` must match the values in the `metadata` export. The validation script checks for drift between them.

## Custom MDX Components
Available components in `mdx-components.tsx`:

| Component | Usage | Description |
|-----------|-------|-------------|
| `<KeyPoint>` | `<KeyPoint>Important text</KeyPoint>` | Yellow panel labelled Key point, big bold ink text |
| `<Callout>` | `<Callout type="insight\|warning\|tip\|story" label="Optional">` | White panel with a 2px ink border (20px radius) and a mono label (Insight/Worth knowing/Try this/Story, or `label` to override); blue for insight, red for warning, green for tip, grey for story |
| `<Quadrant>` | `<Quadrant x={["Easy", "Hard"]} y={["Expensive", "Cheap"]} cells={[...4]} />` | 2x2 grid with axis labels; each cell has `level`, `title`, `example` and optional `off` (dashed, struck-through). Cells stack on mobile and name their own row and column |
| `<Stats>` | `<Stats items={[{ value: "24", label: "sessions" }]} />` | Row of big accent numerals with labels under a 4px ink rule; 4 across, 2 on mobile |
| `<PullQuote>` | `<PullQuote author="Name">Quote</PullQuote>` | Big bold ink line over a 2px ink rule, with a mono attribution |
| `<Scenario>` | `<Scenario speaker="Name">Dialog</Scenario>` | Chat bubbles; `speaker="Me"` sits on the right in blue, everyone else on the left in white |
| `<TLDR>` | `<TLDR>Summary</TLDR>` | Ink panel labelled "In short" (an h2) |
| `<Timeline>` | Wrapper for Event components | Career/timeline container |
| `<Event>` | `<Event year="2024" title="Role">Description</Event>` | Timeline entry |
| `<PostNav>` | `<PostNav slug="[slug]" related={["slug-a"]} />` | The end of every entry: Also worth a read, newer/older and the author note |
| `<PostHeader>` | `<PostHeader title="Post Title" slug="[slug]" />` | Opens the entry: chapter link, title, the `subtitle` as a standfirst, filed date and minutes. Everything but the title is resolved from `lib/posts.ts` by slug. Replaces the old `# Title` H1 |
| `<Figure>` | `<Figure src="/images/posts/[slug]-0.png" alt="..." caption="..." credit="..." width="420px" />` | Image with optional caption and credit; `width` overrides the default max-width (capped at the column). Add `screenshot` for a framed screenshot in the wide column. Add `hero` for a full-width arched hero image (up to 960px, natural ratio, `caption` shown under it when given, hidden if the image fails to load) |
| `<Lede>` | `<Lede>Opening paragraph...</Lede>` | Sets the opening paragraph larger, in ink, weight 500 |

## The Writing Desk
`npm run write` opens a local editor at `http://localhost:4321/__write/`. It edits `app/posts/[slug]/page.mdx` in place and saves half a second after the typing stops; the preview on the right is the real page from `next dev`, so Fast Refresh redraws it on every save.

- It starts `next dev` itself, or uses the one already running on port 3000. `--port 4322` moves the desk, `--next http://localhost:3001` points it at another dev server, `--no-open` stops it opening a browser tab.
- The editor shows the writing only. Title and subtitle sit above it; **Details** holds the search title, description and pull quote, and writes each one everywhere it lives (metadata, `openGraph` when it matched, `<PostSchema>`). Tick **Whole file** to edit the metadata by hand (date, themes, `draft`).
- Click a paragraph in the preview to put the cursor on it in the source; move the cursor and the preview follows. Following a link to another entry in the preview opens that entry in the editor.
- **Notes** runs `scripts/write/house-style.mjs`, the mechanical half of the tone guide below (And/But/Because openers, US spellings, hedging, a pull quote that isn't in the post), and the validator's checks for this post on every save. Notes are nudges, not failures.
- **Changed** shows what's different from the last commit, as prose. Type `/` on an empty line (or press Insert) for the components. Select text for bold, italic, link, "Pull quote" and, if the `claude` command is installed, "Ask Claude", which proposes a rewrite of the selection for you to take or leave.
- Run it in your own terminal tab and leave it open; it stops when that tab closes. Don't have an agent start it as a background job of its session, because it dies when the session restarts.
- It saves to disk and nothing else: no commits, no pushes. If the file changes underneath it (git, another editor, Claude Code) it reloads, or asks which version to keep if you were mid-edit.
- It is a local tool, not part of the site: nothing under `scripts/write/` is routed, bundled or deployed, and the server listens on this machine's loopback addresses only and writes only `page.mdx` files inside existing post folders.

## Adding a New Post
1. Create folder: `app/posts/[slug]/`
2. Create `page.mdx` with metadata export (including `themes`, `quote`, canonical, openGraph, images), a `<PostHeader title="..." slug="[slug]" />` opening the body, a `<PostSchema>` component, and `<PostNav slug="[slug]" />` at the end
3. Make the share card with `npm run og-cards -- [slug]` (needs Playwright's Chromium once: `npx playwright install chromium`). It renders `docs/og-card/template.html` with the entry number, chapter, title and `quote` into `public/images/posts/[slug]-og.png`. Open it to check; a long title shrinks to fit. Point `openGraph.images` and the `<PostSchema>` `image` prop at it
4. It joins its chapter on the homepage and `/posts` automatically (the newest entry is also the Latest box on the homepage)
5. Run `npm run validate-posts` to confirm all required SEO fields, themes and quote are present, then `npm test` (the entry-number snapshot will show the new number; update it with `npx vitest run -u` if that's the only change)
6. Commit and push to `main` (see Shipping); a new entry goes in with `draft: true` unless Ben has said publish

**IMPORTANT:** Posts are automatically included in the sitemap, the `/posts` listing page, and the RSS feed — all derived from the filesystem via `lib/posts.ts`. The listing shows each post's display title and the `subtitle` metadata as its blurb. If adding a new top-level page (not a post), add the route to `ROUTE_HINTS` in `app/sitemap.ts`.

## Key Files
- `app/layout.tsx` - Main layout, font, metadata, viewport (safe area support for iPhone)
- `app/page.tsx` - Homepage: the name with the cone as its A, the newest entry, every entry by chapter, and Notes once there are any. No client script
- `app/bio/page.tsx` - About: photo, facts, Hello, Why the cone (`/bio#cone`, linked from the homepage), the route so far, short bio
- `app/posts/page.tsx` - All entries by date (generated from the filesystem)
- `lib/posts.ts` - Shared post index (powers the listing, RSS feed, PostHeader, and PostNav)
- `lib/manual-data.mjs` - Themes (chapters). Also situations (reading orders) and tools, which are no longer shown on the site but are kept and validated in case they come back. Plain ESM so the validator can read it
- `lib/manual.ts` - Chapters and entry numbers (numbers are no longer shown; the snapshot still guards them), typed on top of `manual-data.mjs`
- `app/components/cone/Cone.tsx` - The two cone drawings: `Cone` and `ConeA` (the cone as a capital A)
- `app/notes/` and `lib/notes.ts` - Notes, Ben's own posts from his X archive. `npm run import-x -- path/to/tweets.js` writes `data/notes.json` (script: `scripts/import-x-archive.mjs`). Nothing is fetched from X, nothing is written by hand; until there's a note, Notes is out of the nav, sitemap and search
- `lib/mdx-parsing.mjs` - Shared escape-aware MDX parsing helpers (metadata block extraction, JSX prop extraction, fence stripping) used by both `lib/posts.ts` and `scripts/validate-posts.mjs`
- `app/speaking/page.tsx` - Speaking (Appendix B): talks, booking card, videos, podcasts, articles
- `mdx-components.tsx` - Custom MDX components
- `app/components/chrome/` - TopBar (with the client `TopNav` and its current-section underline) and SiteFooter
- `scripts/write/` - The writing desk (`npm run write`): `server.mjs` (the desk's API plus a pass-through to `next dev`), `ui/` (the page), `fields.mjs` (reads and rewrites the head of a post), `house-style.mjs` (the tone guide as checks), `locate.mjs` (page to source and back), `diff.mjs`
- `docs/og-card/template.html` and `scripts/og-cards.mts` - Share card template and renderer
- `app/globals.css` - Tokens, the `.page-grid` grid, `.wrap`, `.display`, `.label`, `.text-link`, `.btn`, custom breakpoint variants and all component CSS
- `app/sitemap.ts` - Auto-generated sitemap
- `docs/solutions/` - Documented solutions to past problems (bugs, workflow gotchas, best practices), organised by category with YAML frontmatter (`module`, `tags`, `problem_type`) - relevant when implementing or debugging in a documented area

## Gotchas
Hard-won knowledge from working in this repo. Read before touching posts or metadata.

- **Two titles per post, on purpose.** The display title used on `/posts`, the homepage, and PostNav links comes from `<PostHeader title="...">` (or a legacy `# ...` H1, still supported by the validator for posts that haven't migrated). The `metadata.title` export is the longer SEO title used in `<title>`, OG tags, and the RSS feed. Several posts differ deliberately (e.g. `sustainable` displays "Sustainable Pace Just Got Faster" but its SEO title is "Sustainable Pace With AI: Why You're Probably Doing It Twice"). Don't "fix" the mismatch; change the PostHeader title prop if you want a different listing title.
- **Metadata is parsed by regex, not by evaluating the MDX.** `lib/posts.ts`, `app/sitemap.ts`, and `scripts/validate-posts.mjs` all regex-scan the raw file and take the **first** match. Keep the `export const metadata` block at the top of every post, and avoid literal strings like `date: "YYYY-MM-DD"` or `title: "..."` in body prose or code blocks above it — they'd be picked up as the post's metadata.
- **Eleven posts share the date 2023-09-18.** That's the Substack import date, not their real publication dates. They sort as one cluster (alphabetical by title within the tie) on `/posts`, in newer/older navigation and inside their chapters, and their entries say "From the Substack archive". Ben decided on 9 Nov 2026 to leave them: backfilling real dates would **renumber** those entries.
- **Entry numbers are computed, not stored.** Chapter = first theme; position = date order within the chapter (title breaks ties, drafts last). Changing a post's first theme or date moves its number and can shift others in both chapters. The snapshot in `lib/__snapshots__/manual.test.ts.snap` makes that visible; don't update it blindly.
- **Images go through next/image.** `<Figure>`, hero figures and markdown `![]()` images render via `app/components/PostImage.tsx`, which reads the file's size from `public/` at build time and serves resized AVIF/WebP from `/_next/image`. So drop the original in `public/images/posts/` at whatever size you have; readers never download it. A remote URL falls back to a plain `<img>`. Optimised copies are cached for a week, so give a changed image a new file name.
- **Screenshots in a post:** `<Figure screenshot ...>` puts the image in the wide column (about 960px) with a 2px ink frame. Save them as JPEG at 1600px wide.
- **Hiding a post: `draft: true`.** Add `draft: true` and `robots: { index: false, follow: false }` to a post's metadata export to merge it without publishing it. The page still builds and loads at its URL (handy for checking it on production), but `lib/posts.ts`, both sitemaps and the RSS feed skip it, so it's off `/posts`, the homepage and prev/next. To publish, delete both lines and set the real `date`.
- **`npm run validate-posts` is the safety net.** It checks one to five known `themes` and a `quote` on every post, that every situation and tool points at a real, published post, SEO fields, PostSchema/metadata drift, OG images existing on disk, and that every post ends with a `<PostNav>` whose slug matches its directory and whose `related` slugs point at real posts. It also enforces that every post has **exactly one** of a `<PostHeader>` or a legacy `# ` H1 (both, or neither, fails the check), that a `<PostHeader>` has a non-empty `title` prop and a `slug` prop matching its directory, and that a `<PostSchema>` slug matches too. Fenced code blocks are stripped before the H1 check, so a `# ` inside a code sample isn't mistaken for a real heading. Run it after any post change.
- **The copy review page is `/copy-review`.** It lists every chapter and pull quote with the entry it belongs to, for signing off copy. It's noindex and not linked or in the sitemap; keep it that way.
- **Browser tests run against a production build.** `npm run test:e2e` starts `next start` on port 3200 (or set `BASE_URL` to test a preview). Locally, `npx playwright install chromium` once. In dev, a post with an embedded tweet can crash the client if the tweet can't be fetched; that's a Next dev overlay bug, not the site, so check those pages on a build.
- **Tests follow a temp-dir pattern.** `lib/posts.test.ts` and `app/sitemap.test.ts` write throwaway posts into a `mkdtemp` directory rather than mocking `fs`. Follow that pattern for anything else that reads the posts directory.

## Style Notes
- **Light theme only.** No dark mode, no `prefers-color-scheme` rules, no theme toggle (reversed July's dark-mode support on 2 Oct 2026).
- **Plain numbers, never §.** Entries are `4.8`, sections `4.8.2`, page sections `A.1`.
- **One name for a post: an entry.** Everything a reader sees on the site calls a post an "entry" ("Every entry, by date", "entries filed", "In this entry") and a theme a "chapter". "Field reports" is how the writing is described to people who aren't on the site yet (meta descriptions, the short bio, JSON-LD), never a count or a label in the UI. Don't write "posts", "articles" or "blog" in site copy. Code, URLs (`/posts`) and these docs still say post.
- **Layout:** `<main>` is a grid (`.page-grid`). Entry blocks sit in a 680px `content` column; `.col-wide` is about 960px. Full pages render one `.col-full` child with a `.wrap` (1160px plus gutters) inside.
- **Type:** prose body is 19px Libre Franklin in `body`; headlines, section titles and labels are Antonio 700 in upper case (`.display`, `.label`); write them in sentence case so screen readers read words.
- **Labels:** small mono labels use the `.label` class (mono, 13px, tracked, uppercase by CSS). Write the text in sentence case so screen readers read words, not letters.
- **One ornament:** the cone and its stripes. No cards, pills, badges, shadows or rounded corners.
- **Breakpoints:** use the inclusive custom variants `tab` (1080px), `cards` (960px), `mob` (760px) and `tight` (380px). Do not use `sm`/`md`/`lg` or `max-[...]`.
- **CSS layering:** custom CSS that targets elements which also carry utilities goes in `@layer components` or `@layer base`; unlayered CSS beats every Tailwind utility in v4.
- **Motion:** colour changes on hover and arrows nudge 4px (`nudge`, plus `nudge-back` when it points left). Nothing else moves. Any new animation needs a `prefers-reduced-motion` variant.
- **Links:** `.text-link` in `globals.css`: ink text, 3px cone underline, `cone-deep` on hover.
- **Colour tokens:** `paper`, `raise`, `ink`, `body`, `grey`, `rule`, `cone`, `cone-deep`, `pale`. `cone` is a fill only (3:1 on white); orange text is always `cone-deep`. Text on a `cone` fill is `ink`.
- **Security headers and CSP** live in `next.config.ts`. A new embed, image host or script must be added to the CSP or production will block it.
- **Code blocks:** fences with a language are syntax-highlighted; unlabelled fences render as plain ink. Every block gets a Copy button.
- Safe-area padding for the iPhone notch lives on the top bar, footer and `--gutter`.

## Shipping (trunk-based, agreed with Ben 15 Dec 2026)
Claude pushes straight to `main`. PRs are the exception, not the default. Four checks stand between a push and the live site:

1. **Pre-push hook** (`.githooks/pre-push`, switched on by `npm install` via `prepare`): any push to `main` runs `npm run check` first (types, `validate-posts`, the publish guard, Vitest, and a build into `.next-check` so it's safe while `next dev` or the writing desk is running). It refuses to push from a dirty tree or a commit that isn't `HEAD`. Rebase on `origin/main` before pushing.
2. **Production waits for CI.** Vercel Deployment Checks hold the production deploy until the GitHub Actions **Checks** job (`.github/workflows/ci.yml`) is green. Red means the site stays on the last good version.
3. **Publish guard** (`scripts/publish-guard.mjs`, in CI and the hook): a push that makes an entry visible (drops `draft: true`, or adds a post without it) fails unless a commit message in the push has a `Publish: <slug>` line. **Only write that line after Ben has said "publish" for that entry.** Never to get a build green.
4. **Live check** (`.github/workflows/verify-deploy.yml`, `scripts/verify-deploy.mjs`): after Checks pass on main, waits for www.benstewart.ai to serve the commit (`/version.txt`), then checks every listing and entry answers 200 and no hidden entry is listed. If it fails: roll production back in Vercel (instant rollback to the previous deploy), tell Ben, fix forward on main, then **promote** the fixed deploy, because Vercel stops auto-promoting after a manual rollback.

| Change | How it ships |
| --- | --- |
| Hidden entries, typo fixes, edits Ben asked for, tooling, tests, docs, the writing desk | Straight to `main` |
| Publishing an entry | Straight to `main` with `Publish: <slug>`, only after Ben says publish |
| Design or layout changes Ben will want to see | Push a `claude/...` branch, send Ben its Vercel preview link, push to `main` when he says go |
| Big redesigns, `next.config.ts`/CSP/security headers, Next or React upgrades, deleting entries | PR |
| Anything Ben says "PR this" about | PR |

End every commit message with a link to the thread or session that asked for it, and post the commit link back there once it's live. `git push --no-verify` skips the hook in an emergency; CI and Deployment Checks still apply.

## Images
Store post images in `public/images/posts/` with naming convention: `[slug]-[n].jpg`. Share cards are `[slug]-og.png`, made by `npm run og-cards`.

**House style for drawn images (Ben, 29 Dec 2026): ink and cone.** Every illustration or diagram made for an entry follows these rules:
- Loose ink line drawing in `ink` (#1E2226) on pure white (#FFFFFF), `cone` (#FF5A1F) as the only fill, any lettering in `cone-deep` (#C93D0A), at most one `pale` (#FFF1EA) wash. No other colours.
- **Every image has an orange traffic cone in it.** No exceptions.
- **Every image carries the watermark** `benstewart.ai`: Libre Franklin 600, `grey` (#63676C), bottom-right, font size 1.4% of the image width (at least 14px), inset 2% of the width, no box behind it. Add it after generation (HTML overlay in Playwright, or Pillow with the real font), never ask the image model to draw it.
- Made with Nano Banana Pro (`gemini-3-pro-image`) from a style reference in the project's `brand-plan/` folder. Snap near-white pixels to #FFFFFF afterwards; the model draws off-white paper. People are a mixed group.
- Coded figures (like `docs/figures/what-level-does-this-task-deserve-1.html`) follow the same rules: site fonts and colours, a cone, the watermark.
- Screenshots, Ben's own hand-drawn sketches and images that are deliberately other people's work (a quoted tweet, a joke about AI images) are exempt.

## Conversion Script
`scripts/convert-substack.mjs` - Converts Substack HTML exports to MDX (used for initial import)

## Speaking Page
The speaking page (`app/speaking/page.tsx`) displays videos, podcasts, and articles. To add content, edit the arrays at the top of the file:

```typescript
// Videos - YouTube embeds that play on site
const videos = [
  { videoId: 'ABC123', title: 'Talk Title', event: 'Conference', date: '2024' },
];

// Podcasts - external links
const podcasts = [
  { title: 'Episode', show: 'Podcast Name', url: 'https://...', date: '2024' },
];

// Articles - external links
const articles = [
  { title: 'Article', publication: 'Publication', url: 'https://...', date: '2024' },
];
```

---

## Tone of Voice Guide

When writing blog posts, follow Ben's distinctive voice:

### Core Principles

**Conversational but not casual** - Write like you're having a pint with a colleague who respects honesty over politeness. Direct sentences. Clear points. No fluff.

**Pragmatic over theoretical** - Lead with practical reality, not abstract concepts. Start with "here's what happened" not "here's what the research says."

**Opinionated but self-aware** - Take strong positions ("that's backwards", "this is wrong") but acknowledge your own failures and contradictions.

### Voice Patterns

**Opening hooks:**
- Drop the reader into a specific moment: "It's 9:58am and you've been preparing..."
- Start with the counterintuitive: "Here's the strange part. It works."
- Lead with the contrarian take: "That debate is over. Speed won."

**Sentence structure:**
- Mix short punchy sentences with longer explanatory ones
- Use fragments for emphasis. Like this.
- Front-load the main point, then explain: "Ralph didn't replace anyone on my team. Ralph made me better at defining what needs to be built."
- **NEVER start sentences with "And", "But", or "Because".** Restructure instead: use "though" mid-sentence, "yet" as a conjunction, or fold the clause into the previous sentence.

**Tone markers:**
- Swear strategically (1-2 times per post, when it adds punch)
- Use parenthetical asides to add personality: "(Which, honestly, I should have been better at anyway.)"
- Rhetorical questions that challenge assumptions: "So if nothing ever runs to plan, why do we find it so hard to admit it?"

**Section headers:**
- Short, declarative: "The wrong question", "What actual speed looks like"
- Sometimes just the key phrase: "W.A.I.S.T.", "The Point"

### Content Structure

**Always include:**
- **Opening scenario or hook** (1-3 paragraphs)
- **Clear thesis statement** (often after the hook)
- **2-4 main sections** with headers
- **Concrete examples** (real situations, not hypotheticals)
- **KeyPoint or Callout boxes** for emphasis (1-3 per post)
- **TLDR at the end** (3-5 sentences summarizing the core argument)

**Common patterns:**
- Lead with a story or concrete situation
- Introduce the contrarian/counterintuitive idea
- Explain why the conventional wisdom is wrong
- Show what actually works (with examples)
- End with the broader implication or lesson

### Language Choices

**Prefer:**
- "Here's the thing..." over "One might consider..."
- "That's backwards" over "That may not be optimal"
- "Shit happens" over "challenges occur"
- "You bottled it" over "you made a suboptimal decision"
- Active voice: "you failed" not "a failure occurred"

**Punctuation:**
- Joining two clauses that could each stand alone takes a semi-colon, never a colon (e.g. "genuinely useful; a system" not "genuinely useful: a system"). If the semi-colon reads forced, make it two sentences.
- A colon introduces something: a list, a bulleted set, a quoted line or an example ("Three things matter: speed, trust and follow-up." or "The standard advice goes like this: ..."). That's the only job it has. Don't swap those colons for semi-colons.
- Write in **UK English** throughout (analyse, behaviour, colour, organise, etc.)

**Avoid:**
- Corporate speak ("leverage synergies", "circle back")
- Hedging unnecessarily ("perhaps", "possibly", "it might be")
- Overlong explanations of obvious points
- Academic distancing ("one could argue")
- Starting sentences with "And", "But", or "Because"
- Anything that reads as machine-written: a tidy moral bolted onto the end of a section, "it's not X, it's Y" more than once in a post, lists of three for rhythm when there are really two things, and lines that announce what's coming ("Let's dive in", "Here's what I learned")
- Putting words in Ben's mouth. Pull quotes, card copy and descriptions come from what the post says, not from what would sound good

### Specific Techniques

**Callbacks and self-awareness:**
- Reference your own failures: "I've been guilty of this"
- Admit ongoing struggles: "I have to improve in the follow habit a lot"
- Question your own advice: "self-reflecting, I'm wondering how often I'm failing my own advice"

**Metaphors and analogies:**
- Use concrete, visual comparisons: "watermelon effect - green on the outside but red when you delve into it"
- Tech culture references: Ralph Wiggum, The Simpsons
- Simple physical analogies: running a race, building a machine

**Emphasis devices:**
- Bold text for key phrases in explanations
- Italics for verbal emphasis or internal dialogue
- CAPS for occasional strong emphasis (sparingly)

### Audience Awareness

**Primary audience:** Engineering leaders and senior engineers who:
- Value practical experience over theory
- Appreciate directness
- Are tired of bullshit and corporate speak
- Want actionable insights, not motivational content

**Tone balance:**
- Confident without arrogance
- Honest without being preachy
- Challenging without being dismissive
- Human without oversharing

### Post Length

Most posts run 600-1200 words. Structure:
- 100-200 word opening
- 400-800 words of main content (2-4 sections)
- 100-200 word closing/TLDR
