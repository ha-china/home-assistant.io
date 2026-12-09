# Scan every {% configuration %} / {% configuration_basic %} block: the
# plugin SafeYAML.load()s the block content, so full-width colons in
# translated keys (：) break the build. Report blocks that fail to parse.
import re, yaml
from pathlib import Path

BLOCK = re.compile(r"\{%-?\s*configuration(?:_basic)?\s*-?%\}\n([\s\S]*?)\{%-?\s*endconfiguration(?:_basic)?\s*-?%\}")
bad = []
total = 0
for p in Path("source").rglob("*"):
    if p.suffix not in (".markdown", ".md", ".html"):
        continue
    t = p.read_text(encoding="utf-8", errors="replace")
    for m in BLOCK.finditer(t):
        total += 1
        content = m.group(1)
        try:
            data = yaml.safe_load(content)
            ok = isinstance(data, dict)
        except Exception:
            ok = False
        if not ok:
            bad.append((p.as_posix(), content.strip().split("\n")[0][:60]))
print(f"配置块总数: {total} | 解析失败: {len(bad)}")
for f, h in bad[:25]:
    print("  ", f, "::", h)
