# Comprehensive validation of all YAML-parsing Liquid blocks
# ({% configuration %}, {% configuration_basic %}, {% example %},
# {% blueprint_example %}). Mirrors what the plugins do at build time:
# Liquid renders the block first (includes expand, {{ }}/{% %} evaluate),
# then SafeYAML.load parses the result. We approximate: expand include
# lines from source/_includes, mask remaining Liquid tokens with a safe
# scalar, then parse. Real build failures will fail here too.
import re, yaml, sys
from pathlib import Path

ROOT = Path("source")
BLOCKS = {
    "configuration": re.compile(r"\{%-?\s*configuration\s*-?%\}\n([\s\S]*?)\{%-?\s*endconfiguration\s*-?%\}"),
    "configuration_basic": re.compile(r"\{%-?\s*configuration_basic\s*-?%\}\n([\s\S]*?)\{%-?\s*endconfiguration_basic\s*-?%\}"),
    "example": re.compile(r"\{%-?\s*example\s*-?%\}\n([\s\S]*?)\{%-?\s*endexample\s*-?%\}"),
    "blueprint_example": re.compile(r"\{%-?\s*blueprint_example\s*[^%]*%\}\n([\s\S]*?)\{%-?\s*endblueprint_example\s*-?%\}"),
}
INCLUDE = re.compile(r"^\s*\{%-?\s*include\s+(\S+?)\s*(?:[^%]*?)-?%\}\s*$", re.M)
LIQUID = re.compile(r"\{%[\s\S]*?%\}|\{\{[\s\S]*?\}\}")

INCLUDE_ROOT = ROOT / "_includes"

def expand_includes(text, depth=0):
    if depth > 3:
        return text
    def repl(m):
        inc = m.group(1).strip()
        # include with variables/params can't be resolved — drop to empty line
        if ":" in inc or "{" in inc:
            return ""
        f = INCLUDE_ROOT / inc
        if not f.exists() and not inc.endswith(".md"):
            f = INCLUDE_ROOT / (inc + ".md")
        if not f.exists():
            return ""
        content = f.read_text(encoding="utf-8", errors="replace")
        # frontmatter off
        content = re.sub(r"\A---\n[\s\S]*?\n---\n", "", content)
        return expand_includes(content, depth + 1)
    return INCLUDE.sub(repl, text)

def validate(content):
    t = expand_includes(content)
    t = LIQUID.sub("X", t)  # inline liquid -> safe scalar
    # !input etc. blueprint tags
    try:
        class L(yaml.SafeLoader):
            pass
        L.add_multi_constructor("!", lambda l, s, n: None)
        data = yaml.load(t, Loader=L)
        return isinstance(data, dict), None
    except yaml.YAMLError as e:
        mark = getattr(e, "problem_mark", None)
        line = mark.line + 1 if mark else None
        return False, (line, str(e).split("\n")[0])

real = []
total = 0
for p in sorted(ROOT.rglob("*")):
    if p.suffix not in (".markdown", ".md", ".html"):
        continue
    t = p.read_text(encoding="utf-8", errors="replace")
    for kind, rx in BLOCKS.items():
        for m in rx.finditer(t):
            total += 1
            ok, err = validate(m.group(1))
            if not ok:
                real.append((p.as_posix(), kind, err))

print(f"YAML块总数: {total} | 真实解析失败: {len(real)}")
for f, kind, err in real:
    print(f"  {f} [{kind}] @行{err[0]}: {err[1][:70]}")
