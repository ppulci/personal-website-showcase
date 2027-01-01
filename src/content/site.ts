import type { Link } from "./types";

/**
 * Site-wide details. There is no email address on purpose: the owner wants visitors to use
 * the contact form, so scrapers have nothing to collect. Don't add one to any page.
 * Everything in [square brackets] is a placeholder and must be
 * replaced before launch (`pnpm check:placeholders` lists what is left).
 */
export const site = {
  name: "Peter Pulcini",
  role: "Software Developer",
  city: "Toronto",
  /** The owner supplies this file at public/resume.pdf. */
  resume: "/resume.pdf",
  description:
    "Peter Pulcini is a software developer in Toronto who builds Minecraft mods, games and websites.",
} as const;

export const socials: (Link & { handle: string })[] = [
  { label: "GitHub", handle: "ppulci", href: "https://github.com/ppulci" },
  { label: "LinkedIn", handle: "peter-pulcini", href: "https://www.linkedin.com/in/peter-pulcini/" },
];

export const navLinks: Link[] = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Timeline", href: "/timeline" },
  { label: "Contact", href: "/contact" },
];
