# Final repair for YAML-parsing Liquid blocks (HEAD baseline). Three safe
# rule classes, applied only to genuine key-value lines via a state machine
# that skips multi-line quoted scalars and block scalars:
#   B: full-width colon key   "接收机型号："  -> "接收机型号:"
#   A: value starting with a reserved char (` * & @ or [ { unless a valid
#      flow collection)       -> quote (escape " and \)
#   E: value wrapped in curly quotes  “...”  -> "..."
# Each block is YAML-validated after repair; if it still fails, the block's
# changes are reverted.
import re
import yaml
from pathlib import Path

ROOT = Path("source")
SPANS = [
    re.compile(r"\{%-?\s*configuration(?:\s+[^%]*?)?-?%\}\n([\s\S]*?)\{%-?\s*endconfiguration\s*-?%\}"),
    re.compile(r"\{%-?\s*configuration_basic(?:\s+[^%]*?)?-?%\}\n([\s\S]*?)\{%-?\s*endconfiguration_basic\s*-?%\}"),
    re.compile(r"\{%-?\s*example(?:\s+[^%]*?)?-?%\}\n([\s\S]*?)\{%-?\s*endexample\s*-?%\}"),
    re.compile(r"\{%-?\s*options_ui\s*-?%\}\n([\s\S]*?)\{%-?\s*endoptions_ui\s*-?%\}"),
    re.compile(r"\{%-?\s*options_yaml\s*-?%\}\n([\s\S]*?)\{%-?\s*endoptions_yaml\s*-?%\}"),
]
KEY_FW = re.compile(r"^([ \t]*)([^:#\n]*?)：[ \t]*$")
KV = re.compile(r'^([ \t]*)([^:#"\n][^:#\n]*?):[ \t]+(.+)$')
CURLY = re.compile(r"^“(.*)”$")
FLOW_BAD = re.compile(r"^[`*&@\[{]")


class L(yaml.SafeLoader):
    pass


L.add_multi_constructor("!", lambda ldr, s, n: None)


def scalar_ok(val, want):
    try:
        v = yaml.safe_load(val)
    except yaml.YAMLError:
        return False
    return isinstance(v, want)


def dq_scan(line, inside):
    """Scan a line inside a double-quoted scalar; return True if still open."""
    i, n = 0, len(line)
    while i < n:
        c = line[i]
        if c == "\\":
            i += 2
            continue
        if c == '"':
            inside = False
        i += 1
    return inside


def sq_scan(line, inside):
    i, n = 0, len(line)
    while i < n:
        c = line[i]
        if c == "'":
            if i + 1 < n and line[i + 1] == "'":
                i += 2
                continue
            inside = False
        i += 1
    return inside


def repair_block(text):
    lines = text.split("\n")
    out, changed = [], 0
    dq = sq = False      # inside a multi-line quoted scalar
    block_key_indent = None  # inside a block scalar (| or >)
    for line in lines:
        if dq or sq:
            dq = dq_scan(line, dq) if dq else dq
            sq = sq_scan(line, sq) if sq else sq
            out.append(line)
            continue
        if block_key_indent is not None:
            if line.strip() == "" or len(line) - len(line.lstrip(" ")) > block_key_indent:
                out.append(line)
                continue
            block_key_indent = None
        m = KEY_FW.match(line)
        if m and ":" not in line:
            nxt = lines[len(out) + 1] if len(out) + 1 < len(lines) else ""
            if nxt.startswith(" ") or nxt == "":
                out.append(f"{m.group(1)}{m.group(2)}:")
                changed += 1
                continue
        m = KV.match(line)
        new_line = None
        if m:
            indent, key, val = m.groups()
            if val.startswith(("|", ">")) and re.match(r"^[|>][0-9]*[+-]?\s*(#.*)?$", val):
                block_key_indent = len(indent)
            elif val.startswith('"'):
                dq = dq_scan(val[1:], True)
            elif val.startswith("'"):
                sq = sq_scan(val[1:], True)
            else:
                cm = CURLY.match(val)
                if cm and '"' not in val and "\\" not in val:
                    new_line = f'{indent}{key}: "{cm.group(1)}"'
                elif FLOW_BAD.match(val):
                    if val.startswith("{{") or val.startswith("{%"):
                        pass  # Liquid render result: quoting would change the parsed type
                    elif val.startswith("[") and scalar_ok(val, list):
                        pass
                    elif val.startswith("{") and scalar_ok(val, dict):
                        pass
                    else:
                        esc = val.replace("\\", "\\\\").replace('"', '\\"')
                        new_line = f'{indent}{key}: "{esc}"'
        out.append(new_line if new_line is not None else line)
        if new_line is not None:
            changed += 1
    return "\n".join(out), changed


LIQUID_MASK = re.compile(r"\{%[\s\S]*?%\}|\{\{[\s\S]*?\}\}")
WHOLE_LINE_TAG = re.compile(r"(?m)^[ \t]*\{%[^\n]*?%\}[ \t]*(?:\n|$)")


def parse_ok(text):
    # Whole-line Liquid tags ({% if %}, {% endif %}...) vanish like Jekyll
    # renders them; inline tokens become a safe scalar.
    t = WHOLE_LINE_TAG.sub("", text)
    t = LIQUID_MASK.sub("X", t)
    try:
        yaml.load(t, Loader=L)
        return True
    except yaml.YAMLError:
        return False


fixed_files = 0
for p in sorted(ROOT.rglob("*")):
    if p.suffix not in (".markdown", ".md", ".html"):
        continue
    t = p.read_text(encoding="utf-8", errors="replace")
    orig = t

    def repl(m):
        new, n = repair_block(m.group(1))
        if n and not parse_ok(new):
            return m.group(0)  # repair invalid -> revert this block
        repl.count += n
        return m.group(0).replace(m.group(1), new, 1)

    repl.count = 0
    for rx in SPANS:
        t = rx.sub(repl, t)
    if t != orig:
        p.write_text(t, encoding="utf-8")
        fixed_files += 1
        print(f"  {p.as_posix()}: {repl.count} line(s)")
print(f"DONE: {fixed_files} file(s)")
