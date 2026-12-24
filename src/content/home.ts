import type { Now, Role } from "./types";

export const hero = {
  headline: "You can get hands-on with everything I build.",
  /** Smaller, in italics on its own line under the headline. */
  aside: "Even the broken bits...",
  intro:
    "I build things I'm interested in: fixes for problems I'm having, or something I think other people would enjoy. Usually that means games and mods, because I've spent enough time with games to know what I find fun.",
  /** Set to an image in public/ (e.g. "/photo.jpg") once supplied. */
  photo: null as { src: string; alt: string } | null,
};

export const about = [
  "I was a huge gamer growing up, and it defined my childhood. I used to plug the red, yellow and white cables into an old CRT TV to play Spider-Man on one of those joystick games.",
  "I love design. Going from an idea in my head to something I can interact with is what has always drawn me to code. I love how self-sufficient it is, too: I have access to everything I need, and the only limits are my own ability and imagination.",
  "I keep a list of ideas, and I pick one up when the timing feels right or it has baked long enough to be built. My hobbies aren't unique, so other people tend to enjoy what I make as well, as a side effect.",
  "[Outside of code: the specific, slightly odd details. What you do on a weekend, what you'd talk about for an hour.]",
];

export const now: Now = {
  updated: "2026-12-24",
  workingOn:
    "Cobblemon Grand Prix. The hard part is balancing difficulty and fun: if racing doesn't feel worth a player's time, no one will touch it.",
  playing: "Clair Obscur: Expedition 33. Phenomenal. Truly one of a kind, with immaculate storytelling and one of the best scores ever produced for a video game.",
  reading: "Sword of Destiny, the second Witcher book by Andrzej Sapkowski. I'm getting back into reading, and picking something you actually enjoy makes a night and day difference. School did literature a great disservice.",
};

export const roles: Role[] = [
  { start: "[Start]", role: "[Role]", company: "[Company]" },
  { start: "[Start]", end: "[End]", role: "[Role]", company: "[Company]" },
  { start: "[Start]", end: "[End]", role: "[Role]", company: "[Company]" },
];
