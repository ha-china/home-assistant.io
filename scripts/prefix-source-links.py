# Add the /home-assistant deployment base to root-relative links inside
# content files (markdown links, HTML attrs). Scope:
#   - body text only: frontmatter is left untouched (permalink, redirect_from,
#     related docs keys are Jekyll-internal routing and must stay root-relative)
#   - fenced code blocks, inline code, Liquid tags/outputs and HTML comments
#     are masked out first so syntax examples are not damaged
# Idempotent: links already starting with the prefix are skipped.
import re
from pathlib import Path

ROOT = Path("source")
PREFIX = "/home-assistant"

FENCE = re.compile(r"(```[\s\S]*?```|~~~[\s\S]*?~~~)")
INLINE = re.compile(r"`[^`\n]+`")
# Single-line only: multi-line matching would swallow placeholders when the
# text contains unclosed {{ / {% markers (templating docs teach the syntax).
LIQUID = re.compile(r"\{%[^\n]*?%\}|\{\{[^\n]*?\}\}")
COMMENT = re.compile(r"<!--[\s\S]*?-->")
MD_LINK = re.compile(r"\]\(\s*(/[^)\s]*)\s*\)")
HTML_ATTR = re.compile(
    r'\b(href|src|poster|action|srcset|imagesrcset)=("(/[^"]*)"|\'(/[^\']*)\')'
)

def is_prefixable(path):
    if path == PREFIX or path.startswith(PREFIX + "/"):
        return False
    return True

def process(text):
    stash = []

    def keep(m):
        stash.append(m.group(0))
        return f"\x00{len(stash) - 1}\x00"

    text = FENCE.sub(keep, text)
    text = LIQUID.sub(keep, text)
    text = COMMENT.sub(keep, text)
    text = INLINE.sub(keep, text)

    def md(m):
        p = m.group(1)
        return f"]({PREFIX}{p})" if is_prefixable(p) else m.group(0)

    def attr(m):
        attr_ = m.group(1)
        quote = m.group(2)[0]
        p = m.group(3) if m.group(3) is not None else m.group(4)
        if attr_ in ("srcset", "imagesrcset"):
            parts = []
            for cand in p.split(","):
                cand = cand.strip()
                if cand.startswith("/") and is_prefixable(cand.split(" ")[0]):
                    cand = PREFIX + cand
                parts.append(cand)
            return f'{attr_}={quote}{",".join(parts)}{quote}'
        return f"{attr_}={quote}{PREFIX}{p}{quote}" if is_prefixable(p) else m.group(0)

    text = MD_LINK.sub(md, text)
    text = HTML_ATTR.sub(attr, text)

    result = text
    for _ in range(10):
        if "\x00" not in result:
            break
        # placeholders can nest (e.g. a stray backtick pair swallowing a fence
        # placeholder), so expansion must iterate until none remain
        result = re.sub(r"\x00(\d+)\x00", lambda m: stash[int(m.group(1))], result)
    if "\x00" in result:
        # placeholder leak: content/stash out of sync — fail loudly
        raise RuntimeError("placeholder leak detected; aborting file")
    return result

changed = 0
for p in sorted(ROOT.rglob("*")):
    if p.suffix not in (".markdown", ".md", ".html"):
        continue
    t = p.read_text(encoding="utf-8", errors="replace")
    if "\x00" in t:
        print(f"!! 文件含历史NUL污染, 跳过: {p}")
        continue
    # split off frontmatter: never touch it
    m = re.match(r"\A(---\r?\n[\s\S]*?\r?\n---\r?\n)", t)
    head, body = (m.group(1), t[len(m.group(1)) :]) if m else ("", t)
    before_body = body
    try:
        body = process(body)
    except Exception as e:
        print(f"!! 处理失败, 保留原样: {p} :: {e}")
        continue
    if body != before_body:
        p.write_text(head + body, encoding="utf-8")
        changed += 1
print(f"DONE: {changed} file(s) updated")
