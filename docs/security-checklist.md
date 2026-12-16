# Security checklist

Context (checked December 1, 2026): npm has seen a sharp rise in supply chain attacks in 2026, including
self-spreading worms that steal npm and GitHub tokens. Next.js has had frequent security releases,
and Vercel reported an incident in April 2026 in which environment variables not marked "sensitive" were exposed
for some customers. Versions and advisories change quickly, so verify the latest before building.
Latest Next.js security release I found: November 3, 2026, patched in 16.4.5 and 15.5.29.
Update 2026-12-16: Next.js 16.5.2 (December 15, 2026) fixes several more advisories; the project starts on 16.5.2. Check the Next.js blog
and the GitHub advisories for anything newer, and use the newest patched version.

## Dependencies
- [ ] Run the package vetting steps in CLAUDE.md before adding or updating any package.
- [ ] Follow the dependency policy in CLAUDE.md: fewer packages means a smaller attack surface.
- [ ] Use the latest patched Next.js and React. Subscribe to Next.js and Vercel security announcements.
- [ ] Commit the lockfile. Install in CI and on Vercel with the lockfile enforced (`npm ci`, or the equivalent).
- [ ] Keep dependencies minimal. Prefer a few well-known packages; do not add a package for something small.
- [ ] Before adding a package, check its maintainers, recent releases, and download history.
- [ ] If the package manager supports it, set a minimum release age so brand-new versions are not installed immediately.
- [ ] Be aware that some attacks run at import time, not in install scripts, so ignoring install scripts is not enough on its own.
- [ ] Enable Dependabot (or similar) for security updates, and review each update before merging.
- [ ] Run `npm audit` regularly, and treat a high-severity finding as a reason to upgrade.

## Accounts and secrets
- [ ] Two-factor authentication or passkeys on npm, GitHub, Vercel, and the email account tied to them.
- [ ] Review which third-party apps have OAuth access to GitHub, Google, and Vercel; remove any not in use.
- [ ] Mark every secret in Vercel as "sensitive". Rotate any secret that was stored before it was marked sensitive.
- [ ] Never prefix a secret with `NEXT_PUBLIC_`; that exposes it to the browser.
- [ ] Keep secrets out of the repo, commit history, and CI logs. Use a secret scanner (for example GitHub secret scanning).
- [ ] Use scoped, short-lived tokens where possible, and publish nothing to npm from this project.

## Build and CI
- [ ] If using GitHub Actions: give workflows the minimum permissions, pin third-party actions to a commit SHA,
      and never run untrusted pull request code with access to secrets.
- [ ] Protect the main branch and require review or checks before merge.

## App
- [ ] Contact form: validate input on the server, add a honeypot field and rate limiting, and never trust client data.
      Store the email provider's API key as a sensitive environment variable, used only on the server.
- [ ] Restrict image optimization (`remotePatterns`) to hosts you control. Leave SVG handling at its safe default.
- [ ] Add security headers (a Content Security Policy, `X-Content-Type-Options`, `Referrer-Policy`) and test that the site still works.
- [ ] Use privacy-friendly analytics or none, and no third-party scripts that are not needed.
- [ ] Link-check and proofread before launch: dead links and typos hurt credibility.

## Ongoing
- [ ] Check for Next.js and dependency updates at least monthly, and right away after a security announcement.
- [ ] If a dependency you use is reported compromised: stop installing, revoke and rotate tokens from a clean machine,
      rebuild from the lockfile, and review the Vercel and GitHub activity logs.
