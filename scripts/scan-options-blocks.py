# Validate {% options_ui %} / {% options_yaml %} blocks (both SafeYAML.load'd).
import re
import yaml
from pathlib import Path

ROOT = Path("source")
RX = re.compile(r"\{%-?\s*options_(?:ui|yaml)\s*%\}\n([\s\S]*?)\{%-?\s*endoptions_(?:ui|yaml)\s*-?%\}")
INCLUDE = re.compile(r"^\s*\{%-?\s*include\s+(\S+?)\s*(?:[^%]*?)-?%\}\s*$", re.M)
LIQUID = re.compile(r"\{%[\s\S]*?%\}|\{\{[\s\S]*?\}\}")
INC_ROOT = ROOT / "_includes"


def expand(text, depth=0):
    if depth > 3:
        return text

    def repl(m):
        inc = m.group(1).strip()
        if ":" in inc or "{" in inc:
            return ""
        f = INC_ROOT / inc
        if not f.exists() and not inc.endswith(".md"):
            f = INC_ROOT / (inc + ".md")
        if not f.exists():
            return ""
        c = f.read_text(encoding="utf-8", errors="replace")
        c = re.sub(r"\A---\n[\s\S]*?\n---\n", "", c)
        return expand(c, depth + 1)

    return INCLUDE.sub(repl, text)


class L(yaml.SafeLoader):
    pass


L.add_multi_constructor("!", lambda ldr, s, n: None)
WHOLE_LINE_TAG = re.compile(r"(?m)^[ \t]*\{%[^\n]*?%\}[ \t]*(?:\n|$)")

fails = []
n = 0
for p in sorted(ROOT.rglob("*")):
    if p.suffix not in (".markdown", ".md", ".html"):
        continue
    t = p.read_text(encoding="utf-8", errors="replace")
    for m in RX.finditer(t):
        n += 1
        content = expand(m.group(1))
        content = WHOLE_LINE_TAG.sub("", content)
        content = LIQUID.sub("X", content)
        try:
            yaml.load(content, Loader=L)
        except yaml.YAMLError as e:
            mark = getattr(e, "problem_mark", None)
            line = mark.line if mark else 0
            lines = content.split("\n")
            fails.append((p.as_posix(), line + 1, lines[line][:70] if line < len(lines) else "?"))
print(f"options 块: {n} | 失败: {len(fails)}")
for f, ln, txt in fails[:20]:
    print(f"  {f} @{ln}: {txt!r}")
