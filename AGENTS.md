# Context & Brand Rules

## Positioning
- Headline: "Full-Stack Engineer, AI-augmented"
- Methodology: "agentic development with Claude Code" — NEVER write or say "vibecoding".
- Never imply a completed degree.
- Tone: technical, architecture-first, pragmatic, metric-driven.

## Design tokens (do not invent new colors — see `docs/superpowers/specs/2026-07-23-portfolio-design.md` in the `ai-job-search` repo for the full rationale)
- Canvas: #0B0F19 · Surface: #161E2E · Border: #2A3547
- Text primary: #F8FAFC · Text secondary: #94A3B8
- Accent (decorative, the only one): #F59E0B
- Accent (semantic — build/CI/test-passing status ONLY, never decorative): #10B981
- Fonts: Geist Sans (headings/UI), Geist Mono (code/metrics)
- Theme is dark-only. No light variant, no toggle.

## Anti-patterns (do not reintroduce)
- No blue/purple gradients, no faceted/3D-bevel logo treatment, no more than the two accents above.
- No centered-by-default layouts as a fallback.
- Prefer static `.astro` components; use React islands only where interactivity is required.

## Stack notes
- Astro 7 — Content Layer API: `glob()` loader in `src/content.config.ts`, `render(entry)`, `entry.id`. The legacy `entry.slug` / `entry.render()` API does not exist here.
- Tailwind CSS v4 via `@tailwindcss/vite` — tokens live in `@theme` inside `src/styles/global.css`. There is no `tailwind.config.*` file.
- Style with the token classes (`bg-canvas`, `bg-surface`, `border-border-subtle`, `text-text-primary`, `text-text-secondary`, `text-accent`, `text-accent-semantic`) — never `neutral-*`/`gray-*`, never `dark:` variants.
- i18n: EN is canonical at `/`, PT at `/pt/*`. A missing PT translation falls back to the EN entry silently — never a 404.

## Verification
`npm run verify` = build + EN/PT parity check + external link check. It gates any deploy.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
