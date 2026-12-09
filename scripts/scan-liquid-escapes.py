# Find Liquid tags with escaped quotes (\") inside — translation damage.
import re
from pathlib import Path

ROOT = Path("source")
LQ = re.compile(r"\{%[\s\S]*?%\}|\{\{[\s\S]*?\}\}")
hits = {}
for p in sorted(ROOT.rglob("*")):
    if p.suffix not in (".markdown", ".md", ".html"):
        continue
    t = p.read_text(encoding="utf-8", errors="replace")
    for m in LQ.finditer(t):
        if '\\"' in m.group(0):
            hits.setdefault(m.group(0)[:90], p.as_posix())
print(f"含转义引号的 Liquid 标签: {len(hits)}")
for tag, f in list(hits.items())[:15]:
    print(f"  {f} :: {tag}")
