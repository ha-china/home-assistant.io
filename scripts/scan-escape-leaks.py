import re
from pathlib import Path

hits = []
liquid_esc = re.compile(r"\{%[^%]*\\" + r'"[^%]*%\}')
lit_backslash_n = re.compile(r"(?<![\\`])\\n")
for p in Path("source").rglob("*"):
    if p.suffix not in (".markdown", ".md", ".html"):
        continue
    t = p.read_text(encoding="utf-8", errors="replace")
    for m in liquid_esc.finditer(t):
        hits.append((p.as_posix(), m.group(0)[:80]))
    for m in lit_backslash_n.finditer(t):
        ctx = t[max(0, m.start() - 40) : m.start() + 10].replace("\n", " ")
        hits.append((p.as_posix(), "literal \\n :: ..." + ctx))
print("转义泄漏:", len(hits))
for f, h in hits[:15]:
    print("  ", f, "::", h)
