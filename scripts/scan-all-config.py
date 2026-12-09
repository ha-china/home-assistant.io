# Validate ALL configuration/configuration_basic blocks incl. tagged forms
# like {% configuration trigger-based %}. Expand includes the way Jekyll
# does (non-parameterized includes inline; parameterized ones dropped),
# then SafeYAML-parse. Report every failing block with error position.
import re
import yaml
from pathlib import Path

ROOT = Path("source")
RX = re.compile(r"\{%-?\s*configuration(?:_basic)?\s+[^%]*?-?%\}\n([\s\S]*?)\{%-?\s*endconfiguration(?:_basic)?\s*-?%\}")
PLAIN = re.compile(r"\{%-?\s*(configuration(?:_basic)?)\s*-?%\}\n([\s\S]*?)\{%-?\s*end\1\s*-?%\}")
INCLUDE = re.compile(r"^\s*\{%-?\s*include\s+(\S+?)\s*(?:[^%]*?)-?%\}\s*$", re.M)
LIQUID = re.compile(r"\{%[\s\S]*?%\}|\{\{[\s\S]*? \}\}|\{\{[\s\S]*?\}\}")
INC_ROOT = ROOT / "_includes"


class L(yaml.SafeLoader):
    pass


L.add_multi_constructor("!", lambda ldr, s, n: None)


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


def check(content):
    t = expand(content)
    t = LIQUID.sub("X", t)
    try:
        yaml.load(t, Loader=L)
        return None
    except yaml.YAMLError as e:
        mark = getattr(e, "problem_mark", None)
        line = mark.line + 1 if mark else 0
        col = mark.column + 1 if mark else 0
        return line, col, str(e).split("\n")[0]


fails = []
n_blocks = 0
for p in sorted(ROOT.rglob("*")):
    if p.suffix not in (".markdown", ".md", ".html"):
        continue
    t = p.read_text(encoding="utf-8", errors="replace")
    for kind, rx, gi in (("cfg", RX, 1),):
        for m in rx.finditer(t):
            n_blocks += 1
            err = check(m.group(gi))
            if err:
                fails.append((p.as_posix(), err))
for f, (line, col, msg) in fails:
    print(f"{f} @{line}:{col} {msg[:60]}")
print(f"blocks={n_blocks} fails={len(fails)}")
