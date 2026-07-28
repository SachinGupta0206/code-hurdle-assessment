# CodeHurdle — Landing Page

A redesigned public landing page for CodeHurdle, a platform for aspiring software
engineers preparing for technical interviews. Built for the CodeHurdle Frontend
Engineer take-home assessment.

**Live demo:** _add your Vercel URL here after deploying_
**Video walkthrough:** _add your Loom/YouTube link here_

## Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Requires Node 18+.

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # ESLint
```

> Note: `next/font` fetches Inter, Space Grotesk, and JetBrains Mono from Google
> Fonts at build time, so an internet connection is needed for `next build` /
> `next dev` to pick up the correct typefaces. Without network access, Next falls
> back to the system font stack and everything still renders correctly, just with
> different fonts.

## Folder structure

```
app/
  layout.tsx        Root layout — fonts, metadata
  page.tsx           Composes all sections in order
  globals.css        Tailwind layers, base styles, reduced-motion support
components/
  Navbar.tsx
  Hero.tsx
  ProductOverview.tsx
  Features.tsx
  HurdleTrack.tsx     Signature scroll-driven "journey" visual
  WhyChoose.tsx
  Testimonials.tsx
  Faq.tsx
  CtaSection.tsx
  Footer.tsx
lib/
  content.ts          All copy/data — single source of truth per section
  utils.ts            cn() classname helper
```

## Libraries used

| Library | Why |
|---|---|
| Next.js 14 (App Router) | Required stack |
| TypeScript | Required stack, type-safe props/content |
| Tailwind CSS | Required stack, design tokens live in `tailwind.config.ts` |
| Framer Motion | Hero entrance animation and the scroll-driven hurdle-track fill — the one place motion earns its keep |
| lucide-react | Icons (arrow, check, plus) — small, tree-shakeable, no icon-font weight |
| clsx | Tiny conditional classname helper |

Deliberately **not** used: shadcn/ui (the page didn't need a component library —
every element here is simple enough to hand-roll and keep the bundle smaller),
React Icons (lucide alone covers every icon used).

## Key engineering decisions

- **Content lives in `lib/content.ts`, not inside components.** Features, FAQ
  copy, testimonials, and the journey stages are typed arrays imported into
  presentational components. Editing copy never means touching JSX, and each
  component stays a pure render of its data.
- **One signature interaction, not several.** Instead of animating every
  section, the hero's entrance and the `HurdleTrack`'s scroll-filled progress
  line are the only motion in the page. Everything else is a plain CSS
  transition on hover/focus. This was a deliberate cut, not an oversight — the
  brief explicitly warns against animation for its own sake.
- **`HurdleTrack` is the one custom, non-templated component.** It reads
  scroll progress with `useScroll`/`useSpring` and drives both the connecting
  line's `scaleX` and each hurdle marker's fill color from the same progress
  value, so the "clearing hurdles" metaphor in the product name is literally
  visualized rather than just described in copy.
- **FAQ uses native `<details>/<summary>`**, not a JS-driven accordion. It's
  keyboard- and screen-reader-accessible for free, needs no client-side state,
  and the open/close chevron rotation is pure CSS via `group-open:`.
- **Dark, ink-based palette instead of the more common light/cream landing
  page.** The subject is a coding practice platform — the terminal-style hero
  card, syntax-adjacent amber/violet accents, and monospace labels throughout
  are meant to feel like the product itself, not a marketing wrapper around it.
- **No custom form or backend calls.** Every CTA is a link, since the
  assessment scope is the landing page, not the signup flow. This is called
  out explicitly as an assumption below rather than half-implemented.

## Assumptions made

- CodeHurdle's actual product (mock interviews, tracks, dashboard) doesn't
  exist yet as a real service — copy, stats, and testimonials in `content.ts`
  are illustrative placeholders written to be representative and specific,
  not generic filler, and should be swapped for real data before shipping.
- No brand guidelines or existing visual identity were provided, so the palette
  and typography above are a from-scratch identity for this brief.
- "Live Deployment" in the submission checklist means the marketing page only
  — no auth, no real signup, no backend.

## Future improvements

- Wire the "Start free" CTAs to an actual signup flow once one exists.
- Add an OG image and favicon set for real link-preview cards.
- Add a lightweight analytics hook on CTA clicks to measure section-level
  conversion once this ships to production traffic.
- Consider a light-mode toggle if user research shows a meaningful segment
  prefers it — the current dark palette is a deliberate default, not a
  constraint.

## Design rationale (for the walkthrough video)

Palette: `ink #0B0E14` background, `paper #E8E6DE` text, `signal #FFB020`
(amber, used for anything "cleared" or affirmative), `violet #7C6CF5`
(secondary accent), `slate-surface #161B24` for cards. Type: Space Grotesk for
display, Inter for body copy, JetBrains Mono for labels, stats, and the hero's
code sample — chosen so the page reads like the tool it's selling, rather than
a generic SaaS template.
