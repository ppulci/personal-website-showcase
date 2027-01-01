# Design spec

Screenshots live in `docs/orig_claude_design/screenshots/`. Tokens live in `docs/orig_claude_design/tokens.css` (the app uses a copy in `src/styles/tokens.css`).
Note: the screenshots were rendered without web fonts, so headings and body show a fallback serif and sans.
The real fonts are Fraunces, Inter, and JetBrains Mono.

## Layout rules
- Content max width 1120px, centered, 40px side padding on desktop and 20px on mobile.
- Text lines stay around 60-75 characters, even on wide screens.
- Body 17px, line-height 1.6, left-aligned. Headings are medium-weight serif, never heavy bold.
- One accent color (evergreen). Links are accent-colored and underlined.
- One dark band per page at most (the Now band on Home). The footer stays light.

## Navigation
- Desktop: name on the left, links on the right (Home, Projects, Timeline, Contact), current page bold and underlined.
- Mobile (under ~720px): name on the left, a labeled "Menu" button with a three-line icon on the right.
  The button opens a full-width panel under the header with 56px rows; the label becomes "Close" while open.
  Use `aria-expanded` and make the panel keyboard reachable. Research (Nielsen Norman Group) found hidden navigation
  hurts discoverability, which is why desktop shows the links.

## Home (`/`)
Order: header, hero, About, Now band, featured projects, experience list, footer.
1. **Hero:** small mono label ("Software developer · [City]"), headline, then a smaller italic accent-colored aside on its own line,
   one short paragraph, primary button ("See what I've built") and a text link to the résumé PDF.
   On desktop the photo (340x420, rounded) sits to the right; on mobile it goes below the buttons at about 200px tall.
2. **About:** heading on the left, two short paragraphs on the right (stacked on mobile). Keep it brief.
3. **Now band:** full-width dark green band. Heading "Now", "Updated [date]" on the right, three columns
   (Working on, Playing, Reading) with a thin rule above each and one 180px-tall image
   under each label (files in `public/now/`), and a link "See what's coming up next" to `/timeline`.
   Three columns on desktop, stacked on mobile, edge to edge.
4. **Things I've built:** two project cards side by side (one column on mobile), plus an "All projects" link.
5. **Where I've worked:** one row per job: dates (mono), then company (serif), role (accent) and a one-line summary, each on its own line. No links.
6. **Footer:** "fun fact: ..." (all lowercase to stay low-key, one picked at random on each page load; replaces the name and year in the mockups), GitHub, LinkedIn, Privacy Policy,
   and "© 2026 Peter Pulcini" (year of first publication) under those links (bottom right on desktop). Each fact ends with a "prove it." link to its source. Small (13px) and softened on purpose: present, never the star of the show.

## Projects (`/projects`)
- Intro: mono label, page headline with one italic word, one line of intro.
- Filter pills: All, Personal, Mods, Open Source. Client-side filtering, one pill active at a time.
  On mobile the pills scroll horizontally in one row.
- Project card: category and year (mono), title, one italic aside in accent color, a short story (what you wanted,
  what broke, what you'd change, outcome), tech tags, links (live demo, code, download, release notes).
- No work projects here: jobs are covered by the one-line summaries on Home.

## Timeline (`/timeline`)
Shows how the owner got here and what they're like, not just plans. Replaces the Roadmap page and its log in the mockups (owner's choice).
1. Intro.
2. **Up next:** up to three plans in a tray, with "Last updated [date]". Plans appear nowhere else on the page.
3. **So far:** things that have happened, newest first, grouped by year along a thin vertical line with a dot per entry.
   Entry: type tag and month if known (mono), title (serif, linked where there's something to see), and one line of opinion, lesson or result.
4. **Still going:** three long-running totals (mod downloads, LeetCode, a book series), updated by hand. Hidden until at least two are ready. Words and numbers, no progress bars.
   Nothing here repeats the Now band on Home, which covers the current book and game.

## Contact (`/contact`)
- Intro, then two columns on desktop: the form (name, email, message, "Send message") and a side column with
  the résumé download button, and social links.
- No email address anywhere on the site (owner's choice, to avoid scrapers). The mockups still show one.
- Mobile order: intro, form, résumé button, socials.
- Every field has a visible label. The form needs real delivery and spam protection (open decision).

## Components
- **Primary button:** accent background, `--on-accent` text, 8px radius, 48px min height, 600 weight.
- **Pill filter:** 44px min height, fully rounded; active uses accent fill.
- **Card:** `--surface` background, 1px `--border`, 12px radius, 24px padding (20px on mobile).
- **Tag:** mono 12-13px, 1px `--tag-border`, 4px radius.
- **Tray:** `--tint` background, 16px radius, holds the Up next items and the photo placeholder.

## Writing voice (for placeholder replacement and any microcopy)
First person, plain, direct. An enthusiastic storyteller with a blunt streak: open with the moment or problem,
let excitement come from specifics, say plainly what went wrong and what is still unknown.
Avoid "passionate," stacked exclamation marks, and self-deprecation. About one wink per section.
Button text should sound like a person ("See what I've built"), not "View projects".

## Credibility rules (from research)
Real projects with live demos and source links; honest descriptions of the owner's role (reviewers check Git history);
case studies cover problem, approach, challenges, outcome, and what they'd change.
No tutorial clones, dead links, skill progress bars, heavy animation, stale content, or typos.
Recruiters skim in seconds, so keep headings clear and the first screen simple.
