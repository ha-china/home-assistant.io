# Repair YAML-parsing Liquid blocks (configuration / configuration_basic /
# example / blueprint_example). The plugins SafeYAML.load() the rendered block,
# so the content must be valid YAML. Translation damage classes:
#   1. key translated with a full-width colon:  "接收机型号："  -> "接收机型号:"
#   2. unquoted values that start with a reserved char (` * & @ % !)
#   3. unquoted values containing ": " (reads as a nested mapping)
#   4. unquoted values containing " #" (truncates as a comment)
# Quoting a plain scalar is semantically identity, so fixes 2-4 are safe.
# Fixes are applied only inside the four block types.
import re
import yaml
from pathlib import Path

ROOT = Path("source")
SPANS = [
    re.compile(r"\{%-?\s*configuration\s*-?%\}\n([\s\S]*?)\{%-?\s*endconfiguration\s*-?%\}"),
    re.compile(r"\{%-?\s*configuration_basic\s*-?%\}\n([\s\S]*?)\{%-?\s*endconfiguration_basic\s*-?%\}"),
    re.compile(r"\{%-?\s*example\s*-?%\}\n([\s\S]*?)\{%-?\s*endexample\s*-?%\}"),
    re.compile(r"\{%-?\s*blueprint_example\s*[^%]*%\}\n([\s\S]*?)\{%-?\s*endblueprint_example\s*-?%\}"),
]
KEY_FW = re.compile(r"^([ \t]*)([^:\n]*?)：[ \t]*$", re.M)
KV = re.compile(r"^([ \t]*)([^:#\n]+?):[ \t]+(.+)$", re.M)
RESERVED_START = re.compile(r"^[`*&@%!]", re.A)

def fix_block(text):
    lines = text.split("\n")
    out = []
    changed = 0
    for i, line in enumerate(lines):
        # 1. full-width colon key: no ASCII colon on the line, ends with ：,
        #    and the next line is indented deeper (a mapping value follows).
        m = KEY_FW.match(line)
        if m and ":" not in line:
            nxt = lines[i + 1] if i + 1 < len(lines) else ""
            if nxt.startswith(" ") or nxt == "":
                new = f"{m.group(1)}{m.group(2)}:"
                if new != line:
                    out.append(new)
                    changed += 1
                    continue
        out.append(line)
    text = "\n".join(out)

    def scalar_ok(val, want):
        """True if val alone parses as YAML to the expected container type."""
        try:
            v = yaml.safe_load(val)
        except yaml.YAMLError:
            return False
        return isinstance(v, want)

    def fix_kv(m):
        nonlocal changed
        indent, key, val = m.group(1), m.group(2), m.group(3)
        if val.startswith(('"', "'", "|", ">", "[", "{")):
            # [ / { open YAML flow collections, but Markdown links/values
            # starting with [ or { are translation damage: quote them unless
            # they parse as a genuine flow collection.
            if val.startswith("[") and not scalar_ok(val, list):
                pass  # fall through to quoting below
            elif val.startswith("{") and not scalar_ok(val, dict):
                pass
            else:
                return m.group(0)
        bad = (
            RESERVED_START.match(val)
            or ": " in val
            or val.endswith(":")
            or " #" in val
            or "：" in val
            or (val.startswith(("[", "{")) and not scalar_ok(val, (list, dict)))
        )
        if not bad:
            return m.group(0)
        changed += 1
        escaped = val.replace("\\", "\\\\").replace('"', '\\"')
        return f"{indent}{key}: \"{escaped}\""

    text = KV.sub(fix_kv, text)
    return text, changed

fixed_files = 0
fixed_spans = 0
for p in sorted(ROOT.rglob("*")):
    if p.suffix not in (".markdown", ".md", ".html"):
        continue
    t = p.read_text(encoding="utf-8", errors="replace")
    orig = t
    n = 0

    def repl(m):
        new, c = fix_block(m.group(1))
        nonlocal_totals[0] += c
        return m.group(0).replace(m.group(1), new, 1)

    nonlocal_totals = [0]
    for rx in SPANS:
        t = rx.sub(repl, t)
    n = nonlocal_totals[0]
    if t != orig:
        p.write_text(t, encoding="utf-8")
        fixed_files += 1
        fixed_spans += n
        print(f"  {p.as_posix()}: {n} line(s)")
print(f"DONE: {fixed_spans} line(s) in {fixed_files} file(s)")
