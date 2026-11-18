# Design brief — Mod Sahil, Python back-end portfolio

## What the site is

A one-page portfolio for Mod Sahil, a Bachelor of Commerce graduate who builds
Python back-end services — Django and FastAPI, SQL, Redis and Celery queues,
shipped in Docker on Linux. The visitor is a recruiter or an engineering lead
who has under a minute to decide whether to open the GitHub. The page has to
let them see six projects, check the certificates, read the year of freelance
and internship work, and email him.

What makes this portfolio not the generic one: the commerce degree is a
credential, not a footnote. The budget tracker and the ecommerce build lead the
work, so the six projects read as commercially minded engineering.
`README.md` notes the contact address and the missing links the owner still has
to fill in.

## Palette

One scheme, light, warm. Every value is a token in `src/theme.css`.

- **Ground** — `--background`, a cool pale lime-tinted paper. Body of the page.
- **Raised** — `--card`, a hair whiter than the ground for panels that lift.
- **Ink** — `--primary`, a deep olive-black with a green cast. It is both the
  body ink on paper and the *ground* of the two dark bands.
- **Muted ink** — `--muted-foreground`, an olive grey at 4.5:1 on the ground.
- **Secondary** — `--secondary`, a soft green panel ground for the two sections
  that step down from the paper.
- **Accent** — `--accent`, a single lime. It is used for the primary buttons,
  the monogram tile, the terminal's one live line, the rule marks of the work
  list, the live-demo decoration. Nothing else. Scarcity makes it an action.
- **Accent deep** — `--accent-deep`, a dark green, for the one place a lime
  would fail contrast: the underline on the Verify link.
- **Band** — `--band` / `--band-2` / `--band-ink` / `--band-muted` /
  `--band-border`. A section that turns to ink sets these on itself and every
  child inherits the right ink.

Dark bands are not an inverted theme; they are the same design's change of key,
and only two sections use them: the first screen and the closing contact block.

## Faces

`--font-heading` Bricolage Grotesque (400–800, with width and optical size
axes) — an editorial grotesque with an irregular cut, for the name, section
headings and project titles. The `.type-display` class in `src/index.css` sets
`font-stretch: var(--display-stretch)` (92%), which is where the tighter cut
comes from. `--font-body` and `--font-label` Instrument Sans (400/500/600) — a
quiet grotesque that lets the display face speak. Loaded together in
`src/fonts.css`. The `.font-mono` utility is used only inside the terminal
panel and the small numerals, where it is representation, not decoration.

Scale is a 1.25-ish ratio built from `clamp()`: the name at
`--hero-size`, h2 at `clamp(1.75rem, 3vw, 2.5rem)`, h3 at `1.25rem`, body
`1rem`/1.65, labels `0.75rem` uppercase at `0.1em` tracking.

## Layout

Mobile-first, `--content-width` 1180px with a fluid gutter. The page runs:

1. **First screen** on the band: name and role left, a code-built terminal
   panel (a Django request log and a Celery task completing) on the right, the
   panel breaking the band's right edge on desktop and stacking under the name
   at 360. One primary action, "See the projects".
2. **Projects** — an editorial board, not a grid of twins: one wide lead card
   for the budget tracker, then the rest in a two-up that reflows to one column.
   Each card: number, title, two sentences, stack chips, GitHub link, live demo
   where one exists.
3. **Certificates** — a dense index (a real list: issuer, year, link), grouped
   by issuer, so it scans in seconds and never looks like cards again.
4. **Work** — an editorial timeline: freelance and internship, with what he
   built and the tools, in a hanging-rule layout.
5. **Stack** — a grouped reference of the nine tools, on paper, set as a
   definition list rather than another card grid.
6. **Contact** — back on the band, one line, one mailto action.

Section shapes never repeat back to back: showcase → board → index → editorial
→ reference → band statement.

## Brand mark

`src/components/Brand.tsx`: a monogram **MS**, the two letters cut as a single
path inside a lime rounded square, the strokes knocked out in
`--accent-foreground`. It reads the same on the band and on paper — the tile is
always the accent. `public/favicon.svg` is the same mark, lime square, ink
letters, one shape at 16px.

One icon weight across the whole site: **lucide at `strokeWidth={1.75}`**,
1.25rem in body-sized contexts. Icons used: `ArrowRight`, `ExternalLink` and
`Git` — each imported by name.

## Imagery

**No photographs and no generated images.** The subject is software, so the
software is drawn in code: the terminal panel on the first screen, the stack
chips on every project card, and the certificate index. Nothing on this page
needs a picture, and a stock photograph of a handshake over a laptop would make
it less like him, not more.

## Voice

First person where he would speak, third where a recruiter scans. Specific:
project names, the actual stack, the actual issuers (HackerRank, Udemy). No
invented statistics, no testimonials, no awards. Where a figure is unknown
(verification URLs, GitHub handles) the page does not print a fake one — it
says plainly that the link is coming, so nobody clicks a dead end.
