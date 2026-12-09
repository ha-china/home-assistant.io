# One-off repair for {% term %} tags damaged by early translation waves
# (before Liquid masking was hardened). Ruby SYNTAX requires the optional
# display text to be ASCII or double-quoted; several classes of breakage:
#   1. {% term integration 集成 %}      -> unquoted CJK text (syntax error)
#   2. {% term 实体 %}                  -> the term itself was translated
#   3. {% term "应用" %}                -> quoted term replaced by CJK
# Repair uses the upstream base revision's tag at the same ordinal position
# as the source of truth for the term; the Chinese text is kept as a quoted
# display text when the base tag had none.
import re, subprocess, yaml
from pathlib import Path

BASE = "b4ea53456ba"
SYNTAX = re.compile(r'^(\w+?|".+?")(?:\s+(\w+|".+"))?$', re.A)
TAG = re.compile(r"\{%\s*term\s+([^%]*?)%\}")

glossary = yaml.safe_load(Path("source/_data/glossary.yml").read_text(encoding="utf-8"))
KNOWN = set()
for e in glossary:
    KNOWN.add(str(e["term"]).lower())
    for a in e.get("aliases") or []:
        KNOWN.add(str(a).lower())

# Manual fallback mapping for files with no base revision (CJK -> glossary term).
CJK_MAP = {
    "实体": "entity", "设备": "device", "集成": "integration", "区域": "area",
    "楼层": "floor", "字符串": "string", "列表": "list", "标签": "label",
    "场景": "scene", "助手": "helper", "状态": "state", "自动化": "automation",
    "模板": "template", "条件": "condition", "函数": "function", "筛选器": "filter",
    "测试": "test", "布尔值": "boolean", "浮点数": "float", "整数": "integer",
    "可迭代对象": "iterable", "日期时间": "datetime", "任意": "any", "域": "domain",
    "触发器": "trigger", "轮询": "polling", "主题": "topic", "服务": "service",
}

def base_tags(rel):
    r = subprocess.run(["git", "show", f"{BASE}:{rel}"], capture_output=True, text=True,
                       encoding="utf-8", errors="replace")
    if r.returncode != 0:
        return None
    return TAG.findall(r.stdout)

def term_of(args):
    m = SYNTAX.match(args.strip())
    return m.group(1).strip('"') if m else None

def in_glossary(term):
    return term.lower() in KNOWN

fixed_files = 0
fixed_tags = 0
for p in sorted(Path("source").rglob("*")):
    if p.suffix not in (".markdown", ".md", ".html"):
        continue
    rel = p.as_posix()
    text = p.read_text(encoding="utf-8", errors="replace")
    tags = TAG.findall(text)
    if not tags:
        continue
    btags = base_tags(rel)
    use_base = btags is not None and len(btags) == len(tags)
    out = []
    changed = 0
    last = 0
    for i, m in enumerate(TAG.finditer(text)):
        args = m.group(1).strip()
        sm = SYNTAX.match(args)
        term = term_of(args) if sm else None
        ok = bool(sm) and term and in_glossary(term)
        if ok:
            new_args = args
        else:
            b = btags[i] if use_base else None
            bterm = term_of(b) if b else None
            if b and bterm and in_glossary(bterm):
                # Prefer the base term; keep a CJK display text when the base
                # tag had none and the damaged tag carried CJK.
                has_cjk = re.search(r"[\u4e00-\u9fff]", args)
                btext = (sm.group(2) if (sm and sm.group(2)) else None)
                if not btext and has_cjk and '"' not in args:
                    disp = args.split(None, 1)
                    disp = disp[1].strip() if len(disp) > 1 else ""
                    if disp and not sm:
                        # term itself was CJK: display the whole damaged args
                        disp = args
                    if disp:
                        new_args = f'{bterm} "{disp}"'
                    else:
                        new_args = bterm
                else:
                    new_args = b
            elif term and not re.search(r"[\u4e00-\u9fff]", term) and in_glossary(term):
                # Base unusable: keep the English term, quote the CJK text.
                parts = args.split(None, 1)
                if len(parts) == 2 and '"' not in args:
                    new_args = f'{parts[0]} "{parts[1].strip()}"'
                else:
                    new_args = term
            else:
                # Last resort: map known CJK terms.
                cjk = args.strip().strip('"')
                mapped = CJK_MAP.get(cjk)
                new_args = mapped if mapped else args
        new_tag = f"{{% term {new_args} %}}"
        if new_tag != m.group(0):
            changed += 1
        out.append(text[last:m.start()])
        out.append(new_tag)
        last = m.end()
    out.append(text[last:])
    if changed:
        p.write_text("".join(out), encoding="utf-8")
        fixed_files += 1
        fixed_tags += changed
        print(f"  {rel}: {changed} tag(s) fixed")

print(f"DONE: {fixed_tags} tag(s) in {fixed_files} file(s)")
