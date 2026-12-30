import type { PinnedPost, RoadmapGroup } from "./types";

/** The quarter each roadmap covers, shown in its heading. */
export const roadmapQuarter = "Q1 2027";
export const previousRoadmapQuarter = "Q4 2026";

export const roadmapUpdated = "2026-12-30";

/**
 * What I plan to build, read and practice this quarter, grouped by area. Keep each area to about four items.
 * To show progress, update `progress` and `status` here, and `roadmapUpdated` above.
 */
export const roadmap: RoadmapGroup[] = [
  {
    area: "Projects",
    items: [
      { status: "In progress", title: "Cobblemon Grand Prix: release" },
      { status: "In progress", title: "The Grate Escape: shop update" },
      {
        status: "Shipped",
        title: "Website portfolio: release",
        link: { label: "See the project", href: "/projects#personal-website" },
      },
      { status: "Planned", title: "Unnamed group dev project" },
    ],
  },
  {
    area: "Reading",
    items: [
      { status: "In progress", title: "Sword of Destiny, by Andrzej Sapkowski" },
      { status: "Planned", title: "[Next book, and its author]" },
    ],
  },
  {
    area: "Practice",
    items: [{ status: "Planned", title: "LeetCode questions", progress: "[number] of [goal] solved" }],
  },
];

/** The roadmap before this one, with each status as it stood then. When `roadmap` is replaced, move the old items here. */
export const previousRoadmap: RoadmapGroup[] = [
  {
    area: "Projects",
    items: [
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
    ],
  },
];

export const pinned: PinnedPost = {
  title: "How I use AI, and where I don't",
  body: "[A short, honest note: where AI helps you, where you deliberately don't use it, and why you wrote this page yourself.]",
};
