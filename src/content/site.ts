import type { Link } from "./types";

/**
 * Site-wide details. Everything in [square brackets] is a placeholder and must be
 * replaced before launch (`pnpm check:placeholders` lists what is left).
 */
export const site = {
  name: "Peter Pulcini",
  role: "Software developer",
  city: "Toronto",
  email: "[you@email.com]",
  /** The owner supplies this file at public/resume.pdf. */
  resume: "/resume.pdf",
  builtYear: "2026",
  description:
    "Peter Pulcini is a software developer in Toronto who builds Minecraft mods, games and websites.",
} as const;

export const socials: (Link & { handle: string })[] = [
  { label: "GitHub", handle: "ppulci", href: "https://github.com/ppulci" },
  { label: "LinkedIn", handle: "[username]", href: "#" },
];

export const navLinks: Link[] = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Roadmap", href: "/roadmap" },
  { label: "Contact", href: "/contact" },
];
