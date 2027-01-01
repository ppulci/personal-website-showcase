# Personal website: build brief

@AGENTS.md

You are building the owner's personal website from the design files in `docs/orig_claude_design/`.
Read this file, then `docs/design-spec.md` and `docs/security-checklist.md`, then look at `docs/orig_claude_design/screenshots/`.

## What this site is
A résumé-style personal brand site for a software developer. Its job is to show recruiters, hiring managers,
and fellow developers what the owner has done and can do, and to show a real person behind it.
Core principle: **proof of humanness plus proof of work.** It must never look like AI-generated polish or exaggeration.

## Tone and look
Sophisticated, grounded, warm, credible, personal: business casual, never goofy.
Calm evergreen on warm off-white, one accent color, restrained layout. Personality lives in the writing
(an enthusiastic storyteller with a blunt streak), not in gimmicks.

## Stack (decided by the owner)
Next.js with TypeScript, hosted on Vercel. Use the App Router. Fonts through `next/font/google`:
Fraunces (headings), Inter (body), JetBrains Mono (dates, tags, labels).
Suggested: keep Projects, Roadmap, and log posts as Markdown/MDX files in the repo, so adding a post is adding a file.

## Pages
`/` Home, `/projects` Projects, `/roadmap` Roadmap (roadmap plus dated log), `/contact` Contact.
Nav labels: Home, Projects, Roadmap, Contact.

## Rules
- Reproduce the screenshots closely: layout, spacing, type, color. Use `docs/orig_claude_design/tokens.css` as the source of truth for values.
- The `.dc.html` files in `docs/orig_claude_design/source/` are reference only. They use a canvas format that will not run as a website.
  Read them for exact CSS values and structure; rebuild everything as real React components.
- All copy in [square brackets] is placeholder. Do not invent real content, names, stats, projects, or testimonials.
  Keep placeholders obviously bracketed until the owner supplies real text.
- Light and dark mode both ship. Follow the system setting by default, with a manual toggle that remembers the choice.
- Mobile first. Design for 390px, check 360px. Desktop nav shows links; under ~720px it collapses to a labeled "Menu" button.
- Accessibility: semantic HTML, visible keyboard focus, 44px minimum touch targets, text contrast of at least 4.5:1,
  labels on every form field, `aria-expanded` on the menu button, a skip-to-content link.
- Keep it fast and light. No heavy animation, no skill progress bars, no tutorial-clone filler, no stock photos.
- Follow `docs/security-checklist.md` from the first commit.

## Open decisions (ask the owner, do not guess)
- Privacy policy (`/privacy_policy`): email provider, message retention period, and effective date. See `docs/launch-checklist.md`,
  which also says when the policy must be updated.
- Contact form delivery (email provider and spam protection).
- Domain name, analytics (privacy-friendly or none), and whether to add an RSS feed for the log.
- Résumé PDF and photo (owner supplies; the file path is `/resume.pdf`).
- Real copy, projects, roles, and roadmap items.

## Dependency policy (goal: as few external dependencies as possible)
- Allowed by default: next, react, react-dom, typescript, and the types they need. Everything else needs a one-line justification in the PR or commit message.
- Styling: plain CSS (CSS modules or one global file) driven by docs/orig_claude_design/tokens.css (copied into `src/styles/tokens.css`). No Tailwind, UI kit, or icon library; the three-line menu icon and any other icons are inline SVG.
- Fonts: self-hosted through next/font (no runtime requests to Google Fonts).
- No animation library, no date library (use Intl), no form library, no state library, no markdown pipeline unless the Roadmap log needs one (then pick one small, well-maintained option and say why).
- Content (projects, roadmap items, log entries) lives in typed TypeScript or JSON files in the repo, not a CMS or database.
- Contact form: one server route that sends through a single email provider's HTTP API using fetch (no SDK), or a mailto fallback. Add a honeypot by hand.
  Rate limiting: an in-memory counter does not work on Vercel serverless (each request may hit a fresh instance), so it must not be relied on.
  Start with Vercel's firewall rules if the plan allows; if real spam arrives, add a shared counter (e.g. Upstash Redis REST API via fetch, no SDK).
- Analytics: none by default. If wanted later, a privacy-friendly option or Vercel's built-in, decided by the owner.
- No third-party scripts, embeds, or CDNs at runtime. Everything the page needs is served from the site itself.
- Dev tooling stays small: eslint and prettier, plus **Playwright and @axe-core/playwright** for end-to-end and
  accessibility tests (owner-approved exception, 2026-12-16: dev-only, never shipped to visitors, and tests in CI are part of the showcase).
  They still go through the package vetting below. No unit-test framework unless real logic appears that needs one.
- Package manager is pnpm. Supply-chain rules live in `pnpm-workspace.yaml` (7-day minimum release age, trust-downgrade check,
  no exotic subdependencies, install scripts blocked unless listed in `allowBuilds`). Use `pnpm install --frozen-lockfile` in CI
  (the pnpm equivalent of `npm ci`). Any `minimumReleaseAgeExclude` entry must be version-pinned, dated, justified, and removed once it ages out.
- Before adding anything, ask: can this be about 20 lines of my own code? If yes, write it.

## Package vetting (required before any package is added)
Run these checks and record the result in the commit message or PR. If any check fails or is unclear, do not add the package; write the code yourself or ask the owner.
1. **Need:** confirm it isn't replaceable with about 20 lines of your own code or a built-in.
2. **Identity:** confirm the exact package name (watch for typosquats and look-alikes), the publisher, and the linked source repository. The npm page and repo should match.
3. **Health:** check for recent releases, multiple maintainers or a credible org, real usage, and no recent unexplained ownership change or sudden new version.
4. **Known vulnerabilities:** check the package and its whole dependency tree with `npm audit` and the GitHub advisory database. Prefer packages with few or no transitive dependencies.
5. **Install scripts:** look for `preinstall`, `install`, and `postinstall` scripts; inspect them. Anything that downloads or runs code is a reason to reject.
6. **Code review:** skim the published package contents (`npm pack` and inspect, or view the tarball), looking for obfuscated code, network calls, environment variable access, or file reads that don't fit its purpose. Compare against the repo source.
7. **Integrity:** install with the exact version pinned, commit the lockfile so its integrity hashes are recorded, and use `npm ci` afterwards. Check the diff of the lockfile for unexpected additions.
8. **Provenance:** where the registry shows provenance or signature verification (`npm audit signatures`), run it and require it to pass.
9. **Release age:** avoid versions published in the last several days, since most malicious releases are caught quickly.
Repeat checks 4, 5, 7, and 8 on every update, not just the first install.
