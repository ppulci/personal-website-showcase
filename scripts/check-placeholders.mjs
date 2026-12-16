// Lists every [bracketed placeholder] still in the built pages, plus links that go nowhere.
// Run after `pnpm build`. Exits non-zero if anything is left, so it can gate a launch.
// No dependencies: Node's own fs only.

import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const root = join(process.cwd(), ".next", "server", "app");

function htmlFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return htmlFiles(path);
    return name.endsWith(".html") ? [path] : [];
  });
}

let files;
try {
  files = htmlFiles(root);
} catch {
  console.error("No build found. Run `pnpm build` first.");
  process.exit(2);
}

let problems = 0;
for (const file of files) {
  const html = readFileSync(file, "utf8")
    .replace(/<script[\s\S]*?<\/script>/g, "")
    .replace(/<style[\s\S]*?<\/style>/g, "");
  const text = html.replace(/<[^>]+>/g, " ").replace(/&#x27;|&#39;/g, "'").replace(/&amp;/g, "&");
  const placeholders = [...new Set(text.match(/\[[^\[\]]{1,200}\]/g) ?? [])];
  const deadLinks = (html.match(/href="#"/g) ?? []).length;
  if (placeholders.length || deadLinks) {
    console.log(`\n${relative(process.cwd(), file)}`);
    for (const p of placeholders) console.log(`  placeholder: ${p.replace(/\s+/g, " ").trim()}`);
    if (deadLinks) console.log(`  links to "#": ${deadLinks}`);
    problems += placeholders.length + deadLinks;
  }
}

if (problems) {
  console.log(`\n${problems} item(s) to replace before launch.`);
  process.exit(1);
}
console.log("No placeholders or dead links found.");
