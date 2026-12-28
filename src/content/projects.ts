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
    links: [{ label: "CurseForge", href: "https://www.curseforge.com/minecraft/mc-mods/shelter-in-place" }],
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
    slug: "buster",
    category: "Personal",
    year: "2024",
    title: "Buster, the laser tag robot",
    aside: "The TA called it \"refreshing\".",
    story:
      "An autonomous robot that plays laser tag, built with teammates for a university course. We skipped the standard starter kit and made most of the frame from scrap and duct tape. Ultrasonic sensors spot objects, and infrared sensors keep it inside the arena. In the final, Buster landed a long shot in the last five seconds and secured me a 4.0 in the course. [Which parts you built or coded yourself.]",
    tags: ["C++", "Arduino", "Robotics"],
    links: [{ label: "Code (early labs)", href: "https://github.com/ppulci/arduinoCar" }],
  },
  {
    slug: "deepslate-tweaks",
    category: "Mod",
    year: "2022 to present",
    title: "Deepslate Tweaks",
    aside: "Not enough to be interesting, just enough to be a time sink.",
    story:
      "Deepslate takes twice as long to mine as stone, and below Y=0 that adds up over thousands of blocks. This mod makes deepslate and its ores as quick to mine as the ordinary stone versions. One Mixin swaps the strength values as the game loads, so no blocks are replaced, other mods see nothing unusual, and it can be added to or removed from a world safely. It runs on Fabric, Forge and NeoForge and has passed 400,000 downloads.",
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
    slug: "dynamic-mining",
    category: "Mod",
    year: "2022 to 2023",
    title: "Dynamic Mining",
    aside: "My first mod, now retired.",
    story:
      "The closer you stand to a block, the faster you mine it. The mod still works and you can still download it, but I've stopped updating it for new versions of Minecraft. Looking back, I don't feel it adds much to the game.",
    tags: ["Forge", "Minecraft"],
    links: [{ label: "CurseForge", href: "https://www.curseforge.com/minecraft/mc-mods/dynamic-mining" }],
  },
  {
    slug: "the-grate-escape",
    category: "Personal",
    year: "2021 to 2026",
    title: "The Grate Escape",
    aside: "Yes, you're the cheese.",
    story:
      "I just wanted to make a mobile game. It's an arcade platformer where you play a piece of cheese climbing out of a cheese grater, dodging blades on a procedurally generated level that never ends. I finished the first version before I started my Computer Science degree, with original hand-drawn art and a custom soundtrack. It now runs on Godot, written in C#.",
    tags: ["C#", "Godot"],
    links: [{ label: "Code", href: "https://github.com/ppulci/the_grate_escape" }],
    featured: true,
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
