#!/usr/bin/env node
/**
 * Builds the translation work lists under scripts/lists/, ordered by
 * visibility priority. Each list only contains files that still lack CJK,
 * so it reflects what is left to translate right now.
 *
 *   node scripts/build-lists.mjs            # all lists
 *   node scripts/build-lists.mjs --ids      # also print list sizes
 */
import { readdirSync, statSync, mkdirSync, writeFileSync, existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const SRC = "source";
const OUT = "scripts/lists";
mkdirSync(OUT, { recursive: true });

const hasCJK = (p) => {
  try {
    return /[\u4e00-\u9fff]/.test(readFileSync(p, "utf8"));
  } catch {
    return true; // unreadable/missing -> pretend done
  }
};

function walk(dir, filter, acc = []) {
  for (const name of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, name.name);
    if (name.isDirectory()) walk(p, filter, acc);
    else if (filter(name.name)) acc.push(p.replace(/\\/g, "/"));
  }
  return acc;
}

const md = (p) => walk(join(SRC, p), (n) => n.endsWith(".markdown") || n.endsWith(".md"));
const html = (p) => walk(join(SRC, p), (n) => n.endsWith(".html"));

// Wave 1: chrome (layouts/includes HTML) + core reading path.
// Wave 2: reference docs (integrations, actions, ...). Wave 3: blog + changelogs.
const lists = {
  "1-chrome": [
    ...html("_layouts"),
    ...html("_includes"),
  ],
  "1-core": [
    "source/index.markdown",
    ...md("getting-started"),
    ...md("installation"),
    ...md("_faq"),
    ...md("faq"),
    ...md("common-tasks"),
    ...md("more-info"),
    ...md("dashboards"),
    ...md("_dashboards"),
    ...md("voice_control"),
    ...md("_docs"),
    ...md("docs"),
    ...md("_building_blocks"),
    ...md("_connectivity"),
    ...md("cloud"),
    ...md("hardware"),
  ],
  "2-integrations": md("_integrations"),
  "2-actions": md("_actions"),
  "2-triggers": md("_triggers"),
  "2-conditions": md("_conditions"),
  "2-tpl-functions": md("_template_functions"),
  "2-misc": [
    ...md("blue"),
    ...md("green"),
    ...md("yellow"),
    ...md("home-energy-management"),
    ...md("community"),
    ...md("conference"),
    ...md("android"),
    ...md("get-mobile-app"),
    ...md("help"),
    ...md("blueprints").filter((p) => p.endsWith(".markdown") || p.endsWith(".md")),
    ...walk(SRC, (n) => (n.endsWith(".markdown") || n.endsWith(".md"))).filter(
      (p) => !p.startsWith("source/_") && // collections handled above
        !/^(getting-started|installation|faq|common-tasks|more-info|dashboards|voice_control|docs|cloud|hardware|blue|green|yellow|home-energy-management|community|conference|android|get-mobile-app|help|blueprints|blog|changelogs|_posts)\//.test(p.slice(7))),
    // remaining top-level pages like index.*, about, downloads, etc.
  ],
  "3-posts": md("_posts"),
  "3-changelogs": md("changelogs"),
};

let total = 0;
for (const [name, filesRaw] of Object.entries(lists)) {
  const seen = new Set();
  const files = filesRaw.filter((f) => {
    if (seen.has(f) || !existsSync(f)) return false;
    seen.add(f);
    return !hasCJK(f);
  });
  writeFileSync(join(OUT, `${name}.txt`), `${files.sort().join("\n")}\n`);
  total += files.length;
  console.log(`${name}.txt: ${files.length}`);
}
console.log(`total remaining: ${total}`);
