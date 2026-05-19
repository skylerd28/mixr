# Mixr

**Mixr** is a networking and profile platform for musicians and the wider music industry—think **LinkedIn for artists**. Members showcase their work, sound, and brand; venues, promoters, and peers discover them and move from discovery to conversation, collaboration, or booking.

This repository is in an early **demonstration** phase: the goal is a credible, well-structured first experience without a production backend or heavy integrations. Implementation should still follow solid engineering and UX practices so the demo can grow into a real product.

## Product pillars

### 1. Artist presence

Artists (and industry members who perform or create) can present:

- **Music** — releases, genres, instruments, links or embeds where appropriate.
- **Interests & identity** — influences, goals, communities they care about.
- **Work** — credits, gigs, sessions, teaching, other roles.
- **Brand** — visuals, tone, and a coherent story that reads as *them*, not a generic template.

The profile is both **resume** and **calling card**: scannable for bookers, skimmable for fans, deep enough for collaborators.

### 2. Discovery and outreach

Venue owners, other artists, labels, managers, and anyone in the ecosystem should be able to:

- **Find** profiles that match needs (genre, location, availability, vibe—exact filters will evolve).
- **Evaluate fit** from the public page before reaching out.
- **Act** via clear paths such as **message**, **collaboration request**, or **booking / gig inquiry** (exact mechanics may start as UI flows or stubs in the demo phase).

Trust and clarity matter: expectations for responses, availability, and what each action means should be communicated in the product copy and layout.

### 3. Customization

Artist pages should support **meaningful customization** within a consistent design system—for example:

- Layout or module choices (within guardrails).
- Accent colors, imagery, and featured content blocks.
- Emphasis on what each artist wants to lead with (e.g. tour dates vs. streaming vs. press).

Customization must not sacrifice **readability**, **accessibility**, or **performance**.

## Guiding principles

- **Industry-first language** — speak to musicians and bookers, not generic “users.”
- **Demo honesty** — label mocks, placeholders, and non-persistent flows clearly in code and UI where it matters for stakeholders.
- **Standards-ready** — structure and conventions that make it straightforward to add auth, APIs, and real messaging later.

## Local development

The UI is a **Vite + React + TypeScript** app with **Tailwind CSS** and **React Router**.

```bash
npm install
npm run dev
```

Static branding lives in `public/` (`mixr-favicon.png` for the tab icon; `mixr-mark.svg` for other uses). Artist imagery for the demo profile is loaded from the `assets/` folder at the repo root via the `@brand/*` path alias.

## Repository layout

- `src/components/layout/` — app shell and **sidebar** (shared across routes).
- `src/components/profile/` — profile page sections.
- `src/pages/` — routed views; non-profile routes are lightweight placeholders.
- `assets/` — reference photos and brand-related raster assets.
- `.cursor/rules/` — Cursor rules for agents and contributors.

## Cursor rules

Persistent guidance for AI and humans working in this repo:

| Rule | Purpose |
|------|--------|
| [`mixr-product`](.cursor/rules/mixr-product.mdc) | Product vision, personas, and feature boundaries |
| [`mixr-engineering`](.cursor/rules/mixr-engineering.mdc) | Quality bar, demo phase, and implementation standards |

## License

Add a license when you are ready to open-source or distribute the project.
