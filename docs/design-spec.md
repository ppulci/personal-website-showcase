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
- Desktop: name on the left, links on the right (Home, Projects, Roadmap, Contact), current page bold and underlined.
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
   under each label (files in `public/now/`), and a link "See what's coming up next" to `/roadmap`.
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

## Roadmap (`/roadmap`)
Top to bottom:
1. Intro.
2. **Roadmap tray:** 3-5 items with a status badge, title, and target quarter. Show "Last updated [date]".
   Badges: In progress (filled accent), Planned (outlined), Paused (dashed outline, with one honest line why),
   Shipped (tint background, accent border, links to the project). A "Past roadmaps" link goes below.
3. **Pinned post:** "How I use AI, and where I don't", with an accent left border.
4. **The log:** filter pills (All, Project, Learning, Work, Life, Looking back) and dated entries newest first.
   Entry: date and tag (mono), title (serif), short text. Backdated posts are tagged "Looking back" and show
   "Written [real date], about [earlier date]". Future plans live only in the roadmap, never as dated posts.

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
- **Status badge:** mono, uppercase, 4px radius (see Roadmap).
- **Tray:** `--tint` background, 16px radius, holds roadmap items and the photo placeholder.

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
