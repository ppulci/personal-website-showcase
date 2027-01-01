# Personal website

My portfolio: what I've built, what I'm working on, and how to reach me.

Built with Next.js 16 (App Router), React 19 and TypeScript, styled with plain CSS, and hosted on Vercel.
Every page is prerendered as static HTML.

## Principles

- **Few dependencies, all vetted.** The site's runtime dependencies are `next`, `react` and `react-dom`.
  No UI kit, CSS framework, icon set, date library or third-party script. Every package goes through the
  vetting checklist in [`CLAUDE.md`](CLAUDE.md) before it is added.
- **Supply-chain hardening** in [`pnpm-workspace.yaml`](pnpm-workspace.yaml): new releases are held back for
  7 days, installs fail on a publisher trust downgrade, install scripts are blocked unless listed, and
  transitive dependencies can't come from git or tarball URLs.
- **Accessible by default.** Semantic HTML, a skip link, visible focus, 44px touch targets, and
  automated axe checks against WCAG 2.2 AA in both light and dark themes.
- **Light and dark are equals.** The theme follows the system setting, with a toggle that remembers the choice
  and an inline script that applies it before first paint (no flash).

## Working on it

Requires Node 26 (see `.nvmrc`) and pnpm.

```sh
pnpm install --frozen-lockfile
pnpm dev                    # http://localhost:3000
pnpm lint && pnpm typecheck
pnpm build && pnpm test     # Playwright: desktop + 390px mobile, incl. accessibility
pnpm check:placeholders     # lists [bracketed] placeholder copy left in the built pages
```

## Before launch

The privacy policy and contact form still need owner decisions. Everything left to do is in
[`docs/launch-checklist.md`](docs/launch-checklist.md).

## Where things are

| Path | What |
| --- | --- |
| `src/content/` | All site content as typed TypeScript. Adding a project or timeline entry means adding an entry. |
| `src/app/` | Pages: Home, Projects, Timeline, Contact, and a privacy policy (linked in the footer). |
| `src/components/` | Header, navigation, theme toggle, cards, filters. |
| `src/styles/tokens.css` | Design tokens (colors for both themes, type scale, spacing). |
| `e2e/` | Playwright end-to-end and accessibility tests. |
| `docs/` | Design handoff: spec, tokens, mockups, screenshots, security checklist. |
