import type { LogEntry, PinnedPost, RoadmapItem } from "./types";

/** The quarter each roadmap covers, shown in its heading. */
export const roadmapQuarter = "Q1 2027";
export const previousRoadmapQuarter = "Q4 2026";

export const roadmapUpdated = "2026-12-29";

/** Keep it to three to five items. Future plans live here, never as dated log posts. */
export const roadmap: RoadmapItem[] = [
  { status: "In progress", title: "Cobblemon Grand Prix: release" },
  { status: "In progress", title: "The Grate Escape: shop update" },
  {
    status: "Shipped",
    title: "Website portfolio: release",
    link: { label: "See the project", href: "/projects#personal-website" },
  },
  { status: "Planned", title: "Unnamed group dev project" },
];

/** The roadmap before this one, with each status as it stood then. When `roadmap` is replaced, move the old items here. */
export const previousRoadmap: RoadmapItem[] = [
  {
    status: "Shipped",
    title: "Deepslate Tweaks 26.3",
    link: { label: "See the project", href: "/projects#deepslate-tweaks" },
  },
  {
    status: "Shipped",
    title: "Terramon modpack v2.0",
    link: { label: "CurseForge", href: "https://www.curseforge.com/minecraft/modpacks/terramon-cobblemon" },
  },
  { status: "Planned", title: "Cobblemon Grand Prix" },
];

export const pinned: PinnedPost = {
  title: "How I use AI, and where I don't",
  body: "[A short, honest note: where AI helps you, where you deliberately don't use it, and why you wrote this page yourself.]",
};

/** Newest first. */
export const log: LogEntry[] = [
  {
    date: "[Date]",
    tag: "Project",
    title: "[Release or dev update title]",
    body: "[Two or three sentences: what shipped, what broke on the way, what's next.]",
  },
  {
    date: "[Date]",
    tag: "Learning",
    title: "[Something you're picking up, or something that broke]",
    body: "[Short and blunt: what you tried, what failed, what finally worked.]",
  },
  {
    date: "[Date]",
    tag: "Life",
    title: "[A hobby, a game, a book, a small story]",
    body: "[A few sentences in your own voice.]",
  },
  {
    date: "[Earlier date]",
    tag: "Looking back",
    title: "[A retrospective on an older project]",
    written: "[real date]",
    body: "[What you remember, and what you would do differently now.]",
  },
  {
    date: "[Date]",
    tag: "Work",
    title: "[An NDA-safe lesson from work]",
    body: "[The lesson, with no proprietary detail.]",
  },
];
