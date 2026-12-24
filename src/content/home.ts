import type { Now, Role } from "./types";

export const hero = {
  /** The headline is split so the accent phrase can be italic. */
  headlineStart: "I build [the things you use], and I'll tell you the ",
  headlineAccent: "whole story",
  headlineEnd: ".",
  intro:
    "[One or two sentences: what you build, what you're best at, and how you work. Plain, direct, a little excited.]",
  /** Set to an image in public/ (e.g. "/photo.jpg") once supplied. */
  photo: null as { src: string; alt: string } | null,
};

export const about = [
  "[Start with a short story: how you got into building software. Say what actually gets you excited, and be blunt about what you're still figuring out.]",
  "[Outside of code: the specific, slightly odd details. What you do on a weekend, what you'd talk about for an hour.]",
];

export const now: Now = {
  updated: "2026-12-17",
  workingOn:
    "[What you're building right now, and the one thing that's giving you trouble.]",
  playing: "Clair Obscur: Expedition 33. [Your real opinion of it so far.]",
  reading: "Sword of Destiny, the second Witcher book by Andrzej Sapkowski. [What it's making you think.]",
};

export const roles: Role[] = [
  { start: "[Start]", role: "[Role]", company: "[Company]" },
  { start: "[Start]", end: "[End]", role: "[Role]", company: "[Company]" },
  { start: "[Start]", end: "[End]", role: "[Role]", company: "[Company]" },
];
