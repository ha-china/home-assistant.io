import re
from pathlib import Path

ALERT = re.compile(r'^((\s*\w+(=([\w.]+?|".+?"))?)*)$', re.A)
DETAILS = re.compile(r'^(".+?")((\s+\w+(=([\w\.]+?|".+?"))?)*)$', re.A)
bad_alert = []
bad_details = []
for p in Path("source").rglob("*"):
    if p.suffix not in (".markdown", ".md", ".html"):
        continue
    t = p.read_text(encoding="utf-8", errors="replace")
    for m in re.finditer(r"\{%\s*alert\s+([^%]*?)%\}", t):
        if not ALERT.match(m.group(1).strip()):
            bad_alert.append((p.as_posix(), m.group(1).strip()[:70]))
    for m in re.finditer(r"\{%\s*details\s+([^%]*?)%\}", t):
        if not DETAILS.match(m.group(1).strip()):
            bad_details.append((p.as_posix(), m.group(1).strip()[:70]))
print("alert 坏标签:", len(bad_alert))
for f, a in bad_alert[:8]:
    print("  ", f, "::", a)
print("details 坏标签:", len(bad_details))
for f, a in bad_details[:8]:
    print("  ", f, "::", a)
