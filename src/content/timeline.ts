import type { Counter, TimelineEntry } from "./types";

/** Change this whenever anything on the page changes. */
export const timelineUpdated = "2027-01-01";

/** Plans live here and nowhere else. Keep it to three. When one happens, move it into `timeline`. */
export const upNext: string[] = [
  "Cobblemon Grand Prix: release",
  "The Grate Escape: shop update",
  "Unnamed group dev project",
];

/**
 * Newest first. Only things that have happened, each with one line worth reading: an opinion, a lesson or a result.
 * Be picky. A book or game goes in when there is something to say about it.
 */
export const timeline: TimelineEntry[] = [
  {
    date: "2026-12",
    tag: "Project",
    title: "Built this website",
    href: "/projects#personal-website",
    line: "Almost no dependencies, and every package is vetted before it goes in.",
  },
  {
    date: "2026",
    tag: "Project",
    title: "Released Terramon v2.0",
    href: "https://www.curseforge.com/minecraft/modpacks/terramon-cobblemon",
    line: "More than 170 mods, and most of the work is making them feel like one game.",
  },
  {
    date: "2026",
    tag: "Book",
    title: "[A book you finished]",
    line: "[What you thought of it, in one blunt line.]",
  },
  {
    date: "2026-05",
    tag: "Work",
    title: "Joined 416 Automation as a Software Developer",
    line: "I build the software that runs inside automotive testing equipment.",
  },
  {
    date: "2025",
    tag: "Project",
    title: "Made Shelter in Place",
    href: "/projects#shelter-in-place",
    line: "Mobs aren't playing as nice as they used to.",
  },
  {
    date: "2025",
    tag: "Project",
    title: "Started on Chrollo for Don't Starve Together",
    href: "/projects#chrollo-dst",
    line: "Steal the boss's best move. Keep it.",
  },
  {
    date: "2024-09",
    tag: "Work",
    title: "Started an internship at Tenamint",
    line: "I redesigned and rebuilt a fan engagement mobile app from top to bottom.",
  },
  {
    date: "2024",
    tag: "School",
    title: "Built Buster, the laser tag robot",
    line: "In the final, Buster landed a long shot in the last five seconds.",
  },
  {
    date: "2023-09",
    tag: "Work",
    title: "Started an internship at Lab2Client",
    line: "I built the pilot website for a startup that gets university researchers access to equipment.",
  },
  {
    date: "2022",
    tag: "Project",
    title: "Released Deepslate Tweaks",
    href: "/projects#deepslate-tweaks",
    line: "Not enough to be interesting, just enough to be a time sink. It has since passed 400,000 downloads.",
  },
  {
    date: "2022",
    tag: "Project",
    title: "Released Dynamic Mining, my first mod ever",
    href: "https://www.curseforge.com/minecraft/mc-mods/dynamic-mining",
    line: "Now retired. Looking back, I don't feel it adds much to the game.",
  },
  {
    date: "2021",
    tag: "Project",
    title: "Started The Grate Escape",
    href: "/projects#the-grate-escape",
    line: "I just wanted to make a mobile game.",
  },
];

/** Things I'm partway through. Keep it to four. A finished one moves into `timeline`. */
export const counters: Counter[] = [
  { label: "LeetCode", value: "[number]", detail: "questions solved" },
  { label: "Books", value: "Book 2", detail: "of The Witcher: Sword of Destiny" },
  { label: "Game", value: "[how far in]", detail: "Clair Obscur: Expedition 33" },
  { label: "Show", value: "[season]", detail: "[show name]" },
];
