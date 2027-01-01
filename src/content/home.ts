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
  "Every summer I play softball in my local community. I'm always in a fantasy football season, running analytics on it when I can. The rest goes to making game mods and hosting servers for my friends to test them on. The more the better.",
];

export const now: Now = {
  updated: "2026-12-27",
  workingOn: {
    text:
      "Cobblemon Grand Prix. The hard part is balancing difficulty and fun: if racing doesn't feel worth a player's time, no one will touch it.",
    image: { src: "/now/cobblemon-grand-prix.png", alt: "Cobblemon Grand Prix icon: a Poké Ball in front of two crossed checkered flags", width: 440, height: 440 },
  },
  playing: {
    text:
      "Clair Obscur: Expedition 33. Phenomenal. Truly one of a kind, with immaculate storytelling and one of the best scores ever produced for a video game.",
    image: { src: "/now/clair-obscur-expedition-33.jpg", alt: "Clair Obscur: Expedition 33 cover art", width: 600, height: 900 },
  },
  reading: {
    text:
      "Sword of Destiny, the second Witcher book by Andrzej Sapkowski. I'm getting back into reading, and picking something you actually enjoy makes a night and day difference. School did literature a great disservice.",
    image: { src: "/now/sword-of-destiny.jpg", alt: "Sword of Destiny book cover", width: 328, height: 500 },
  },
};

export const roles: Role[] = [
  { start: "2026-05", role: "Software Developer", company: "416 Automation", summary: "I build the software that runs inside automotive testing equipment. It's a safety-critical role: customers and end users need to have confidence in the equipment they buy and operate." },
  { start: "2024-09", end: "2025-05", role: "Software Developer Intern", company: "Tenamint", summary: "I redesigned and rebuilt a fan engagement mobile app from top to bottom, both the user interface and the server responses behind it." },
  { start: "2023-09", end: "2024-01", role: "Software Developer Intern", company: "Lab2Client", summary: "I built the pilot website for a startup that aims to give university researchers access to equipment outside their normal reach." },
];
