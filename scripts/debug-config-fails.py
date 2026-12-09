# For each failing configuration block, print ONLY the line psych choked on.
import re
import yaml
from pathlib import Path

ROOT = Path("source")
RX = re.compile(r"\{%-?\s*configuration(?:_basic)?\s+[^%]*?-?%\}\n([\s\S]*?)\{%-?\s*endconfiguration(?:_basic)?\s*-?%\}")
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

done = set()
for p in sorted(ROOT.rglob("*")):
    if p.suffix not in (".markdown", ".md", ".html"):
        continue
    t = p.read_text(encoding="utf-8", errors="replace")
    for m in RX.finditer(t):
        content = LIQUID.sub("X", expand(m.group(1)))
        try:
            yaml.load(content, Loader=L)
            continue
        except yaml.YAMLError as e:
            mark = getattr(e, "problem_mark", None)
            if not mark:
                continue
            lines = content.split("\n")
            key = (p.as_posix(), lines[mark.line][:70])
            if key in done:
                continue
            done.add(key)
            print(f"{p.as_posix()} @{mark.line+1}:{mark.column+1}")
            print(f"    {lines[mark.line]!r}")
