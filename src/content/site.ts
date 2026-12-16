import type { Link } from "./types";

/**
 * Site-wide details. Everything in [square brackets] is a placeholder and must be
 * replaced before launch (`pnpm check:placeholders` lists what is left).
 */
export const site = {
  name: "[Your Name]",
  role: "Software developer",
  city: "[City]",
  email: "[you@email.com]",
  /** The owner supplies this file at public/resume.pdf. */
  resume: "/resume.pdf",
  builtYear: "[Year]",
  description:
    "[One sentence for search results and link previews: who you are and what you build.]",
} as const;

export const socials: (Link & { handle: string })[] = [
  { label: "GitHub", handle: "[username]", href: "#" },
  { label: "LinkedIn", handle: "[username]", href: "#" },
];

export const navLinks: Link[] = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Roadmap", href: "/roadmap" },
  { label: "Contact", href: "/contact" },
];
