// Re-applies the Chinese mirror's chrome after an upstream merge, which may
// have reverted files we customize:
//   1. the 51.la analytics snippet in source/_includes/after_footer.html
//   2. site url -> www.hasscn.top in _config.yml (canonical/feeds)
// Run before every build (CI and local). Idempotent.
import { readFile, writeFile } from "node:fs/promises";

let changed = false;

// 1. 51.la snippet
const FOOTER = "source/_includes/after_footer.html";
const LA_SNIPPET =
  "\n<!-- 51.la analytics (Chinese mirror) -->\n" +
  '<script charset="UTF-8" id="LA_COLLECT" src="//sdk.51.la/js-sdk-pro.min.js?id=3MhQABjxy4RZQ6Ig&ck=3MhQABjxy4RZQ6Ig"></script>\n';

let footer = await readFile(FOOTER, "utf8");
if (!footer.includes("sdk.51.la/js-sdk-pro.min.js?id=3MhQABjxy4RZQ6Ig")) {
  footer = `${footer.replace(/\s*$/, "")}${LA_SNIPPET}`;
  await writeFile(FOOTER, footer, "utf8");
  console.log("re-applied 51.la snippet to after_footer.html");
  changed = true;
}

// 2. site url (canonical links, feeds, sitemap all derive from it)
const CONFIG = "_config.yml";
let config = await readFile(CONFIG, "utf8");
if (/^url:\s*https:\/\/(www\.)?home-assistant\.io/m.test(config)) {
  config = config.replace(
    /^url:\s*https:\/\/(www\.)?home-assistant\.io.*$/m,
    "url: https://www.hasscn.top",
  );
  await writeFile(CONFIG, config, "utf8");
  console.log("restored url: https://www.hasscn.top in _config.yml");
  changed = true;
}
if (/^url:/m.test(config) && !/^url:\s*https:\/\/www\.hasscn\.top/m.test(config)) {
  console.error("WARN: _config.yml url is neither home-assistant.io nor hasscn.top — check manually");
}

console.log(changed ? "mirror chrome re-applied" : "mirror chrome already in place");
