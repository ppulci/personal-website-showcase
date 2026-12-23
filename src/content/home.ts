import type { Now, Role } from "./types";

export const hero = {
  /** The headline is split so the accent phrase can be italic. */
  headlineStart: "You can get hands-on with everything I build, ",
  headlineAccent: "even the broken bits",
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
  updated: "[date]",
  workingOn:
    "[What you're building right now, and the one thing that's giving you trouble.]",
  playing: "[A game you're into, and a real opinion about it.]",
  reading: "[A book or article, and what it made you think.]",
};

export const roles: Role[] = [
  { start: "[Start]", role: "[Role]", company: "[Company]" },
  { start: "[Start]", end: "[End]", role: "[Role]", company: "[Company]" },
  { start: "[Start]", end: "[End]", role: "[Role]", company: "[Company]" },
];
