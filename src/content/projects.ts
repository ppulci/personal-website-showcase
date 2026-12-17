import type { Project } from "./types";

/** Newest first. */
export const projects: Project[] = [
  {
    slug: "cobblemon-grand-prix",
    category: "Mod",
    year: "2026",
    title: "Cobblemon Grand Prix",
    aside: "[A one-line aside.]",
    story:
      "Races for Cobblemon mounts on NeoForge, with tracks that cross land, sea and sky. [What it is, who it's for, and the part you're proudest of.]",
    tags: ["Java", "NeoForge", "Cobblemon"],
  },
  {
    slug: "personal-website",
    category: "Personal",
    year: "2026",
    title: "This website",
    aside: "[A one-line aside.]",
    story:
      "Rebuilt from scratch after malware got into the old site through a compromised repository. Next.js and TypeScript with plain CSS and almost no dependencies. Every package is vetted before it goes in, every page is tested for accessibility on each change, and nothing loads from a third party.",
    tags: ["Next.js", "TypeScript", "CSS", "Playwright"],
    links: [
      { label: "Code", href: "https://github.com/ppulci/personal-website-showcase" },
      { label: "Read the build log", href: "/roadmap" },
    ],
  },
  {
    slug: "shelter-in-place",
    category: "Mod",
    year: "2025",
    title: "Shelter in Place",
    aside: "Mobs aren't playing as nice as they used to.",
    story:
      "A server-side Minecraft mod where hostile mobs scale to the strongest player nearby. Every player earns a power score from their gear, progress and activity, and mobs scale to it on a curve that bites early and levels off late. Some roll an archetype like tank or assassin. Gear limits are scanned when the server starts, so modded weapons and armor are balanced without extra setup.",
    tags: ["Java", "NeoForge", "Minecraft"],
    featured: true,
  },
  {
    slug: "chrollo-dst",
    category: "Mod",
    year: "2025",
    title: "Chrollo for Don't Starve Together",
    aside: "[A one-line aside.]",
    story:
      "A custom playable character for Don't Starve Together, based on Chrollo Lucilfer from Hunter × Hunter, with his own abilities and weapons. The logic is written in Lua on the game's modding API, and the sprites, portraits and icons were made in Photoshop. A non-commercial fan project; the Steam Workshop release is still to come.",
    tags: ["Lua", "Photoshop"],
    links: [{ label: "Code", href: "https://github.com/ppulci/dst_custom_character_chrollo" }],
  },
  {
    slug: "deepslate-tweaks",
    category: "Mod",
    year: "2023",
    title: "Deepslate Tweaks",
    aside: "Not enough to be interesting, just enough to be a time sink.",
    story:
      "Deepslate takes twice as long to mine as stone, and below Y=0 that adds up over thousands of blocks. This mod brings it back to stone's pace. One Mixin swaps the strength values as the game loads, so no blocks are replaced, other mods see nothing unusual, and it can be added to or removed from a world safely. It runs on Fabric, Forge and NeoForge and has passed 350,000 downloads.",
    tags: ["Java", "Mixin", "Fabric", "Forge", "NeoForge"],
    links: [
      { label: "Modrinth", href: "https://modrinth.com/project/Jc0FvX5i" },
      { label: "CurseForge", href: "https://www.curseforge.com/minecraft/mc-mods/deepslate-tweaks" },
      { label: "Code (Fabric)", href: "https://github.com/ppulci/deepslatetweaks_fabric" },
      { label: "Code (NeoForge)", href: "https://github.com/ppulci/deepslatetweaks_neoforge" },
      { label: "Code (Forge)", href: "https://github.com/ppulci/deepslatetweaks_forge" },
    ],
    featured: true,
  },
  {
    slug: "the-grate-escape",
    category: "Personal",
    year: "2022",
    title: "The Grate Escape",
    aside: "[A one-line aside.]",
    story:
      "A mobile arcade platformer where you play a piece of cheese climbing out of a cheese grater, dodging blades on a procedurally generated level that never ends. Built in Unity with C#, with original hand-drawn art and a custom soundtrack, and finished before I started my Computer Science degree. I'm now porting it to Godot.",
    tags: ["C#", "Unity", "Godot"],
    links: [{ label: "Code", href: "https://github.com/ppulci/the_grate_escape" }],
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
];
