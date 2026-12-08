# The cone

The design of benstewart.ai since December 2026. It replaced the Field manual
(`docs/design/field-manual/`), which Ben found too busy. The brief was
classy, vibrant, fast and "make this design me": a Glasgow theme built on the
traffic cone the city keeps putting on the Duke of Wellington's head outside
GoMA. `/bio#cone` tells that story for readers.

## 1. Principles

- **One ornament.** The cone, and its stripes, are the only decoration. No
  cards, badges, chips, rails, pills or drop shadows.
- **Two faces, two weights of noise.** Headlines are loud (Antonio, upper
  case). Everything you read is quiet (Libre Franklin, sentence case).
- **One colour.** Slate ink on white, with cone orange. Orange is a fill;
  text in orange is always `cone-deep`.
- **No client script unless it does a job.** Pages are static HTML. The only
  client components are the code block's Copy button, a hero image's error
  fallback, the nav's current-page marker and Copy short bio.

## 2. Colour

| Token | Value | Use |
|---|---|---|
| `paper` | `#FFFFFF` | Page |
| `raise` | `#F4F4F2` | Code, chat bubbles, story callouts |
| `ink` | `#1E2226` | Headlines, rules, TLDR panel |
| `body` | `#2D3135` | Prose (13:1 on paper) |
| `grey` | `#63676C` | Standfirsts, meta, captions (5.7:1) |
| `rule` | `#E6E6E3` | Hairlines between list rows |
| `cone` | `#FF5A1F` | Fills only: KeyPoint panel, rules under section titles, list bullets, stripes, underlines. 3.1:1 on white, so never small text |
| `cone-deep` | `#C93D0A` | Orange text: labels, chapter names, hovers (5:1 on white, 4.6:1 on pale) |
| `pale` | `#FFF1EA` | Latest box, callouts, Why the cone |

Text on a `cone` fill is `ink` (5.1:1). Light theme only.

## 3. Type and layout

- **Antonio 700** (`font-display`, `.display`, `.label`): headlines, section
  titles, labels, numbers. Written in sentence case, upper-cased by CSS.
- **Libre Franklin** variable (`font-sans`): everything else. Prose is 19px,
  line height 1.65, in `body`.
- Code uses the system mono stack; no third font is downloaded.
- Breakpoints: `tab` 1080px, `cards` 960px, `mob` 760px, `tight` 380px
  (inclusive max-width variants).
- `<main>` is `.page-grid`: entries sit in a 680px column (`--measure`),
  `.col-wide` is about 960px. Full pages use one `.col-full` child with a
  `.wrap` (1160px plus gutters) inside.

## 4. The cone

`app/components/cone/Cone.tsx` has the two drawings, both original and both
decorative (`aria-hidden`):

- `Cone`: the cone on its base, tilted. Top bar, footer, the hat on the bio
  photo, share cards.
- `ConeA`: the cone drawn as a capital A. On the home page it replaces the A
  in STEWART. `.cone-a` sizes it to Antonio's cap height (0.86em, measured),
  so it lines up with the letters. The h1 carries `aria-label="Ben Stewart"`.

## 5. Components

KeyPoint is a cone-orange panel with ink text. Callout is pale with a 6px cone
bar (story callouts are grey). PullQuote is an Antonio line. TLDR ("In short")
is an ink panel with white text. Lists: ordered lists have Antonio numerals in
`cone-deep`, bullets are short cone dashes. `hr` is a row of cone stripes.
Links in prose are ink with a 3px cone underline (`.text-link`). Buttons are
2px ink outlines that fill with cone on hover (`.btn`).

## 6. Pages

- **Home**: the name with the cone as its A, the site line, Why the cone?,
  the newest entry in a pale box, every entry by chapter (three columns),
  then Notes once the X archive is imported.
- **Entry**: chapter link, title, standfirst, date and minutes, a 4px ink
  rule, the prose, related entries, newer and older, the author note.
- **Entries** (`/posts`): every entry by year, the Substack imports grouped.
- **Notes** (`/notes`): Ben's own posts from his X archive
  (`npm run import-x -- tweets.js` writes `data/notes.json`). Out of the nav,
  the sitemap and search until there is at least one note.
- **About** (`/bio`), **Talks** (`/speaking`), **Not found**.

## 7. Share cards

`docs/og-card/template.html`: white, the small cone and name, the chapter in
`cone-deep`, the title in Antonio, the pull quote in grey, a cone-stripe foot.
The site card is the name with the cone A. `npm run og-cards` renders them.

## 8. Speed and security

- Every page is static (`○` in the build). Feed and markdown sitemap are
  `force-static`.
- Two font files families, self-hosted by next/font.
- Security headers in `next.config.ts`: HSTS, nosniff, Referrer-Policy,
  X-Frame-Options, Permissions-Policy, COOP and a production CSP. Add any new
  third party (embed, image host, script) to the CSP or it will be blocked.

## 9. Motion

Colour changes on hover; arrows nudge 4px. Nothing else moves, and reduced
motion keeps only the colour.
