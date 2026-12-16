# Website design and styling guide

Dec 11, 2026 · @Someone

## Design principles

The site should feel like a calm, well-made workshop run by a real person: sophisticated and business casual, never goofy, never generic. It is a hub for recruiters, hiring managers, and developers, who skim first and read only if the first screen earns it.

**The feeling:** calm, grounded, confident, warm. Evergreen and warm off-white do the calming. Personality comes from the writing and a few small human details, not from decoration.

**Rules every choice follows:**

1. **Proof of humanness plus proof of work.** A real photo, first-person stories, honest admissions, and real projects with links. Nothing that looks generated or stock.
2. **Skimmable in seconds.** Clear headings, one idea per section, a simple first screen.
3. **Restraint.** One accent color, one dark band per page, no heavy animation, no decorative clutter.
4. **Contrast on purpose.** Light pages with a single deep green block for depth and rhythm.
5. **Readable everywhere.** Comfortable text size, strong contrast, large tap targets, and a layout that works on a phone first.
6. **Light and dark are equals.** Both are designed, not inverted.

## Color

One evergreen accent on warm neutrals, with a deep green band for depth. Both modes keep the same roles.

| Role | Light | Dark | Used for |
| --- | --- | --- | --- |
| Background | #FAF7F2 | #0F1713 | Page |
| Text | #22282A | #EDEAE3 | Body and headings |
| Muted text | #3F4A45 | #B4C8BF | Secondary text, dates |
| Surface | #FFFDF9 | #17211C | Cards |
| Tint | #EAF0EB | #1A2A22 | Roadmap tray, soft panels |
| Border | #E4DED2 | #26352D | Dividers, card edges |
| Control border | #82A395 | #5E8672 | Outlined buttons, pills |
| Accent | #05472A | #9CC9B0 | Links, buttons, italic emphasis |
| Text on accent | #FAF7F2 | #0E2A1F | Button labels |
| Dark band | #0E2A1F | #1D3D2F | The Now section |

**Usage rules**

- Accent is the only brand color. Use it for links, the primary button, active states, and the one italic emphasized word per headline.
- Exactly one dark band per page, which on Home is the Now section. The footer stays light; a dark footer next to a dark band looked heavy.
- Dark mode follows the visitor's system setting and has a manual toggle.
- Text contrast is at least 4.5:1 everywhere. Measured in dark mode: body 15.2:1, muted 10.4:1, accent 9.9:1.
- Never rely on color alone. Status and active states also change fill, outline, or underline.

## Typography

Three typefaces, each with one job.

| Role | Font | Where |
| --- | --- | --- |
| Headings | Fraunces (serif), semibold | Page titles, section titles, project names |
| Body | Inter (sans), regular and medium | Paragraphs, buttons, navigation |
| Labels | JetBrains Mono, regular | Dates, tags, status badges, small caps-style labels |

**Scale (mobile / desktop)**

| Element | Mobile | Desktop |
| --- | --- | --- |
| Hero headline | 34px | 56px |
| Section title | 26px | 32px |
| Card title | 20px | 22px |
| Body | 17px, line-height 1.6 | 17px, line-height 1.6 |
| Mono label | 12px, uppercase, wide letter-spacing | 12px |

**Text treatment**

- Each headline carries one italic word or phrase in the accent color. That is the signature move.
- Project cards have a one-line italic serif aside under the title, like a muttered side comment.
- Lines run 60 to 75 characters. Body text is left-aligned, never justified.
- Links are accent-colored and underlined, with generous offset so they stay legible.
- Headings are medium-weight and tight, never heavy bold. Fonts are self-hosted.

## Layout, spacing, and navigation

**Layout**

- Content is centered with a 1120px maximum width and 40px side padding (20px on mobile). Bands and the header run edge to edge.
- Generous vertical rhythm: about 80px between sections on desktop, 56px on mobile. White space is part of the calm.
- Corner radii: 8px for buttons, 12px for cards, 16px for large panels, fully round for filter pills.
- Cards are flat: a 1px border and a soft surface color, with at most a faint shadow on hover.
- Two-column layouts on desktop (heading left, text right) collapse to a single stack on mobile.

**Navigation**

- Desktop: the name on the left, four links on the right (Home, Projects, Roadmap, Contact). The current page is bold and underlined.
- Mobile (under about 720px): the name plus a labeled "Menu" button with a three-line icon. It opens a full-width panel with large rows, and the label becomes "Close".
- Navigation stays visible on desktop because hidden navigation is harder to find, which is the reason the links are not tucked behind an icon there.
- The header is simple and stays at the top of the page. It does not follow the visitor with a heavy bar.
- Tap targets are at least 44px tall.

## Components

| Component | Look |
| --- | --- |
| Primary button | Accent fill, light text, 8px radius, at least 48px tall, semibold. One per screen area. |
| Text link button | Accent text, underlined, used beside the primary button (for example the résumé link). |
| Filter pill | Fully rounded, 44px tall. Inactive: outlined. Active: accent fill with light text. |
| Card | Surface color, 1px border, 12px radius, 24px padding (20px on mobile). |
| Tag | Monospace 12px, 1px outline, 4px radius. Technologies and categories. |
| Status badge | Monospace uppercase, 4px radius. In progress: filled accent. Planned: outlined. Paused: dashed outline. Shipped: tint fill with accent border. |
| Roadmap tray | Tint background, 16px radius, holds 3 to 5 roadmap items. |
| Now band | Full-width deep green, three columns each topped by a thin rule, small mono labels in a light green. |
| Photo | Rounded rectangle, real photograph, no filters. A dashed placeholder until supplied. |
| Form field | Visible label above, 1px control border, 8px radius, clear focus ring in the accent color. |

Focus rings are visible on everything interactive. Hover states are subtle: a slightly darker accent or a thicker underline, no movement.

## Page-by-page design

There are four pages: Home, Projects, Roadmap, and Contact. Each opens with a small mono label, a serif headline with one italic accent word, and a line of intro.

**Home**

1. Hero: headline, one short paragraph, a primary button ("See what I've built"), a text link to the résumé, and a real photo at right (below the buttons on mobile).
2. About: heading left, two short paragraphs right.
3. Now band: the deep green block with Working on, Playing, and Reading, and a link to the Roadmap.
4. Things I've built: two featured project cards and an "All projects" link.
5. Where I've worked: a compact list of dates, role and company, and a "The work" link. Light footer below.

**Projects**

- Filter pills across the top: All, Work, Personal, Mods, Open Source.
- Cards with category and year in mono, title, an italic aside, a short story, tech tags, and links.
- Work entries stay short and safe to publish: the problem, what I did, tech, and an optional takeaway.

**Roadmap**

- Intro, then the roadmap tray: status badges, titles, target quarter, and a "Last updated" date.
- A pinned post on how I use AI, with an accent left border.
- The log below, with filters (Project, Learning, Work, Life, Looking back) and dated entries. Backdated posts say when they were written and what time they are about.

**Contact**

- A short intro, then a form beside a card with the email address, the résumé button, and social links. On mobile the email card comes before the form.

Screenshots of every page in light and dark are in the handoff package.

## Voice, imagery, and what to avoid

**Voice**

First person, plain, and direct. An enthusiastic storyteller with a blunt streak: open with the moment or the problem, let excitement come from specifics, and say plainly what went wrong or what is still unknown. About one wink per section. Buttons sound like a person ("See what I've built"), not a template ("View projects").

**Imagery**

- One real photo of the owner. Screenshots of real projects, never mockups of invented ones.
- No stock photography, no abstract gradients or blobs, no decorative icon sets.
- Small human details earn their place: a hand-written aside, an honest "what I'd change" line, the "Built by hand" footer note.

**Avoid**

- The word "passionate", stacked exclamation marks, and self-deprecating jokes about skill.
- Skill progress bars and keyword clouds.
- Tutorial clones presented as original work, and dead links.
- Heavy animation, autoplay, parallax, and scroll-jacking.
- Stale content: show "Last updated" dates and keep them true.
- Placeholder text left in place at launch.

**Credibility**

Real projects with live demos and source links, an honest description of the owner's role, and case studies that cover the problem, the approach, what went wrong, and what they would change.
