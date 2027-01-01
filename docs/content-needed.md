# Content still needed from the owner

What the site is waiting on, as of 2026-12-24. This repo is public, so this file lists questions only.
Answers go in the owner's private notes (`docs/INFO_FILL.txt`, ignored by git), then into the site.
Question numbers match that file. Tick items off here as they reach the site.

## Home (`src/content/home.ts`)
- [x] 1.4 Life outside code: what you do, and what you could talk about for an hour.
- [x] 1.8 Work history: start, end, role and company for each job.
- [x] One line per job: what you mainly did there.
- [ ] A real photo, saved as `public/photo.jpg`.
- [ ] The résumé, saved as `public/resume.pdf`. The download link is broken until then.

## Projects (`src/content/projects.ts`)
- [x] 2.1 Cobblemon Grand Prix: one-line aside.
- [x] 2.2 Cobblemon Grand Prix: who it's for, and the part you're proudest of.
- [x] 2.3 This website: one-line aside.
- [x] 2.4 Chrollo: one-line aside.
- [x] 2.5 The Grate Escape: one-line aside.
- [x] 2.6 Dynamic Mining: on the site, described as retired.
- [x] Buster: which parts you built or coded yourself.
- [ ] 2.7 Any projects that are missing.
- [x] 2.8 Work project: entry removed, jobs are covered on Home.
- [ ] 2.9 One open source contribution, or remove the entry.

## Timeline (`src/content/timeline.ts`)
- [ ] 3.1 LeetCode questions solved, and Witcher books read out of how many. "Still going" is hidden until then.
- [ ] 3.2 One or two books or games finished, each with a one-line opinion.
- [ ] 3.3 Rough months for the projects, and the start and end of the degree.
- [x] 3.4 Approve the draft intro line and search description.

## Contact and footer
- [ ] 4.1 What you're open to hearing about (`src/app/contact/page.tsx`).
- [ ] 4.2 How quickly you usually reply (`src/app/contact/page.tsx` and `ContactForm.tsx`).
- [x] 4.3 LinkedIn profile link (`src/content/site.ts`).
- [x] 4.4 At least one fun fact (`src/content/funFacts.ts`).

## Decisions
- [ ] 5.1 Email provider for the contact form. **Blocks launch.**
- [ ] 5.2 How long contact messages are kept.
- [ ] 5.3 Privacy policy effective date.
- [ ] 5.4 Domain name.
- [ ] 5.5 Whether to use the name wordplay idea, and where.
- [ ] 5.6 Whether page intros and search descriptions should be drafted for the owner to approve.

Run `pnpm build && pnpm check:placeholders` to see the placeholders still on the site.
See `launch-checklist.md` for everything else that must happen before launch.
