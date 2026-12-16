import type { LogEntry, PinnedPost, RoadmapItem } from "./types";

export const roadmapUpdated = "[date]";

/** Keep it to three to five items. Future plans live here, never as dated log posts. */
export const roadmap: RoadmapItem[] = [
  { status: "In progress", title: "[Roadmap item]", target: "[quarter]" },
  { status: "Planned", title: "[Roadmap item]", target: "[quarter]" },
  { status: "Paused", title: "[Roadmap item]", note: "[One honest line on why.]" },
  {
    status: "Shipped",
    title: "[Roadmap item]",
    link: { label: "See the project", href: "/projects" },
  },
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
