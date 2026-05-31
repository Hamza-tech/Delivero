# Delivero — Project Brief

> Living doc. Evolves as the project gets clearer. Captures decisions, not filler.

## What it is

A **portfolio piece**: a premium, heavily-animated **marketing landing page** for a fictional delivery-logistics brand called **Delivero**. Not a real product — no backend, no auth. The craft and the motion *are* the product. The goal is simple: **impress.**

## The one-liner

Delivero — a premium, motion-driven landing page that makes delivery logistics feel fast, alive, and expensive.

## Goal & success

- Make a visitor go "wow" on basically every scroll.
- Demonstrate front-end craft: layout, type, color discipline, and scroll choreography.
- Stay fast and smooth (60fps, no jank) even while going loud on motion.

## Audience & action

It's a showcase, so the "audience" is really *anyone evaluating the work*. The on-page narrative still speaks to three delivery-world personas — **customers, riders, merchants** — but the primary feel-good CTA is **"Get started / Get the app."** Conversion isn't the point; the *experience* is.

## Structure (single page)

Navbar links become **scroll-anchored showcase sections** — not real apps. Working section list (order TBD as it evolves):

1. **Hero** — Delivero wordmark, bold statement, the mobile collage (`s-5`), scroll-reactive motion.
2. **Platform Dashboard** — animated showcase of the ops/control surface.
3. **Driver App** — on-road workflow showcase.
4. **Tracking** — live-visibility / map-style showcase.
5. **Demo** — guided end-to-end flow teaser.
6. **Opportunity** — Riders / Merchants / Career hover-reveal cards (already built).
7. **Download / CTA** + footer.

## Identity

- **Name:** Delivero (kill "Hungry Panda" / "Deliveroo" — pick one wordmark and commit).
- **Vibe:** **Awwwards / agency** — bold motion, scroll choreography, confident.

## Visual direction

- **Refined dark + one sharp accent.** Near-black canvas (off-black / zinc-950, never pure `#000`).
- **Accent:** sharp **amber** (default — harmonizes with existing warm/yellow imagery). Alt on the table: electric lime. One accent only, used with discipline.
- Generous whitespace, strong type hierarchy, tinted shadows (no neon glows).
- Reuse the images already in the project (`s-4`, `s-5`, rider/merchant/career).

## Motion (the flex)

**Go all out** — but performance-safe. Animate only `transform` / `opacity`.

- Scroll-driven reveals, staggered cascades, pinned/sticky sections.
- Parallax on hero + section imagery.
- Number counters, marquee/kinetic type, hover micro-interactions.
- Respect `prefers-reduced-motion`.

## Tech

- Vite + React + Tailwind (already scaffolded).
- Motion library TBD (likely Framer Motion for orchestration; possibly GSAP/ScrollTrigger for heavy scroll sequences — not mixed in the same tree).

## Non-goals

- No backend, database, auth, or real data.
- Not a multi-page app — one page only.
- Not food-menu / restaurant-ordering specific — it's logistics framing.

## Open questions (revisit later)

- Final accent: amber vs electric lime.
- Light-mode variant, or dark-only? (Leaning dark-only for focus.)
- Add stats/social-proof and testimonials sections, or keep it lean?
- Motion stack: Framer Motion only, or add GSAP for the big scroll set-pieces?

## Decisions log

- 2026-05-29 — Portfolio piece, not a real product.
- 2026-05-29 — Single page; navbar links = scroll sections.
- 2026-05-29 — Name = Delivero.
- 2026-05-29 — Direction = refined dark + one sharp accent (amber default).
- 2026-05-29 — Motion = Awwwards-grade, full scroll choreography, performance-safe.
