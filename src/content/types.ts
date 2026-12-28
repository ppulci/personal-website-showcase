/**
 * Content types for the whole site. Adding a project, roadmap item or log post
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

export type RoadmapStatus = "In progress" | "Planned" | "Paused" | "Shipped";

export type RoadmapItem = {
  status: RoadmapStatus;
  title: string;
  /** Target quarter, e.g. "Q1 2027". Used for In progress and Planned. */
  target?: string;
  /** One honest line on why. Used for Paused. */
  note?: string;
  /** Link to the project. Used for Shipped. */
  link?: Link;
};

export type LogTag = "Project" | "Learning" | "Work" | "Life" | "Looking back";

export type LogEntry = {
  /** The date the post is about. Newest first. */
  date: string;
  tag: LogTag;
  title: string;
  body: string;
  /** For "Looking back" posts: the real date the post was written. */
  written?: string;
};

export type PinnedPost = {
  title: string;
  body: string;
};
