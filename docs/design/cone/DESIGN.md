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
  a full-width Glasgow street standing on the ink rule, the newest entry in a
  pale box, every entry by chapter (three columns, each heading with its own
  small cone drawing), then Notes once the X archive is imported. The art is
  in `public/images/home/`; a new chapter needs a `chapter-<id>.png` and a
  line in `DRAWINGS` in `app/page.tsx`.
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

## 10. Drawn images: ink and cone

Ben picked this style on 29 December 2026. It covers every illustration and
diagram that goes out under his name: entries, `/work`, LinkedIn banners and
posts, framework cards and slides. This section is the only copy of the rules.

**Every image has:**

1. **An orange traffic cone**, drawn into the scene. No exceptions.
2. **The `benstewart.ai` watermark**: lower case, Libre Franklin 600, `grey`,
   no box behind it. Type is 1.4% of the image width (at least 14px), inset
   2% of the width. Bottom right, or the next clear white corner if the
   drawing is in the way. Added after the drawing is made, never drawn by the
   image model. A design that already sets `benstewart.ai` as part of its
   layout (a share card, a framework card) doesn't get a second one.

**The drawing:**

- Loose hand-inked lines in `ink` on pure white `paper`, like a magazine
  cartoon, with plenty of white space.
- `cone` is the only strong fill. Lettering drawn in the scene is `cone-deep`.
  At most one `pale` wash behind it. No other colours.
- The scene is a visual joke about the idea, not a decoration beside it.
- People are a mixed group. No real people's faces, no logos, no characters or
  artwork that belong to someone else.
- Very few words in the picture, and check the spelling of each one.
- Glasgow when it fits: the Wellington statue, tenements, sandstone.

**Making one:**

1. Generate with Nano Banana Pro (`gemini-3-pro-image`). Send
   `public/images/posts/meeting-rooms-are-now-free-2.jpg` as the style
   reference: it has a cone and no lettering. The model copies any words it
   sees in a reference, so tell it to leave the watermark out.
2. Start from this prompt: *[The scene, with an orange and white traffic cone
   in it.] Loose hand-inked line drawing in charcoal #1E2226 on plain white
   #FFFFFF, lots of white space, matching the style of the reference image but
   not its scene. Flat traffic-cone orange #FF5A1F is the only strong fill. Any
   lettering is #C93D0A. At most one pale #FFF1EA wash behind the scene. No
   other colours, no gradients. Leave the bottom-right corner empty. No
   watermark, no signature, no web address, no other words.*
3. `npm run finish-image -- raw.png public/images/posts/<slug>-1.jpg` cleans
   the paper to pure white and adds the watermark. Look at the result. For a
   LinkedIn banner add `--corner top-left`: the profile photo covers the bottom
   left.

The API key is never in this repo. Ask Ben for access.

**Coded figures** (such as `docs/figures/what-level-does-this-task-deserve-1.html`)
follow the same rules with the site's own fonts: a cone, the colours above, the
watermark.

**Exempt:** screenshots, Ben's own hand-drawn sketches, photos of Ben, and
images that are deliberately someone else's work, such as a quoted post.
The homepage art in `public/images/home/` has the cone but no watermark: it's
too small to read there.
