/**
 * Content types for the whole site. Adding a project or timeline entry
 * means adding an entry to one of the files in this folder.
 *
 * Dates are ISO strings ("2026-12-16" or "2026-12") once real content exists.
 * Until then they can hold a bracketed placeholder like "[Date]", which is shown as-is.
 */

export type Link = { label: string; href: string };

/** A footer fun fact. "prove it." links to `href`; `source` names it for screen readers. */
export type FunFact = { text: string; source: string; href: string };

export type ProjectCategory = "Personal" | "Mod" | "Open Source";

export type Project = {
  /** Stable id, used as the React key and for anchors (#slug). */
  slug: string;
  category: ProjectCategory;
  year: string;
  title: string;
  /** One-line italic serif aside under the title. */
  aside: string;
  /** What you wanted, what broke, what you'd change, and how it turned out. */
  story: string;
  tags: string[];
  links?: Link[];
  /** Shown in "Things I've built" on Home. Keep it to two. */
  featured?: boolean;
};

export type Role = {
  start: string;
  /** Omit while it's the current job; shown as "Present". */
  end?: string;
  role: string;
  company: string;
  /** One line: what I mainly did there. Keep it NDA-safe. */
  summary: string;
};

export type NowItem = {
  text: string;
  /** A file in public/now/. Give its real pixel size; CSS sets the display height. */
  image: { src: string; alt: string; width: number; height: number };
};

export type Now = {
  updated: string;
  workingOn: NowItem;
  playing: NowItem;
  reading: NowItem;
};

export type TimelineTag = "Project" | "Work" | "School" | "Book" | "Game" | "Show" | "Life";

export type TimelineEntry = {
  /** "2026-05", or just "2026" when the month isn't known. */
  date: string;
  tag: TimelineTag;
  title: string;
  /** Where the title links, if anywhere. */
  href?: string;
  /** One line: an opinion, a lesson or a result. */
  line: string;
};

/** Something countable that's still going, e.g. LeetCode, 42, "questions solved". */
export type Counter = { label: string; value: string; detail: string };
