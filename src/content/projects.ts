import type { Project } from "./types";

/** Newest first. */
export const projects: Project[] = [
  {
    slug: "placeholder-personal-1",
    category: "Personal",
    year: "[Year]",
    title: "[Project name]",
    aside: "[A one-line aside, like: the one that ate a weekend.]",
    story:
      "[The story in three or four sentences: what you wanted, what broke, what you'd change, how it ended up.]",
    tags: ["[Tech]", "[Tech]", "[Tech]"],
    links: [
      { label: "Live demo", href: "#" },
      { label: "Code", href: "#" },
      { label: "Read the build log", href: "/roadmap" },
    ],
    featured: true,
  },
  {
    slug: "placeholder-mod-1",
    category: "Mod",
    year: "[Year]",
    title: "[Mod name]",
    aside: "[A one-line aside about what went sideways.]",
    story:
      "[What the mod does, who uses it, and the part you're proudest of.]",
    tags: ["[Tech]", "[Tech]"],
    links: [
      { label: "Download", href: "#" },
      { label: "Code", href: "#" },
      { label: "Release notes", href: "/roadmap" },
    ],
    featured: true,
  },
  {
    slug: "placeholder-work-1",
    category: "Work",
    year: "[Year]",
    title: "[Project name]",
    aside: "[A one-line aside, NDA-safe.]",
    problem: "[One sentence.]",
    whatIDid: "[One or two sentences, kept general.]",
    tags: ["[Tech]", "[Tech]"],
  },
  {
    slug: "placeholder-oss-1",
    category: "Open Source",
    year: "[Year]",
    title: "[Contribution or project]",
    aside: "[A one-line aside.]",
    story:
      "[What you changed, why it mattered, and what the maintainers said, if anything.]",
    tags: ["[Tech]"],
    links: [{ label: "View the pull request", href: "#" }],
  },
  {
    slug: "placeholder-personal-2",
    category: "Personal",
    year: "[Year]",
    title: "[Project name]",
    aside: "[A one-line aside.]",
    story: "[The story in a few sentences.]",
    tags: ["[Tech]", "[Tech]"],
    links: [
      { label: "Live demo", href: "#" },
      { label: "Code", href: "#" },
    ],
  },
  {
    slug: "placeholder-mod-2",
    category: "Mod",
    year: "[Year]",
    title: "[Mod name]",
    aside: "[A one-line aside.]",
    story: "[What it does and what you learned making it.]",
    tags: ["[Tech]"],
    links: [{ label: "Download", href: "#" }],
  },
];
