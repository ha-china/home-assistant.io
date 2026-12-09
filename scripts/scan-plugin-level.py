# Plugin-level validation: mirrors the raises in options_ui.rb,
# options_yaml.rb and configuration.rb beyond plain YAML parsing:
#   - every option key must be a mapping with a 'description'
#   - 'required' must be true/false/inclusive/exclusive (options_ui)
#   - 'keys', if present, must itself be a mapping of options
import re
import yaml
from pathlib import Path

ROOT = Path("source")
RX = re.compile(
    r"\{%-?\s*(options_ui|options_yaml|configuration|configuration_basic)(?:\s+[^%]*?)?-?%\}\n([\s\S]*?)\{%-?\s*end\1\s*-?%\}"
)
INCLUDE = re.compile(r"^\s*\{%-?\s*include\s+(\S+?)\s*(?:[^%]*?)-?%\}\s*$", re.M)
WHOLE_LINE_TAG = re.compile(r"(?m)^[ \t]*\{%[^\n]*?%\}[ \t]*(?:\n|$)")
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

REQUIRED_OK = {True, False, "true", "false", "inclusive", "exclusive"}


def walk(vars_, kind, errs, path=""):
    if not isinstance(vars_, dict):
        errs.append(f"{path}: 块不是 mapping")
        return
    for name, cfg in vars_.items():
        p = f"{path}/{name}"
        if not isinstance(cfg, dict):
            errs.append(f"{p}: 值不是 mapping ({type(cfg).__name__})")
            continue
        if "description" not in cfg:
            errs.append(f"{p}: 缺 description")
        req = cfg.get("required")
        if req is not None and req not in REQUIRED_OK and req != "X" and "{{" not in str(req):
            errs.append(f"{p}: required={req!r} 不在白名单")
        if "keys" in cfg and cfg["keys"] is not None:
            walk(cfg["keys"], kind, errs, p)


fails = []
n = 0
for p in sorted(ROOT.rglob("*")):
    if p.suffix not in (".markdown", ".md", ".html"):
        continue
    t = p.read_text(encoding="utf-8", errors="replace")
    for m in RX.finditer(t):
        n += 1
        kind = m.group(1)
        content = expand(m.group(2))
        content = WHOLE_LINE_TAG.sub("", content)
        content = LIQUID.sub("X", content)
        try:
            data = yaml.load(content, Loader=L)
        except yaml.YAMLError:
            continue  # syntax failures already covered by the other scanners
        errs = []
        walk(data, kind, errs)
        if errs:
            fails.append((p.as_posix(), errs))
print(f"块: {n} | 插件级问题: {len(fails)}")
for f, errs in fails[:20]:
    for e in errs[:3]:
        print(f"  {f} :: {e}")
