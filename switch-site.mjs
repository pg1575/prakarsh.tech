#!/usr/bin/env node
// Swaps the live site between the new design and the previous one.
//
//   node switch-site.mjs previous   put the old site back at the root
//   node switch-site.mjs new        return to the redesign
//   node switch-site.mjs            say which one is active
//
// The site at the root of the repository is the one that gets deployed. The other one waits
// in its own folder: `previous-site/` or `new-site/`. Nothing is deleted, only moved.
import { existsSync, mkdirSync, readdirSync, renameSync, rmdirSync } from "node:fs";
import { execSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const at = (...p) => join(root, ...p);
const folder = { previous: "previous-site", new: "new-site" };

// Shared by both versions, or local to this machine. These never move.
const stay = new Set([".git", ".github", ".vercel", ".next", "node_modules", "next-env.d.ts", "switch-site.mjs", "SWITCHING.md", ...Object.values(folder)]);
const stays = (name) => stay.has(name) || name.startsWith(".env") || name.endsWith(".tsbuildinfo") || name === ".DS_Store";

const active = existsSync(at(folder.new)) ? "previous" : "new";
const want = process.argv[2];

if (!want) {
  console.log(`Active site: ${active}.\nTo switch: node switch-site.mjs ${active === "new" ? "previous" : "new"}`);
  process.exit(0);
}
if (!(want in folder)) {
  console.error(`Unknown option "${want}". Use "previous" or "new".`);
  process.exit(1);
}
if (want === active) {
  console.log(`The ${want} site is already active. Nothing to do.`);
  process.exit(0);
}
if (!existsSync(at(folder[want]))) {
  console.error(`Can't find ${folder[want]}/, so there is nothing to switch to.`);
  process.exit(1);
}
if (!process.argv.includes("--force")) {
  let dirty = "";
  try { dirty = execSync("git status --porcelain", { cwd: root, stdio: ["ignore", "pipe", "ignore"] }).toString().trim(); } catch {}
  if (dirty) {
    console.error("You have uncommitted changes. Commit or stash them first, so the switch is easy to undo.\n(Add --force to switch anyway.)");
    process.exit(1);
  }
}

const move = (from, to) => { for (const name of readdirSync(from)) if (from !== root || !stays(name)) renameSync(join(from, name), join(to, name)); };
mkdirSync(at(folder[active]));
move(root, at(folder[active]));
move(at(folder[want]), root);
rmdirSync(at(folder[want]));

console.log(`Done. The ${want} site is now at the root; the ${active} site is in ${folder[active]}/.

Next:
  npm install          the two versions use slightly different packages
  npm run dev          check it at http://localhost:3000
  git add -A
  git commit -m "Switch to the ${want} site"
  git push             this is what updates prakarsh.tech

To undo: node switch-site.mjs ${active}`);
