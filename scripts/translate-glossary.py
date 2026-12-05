#!/usr/bin/env python3
"""Translate source/_data/glossary.yml entry-by-entry, reassembling the exact
YAML structure afterwards. The file is a list of 92 term dicts; models keep
reflowing the folded block scalars when asked to translate the whole file, so
instead we translate only the definition/excerpt strings (as JSON batches)
and splice them back into the parsed structure."""
import json, os, re, sys, urllib.request
import yaml

SRC = "source/_data/glossary.yml"
API = "http://172.16.1.126:18080/v1/chat/completions"
KEY = "sk-56affc002dd495192473ead9451ba59cff18f7c8572b8fca9d4a3e657ec26822"

data = yaml.safe_load(open(SRC, encoding="utf-8"))

texts = []
for item in data:
    for field in ("definition", "excerpt"):
        t = item.get(field)
        if t and not re.search(r"[\u4e00-\u9fff]", t):
            texts.append((item["term"], field, t))

print(f"{len(texts)} 条待翻译")

PROMPT = """You translate Home Assistant glossary definitions from English to Simplified Chinese. Input is a JSON array of strings (markdown prose). Return ONLY a JSON array of the translated strings, same order, same count. Keep [markdown links](/paths/) and inline `code` exactly as they are. Use the established terms: action 动作, automation 自动化, device 设备, entity 实体, integration 集成, dashboard 仪表盘, scene 场景, script 脚本, area 区域, helper 辅助元素."""

def translate_batch(batch, retries=3):
    body = {"model": "openclaw-text", "temperature": 0, "stream": False,
            "reasoning_effort": "low", "max_tokens": 16000,
            "messages": [{"role": "system", "content": PROMPT},
                         {"role": "user", "content": json.dumps(batch, ensure_ascii=False)}]}
    req = urllib.request.Request(API, data=json.dumps(body).encode(),
        headers={"Content-Type": "application/json", "Authorization": f"Bearer {KEY}"})
    for attempt in range(1, retries + 1):
        try:
            out = json.load(urllib.request.urlopen(req, timeout=300))["choices"][0]["message"]["content"]
            out = out.strip()
            m = re.search(r"\[.*\]", out, re.S)
            arr = json.loads(m.group(0))
            if isinstance(arr, list) and len(arr) == len(batch):
                return arr
            print(f"  批次长度不符 {len(arr) if isinstance(arr, list) else '?'} != {len(batch)}，重试 {attempt}", file=sys.stderr)
        except Exception as e:
            print(f"  批次失败: {str(e)[:120]}，重试 {attempt}", file=sys.stderr)
    return None

results = {}
BATCH = 4
for i in range(0, len(texts), BATCH):
    batch = texts[i:i+BATCH]
    arr = translate_batch([t for _, _, t in batch])
    if arr is None:
        print(f"  放弃批次 @{i}"); continue
    for (term, field, _), tr in zip(batch, arr):
        results[(term, field)] = tr.replace("\r", "")
    print(f"  {min(i+BATCH, len(texts))}/{len(texts)}")

for item in data:
    for field in ("definition", "excerpt"):
        if (item["term"], field) in results:
            item[field] = results[(item["term"], field)]

def repr_str(dumper, data):
    if "\n" in data:
        return dumper.represent_scalar("tag:yaml.org,2002:str", data, style="|-")
    return dumper.represent_scalar("tag:yaml.org,2002:str", data)

class Dumper(yaml.SafeDumper):
    def ignore_aliases(self, data): return True
Dumper.add_representer(str, repr_str)

header = """## Glossary
#
# Format is a list of terms, each term is a dictionary with the following keys:
# - term: The term to define (required)
# - definition: The definition of the term (required)
# - excerpt: Short excerpt of the definition, overrides definition for tooltips
#   (optional)
# - link: A URL to link to for more information (optional)
# - aliases: A list of aliases for the term (optional)
#
"""
out = yaml.dump(data, Dumper=Dumper, allow_unicode=True, width=110, sort_keys=False, default_flow_style=False)
open(SRC, "w", encoding="utf-8", newline="\n").write(header + out)
print("glossary.yml 翻译完成")
