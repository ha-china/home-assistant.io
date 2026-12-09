# Locate the true breaking line inside each YAML-parsing Liquid block that
# still fails validation. Method: try removing single lines (then pairs);
# if the block parses after removing line(s) X, those lines are the culprit.
import re, yaml
from pathlib import Path

ROOT = Path("source")
SPANS = [
    re.compile(r"\{%-?\s*configuration\s*-?%\}\n([\s\S]*?)\{%-?\s*endconfiguration\s*-?%\}"),
    re.compile(r"\{%-?\s*configuration_basic\s*-?%\}\n([\s\S]*?)\{%-?\s*endconfiguration_basic\s*-?%\}"),
    re.compile(r"\{%-?\s*example\s*-?%\}\n([\s\S]*?)\{%-?\s*endexample\s*-?%\}"),
    re.compile(r"\{%-?\s*blueprint_example\s*[^%]*%\}\n([\s\S]*?)\{%-?\s*endblueprint_example\s*-?%\}"),
]
INCLUDE = re.compile(r"^\s*\{%-?\s*include\s+(\S+?)\s*(?:[^%]*?)-?%\}\s*$", re.M)
LIQUID = re.compile(r"\{%[\s\S]*?%\}|\{\{[\s\S]*?\}\}")
INC_ROOT = ROOT / "_includes"

def expand_includes(text, depth=0):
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
        return expand_includes(c, depth + 1)
    return INCLUDE.sub(repl, text)

class L(yaml.SafeLoader):
    pass
L.add_multi_constructor("!", lambda ldr, s, n: None)

def parse(text):
    try:
        yaml.load(LIQUID.sub("X", text), Loader=L)
        return True
    except yaml.YAMLError:
        return False

for p in sorted(ROOT.rglob("*")):
    if p.suffix not in (".markdown", ".md", ".html"):
        continue
    t = p.read_text(encoding="utf-8", errors="replace")
    for rx in SPANS:
        for m in rx.finditer(t):
            content = expand_includes(m.group(1))
            if parse(content):
                continue
            lines = content.split("\n")
            culprits = None
            for i in range(len(lines)):
                if parse("\n".join(lines[:i] + lines[i + 1 :])):
                    culprits = [i]
                    break
            if culprits is None:
                for i in range(len(lines)):
                    for j in range(i + 1, len(lines)):
                        cand = lines[:i] + lines[i + 1 : j] + lines[j + 1 :]
                        if parse("\n".join(cand)):
                            culprits = [i, j]
                            break
                    if culprits:
                        break
            if culprits is None:
                print(f"{p.as_posix()} [{rx.pattern[:30]}...]: 无法单/双行定位")
                continue
            print(f"{p.as_posix()}: 元凶行 {[i+1 for i in culprits]}")
            for i in culprits:
                lo = max(0, i - 2)
                for k in range(lo, min(len(lines), i + 3)):
                    flag = ">>" if k == i else "  "
                    print(f"   {flag}{k+1}: {lines[k][:90]!r}")
