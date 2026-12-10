// Rewrites every root-relative URL in the built site (public/) to include the
// deployment base ("/home-assistant"), plus site-domain absolute URLs
// (https://www.hasscn.top/...) which Jekyll bakes into canonical links,
// og:url, sitemap.xml <loc> and atom feeds. Content markdown links are
// root-absolute and the Jekyll templates never use site.baseurl, so the
// output pass is the single source of truth for the subpath deployment.
// Idempotent: already-prefixed paths are skipped.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PREFIX = process.env.SITE_BASE_PATH || "/home-assistant";
const DOMAIN = process.env.SITE_DOMAIN || "https://www.hasscn.top";
const dist = process.argv[2] || "public";

// Guard against Git Bash on Windows rewriting leading-slash env values
// (SITE_BASE_PATH=/home-assistant becomes C:/Program Files/Git/home-assistant)
// which would bake Windows paths into the whole dist.
if (!/^\/[A-Za-z0-9_-]+$/.test(PREFIX)) {
  console.error(
    `SITE_BASE_PATH must be a root-relative path like /home-assistant, got "${PREFIX}".\n` +
      "Git Bash on Windows rewrites leading-slash env values to C:/Program Files/Git/...;\n" +
      "rerun with: MSYS_NO_PATHCONV=1 MSYS2_ENV_CONV_EXCL=SITE_BASE_PATH node scripts/prefix-dist.mjs",
  );
  process.exit(1);
}

const ATTR = /\b(href|src|poster|action|srcset|imagesrcset|content)=("(?:\/[^"\/][^"]*)"|'(?:\/[^'\/][^']*)')/g;
const ROOT_ONLY = /\b(href|src|poster|action)=("|')\/("|')/g;
const CSS_URL = /url\(\s*("(?:\/[^"\/][^"]*)"|'(?:\/[^'\/][^']*)'|\/(?!\/)[^)"'\s][^)\s]*)\s*\)/g;
const JS_PATH = /(?<![\w$.\/])(["'])\/(?!\/)[\w@][\w\-./@~]*\1/g;
// https://www.hasscn.top/<path> that is not yet prefixed. Used by canonical,
// og:url, JSON-LD, sitemap <loc>, atom <link>/<id>.
const DOMAIN_URL = new RegExp(
  `(https?://www\\.hasscn\\.top)(/(?!home-assistant(?:/|"))[^\\s"'<>)]*)`,
  "g",
);

function prefixAttr(value) {
  return `${value[0]}${PREFIX}${value.slice(1)}`;
}

// url() payload, quoted or bare. prefixAttr inserts after the first char and
// only works for quoted tokens; a bare "/images/x" would become
// "//home-assistantimages/x". Handle both quoting styles here.
function prefixCssUrl(token) {
  const quote = token[0] === '"' || token[0] === "'" ? token[0] : "";
  const inner = quote ? token.slice(1, -1) : token;
  if (!inner.startsWith("/") || inner === PREFIX || inner.startsWith(`${PREFIX}/`)) {
    return token;
  }
  return quote ? `${quote}${PREFIX}${inner}${quote}` : `${PREFIX}${inner}`;
}

function prefixSrcset(quoted) {
  const quote = quoted[0];
  const body = quoted.slice(1, -1);
  const rewritten = body
    .split(",")
    .map((candidate) => {
      const trimmed = candidate.trim();
      if (!trimmed.startsWith("/") || trimmed.startsWith(`${PREFIX}/`)) return candidate;
      return candidate.replace(trimmed, `${PREFIX}${trimmed}`);
    })
    .join(",");
  return `${quote}${rewritten}${quote}`;
}

let files = 0;
function walk(dir) {
  for (const name of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, name.name);
    if (name.isDirectory()) {
      walk(path);
      continue;
    }
    if (!/\.(html|css|mjs|js|json|xml|txt|webmanifest)$/.test(name.name)) continue;
    let text;
    try {
      text = readFileSync(path, "utf8");
    } catch {
      continue;
    }
    const before = text;
    if (name.name.endsWith(".css")) {
      text = text.replace(CSS_URL, (m, q) => `url(${prefixCssUrl(q)})`);
    } else if (/\.(mjs|js)$/.test(name.name)) {
      text = text.replace(JS_PATH, (m, q) => {
        if (m === `${q}${PREFIX}${q}` || m.startsWith(`${q}${PREFIX}/`)) return m;
        return `${q}${PREFIX}${m.slice(1)}`;
      });
    } else {
      text = text
        .replace(DOMAIN_URL, (m, origin, path) => `${origin}${PREFIX}${path}`)
        .replace(ROOT_ONLY, (m, attr, q) => `${attr}=${q}${PREFIX}/${q}`)
        .replace(ATTR, (m, attr, q) => {
          if (attr === "srcset" || attr === "imagesrcset") {
            return q.slice(1).startsWith(PREFIX) ? m : `${attr}=${prefixSrcset(q)}`;
          }
          return q.slice(1).startsWith(PREFIX) ? m : `${attr}=${prefixAttr(q)}`;
        });
      if (name.name.endsWith(".xml")) {
        // atom <link>/<id> and sitemap <loc> hold root-relative URLs as text.
        // JS_PATH is NOT applied to xml: escaped code samples in blog posts
        // contain root-looking strings that must stay verbatim.
        text = text.replace(
          /(<(?:loc|id|link|url)>)\/(?!home-assistant\/|\/)([^<]*)<\//g,
          (m, tag, rest) => `${tag}/${PREFIX.slice(1)}/${rest}</`,
        );
      } else {
        // JSON config/data and inline <script> strings carry bare paths
        text = text.replace(JS_PATH, (m, q) => {
          if (m === `${q}${PREFIX}${q}` || m.startsWith(`${q}${PREFIX}/`)) return m;
          return `${q}${PREFIX}${m.slice(1)}`;
        });
      }
      // inline <style> url(...) in html and css files
      text = text.replace(CSS_URL, (m, q) => `url(${prefixCssUrl(q)})`);
    }
    if (text !== before) {
      writeFileSync(path, text);
      files++;
    }
  }
}
walk(dist);
console.log(`prefixed ${files} files in ${dist}`);
