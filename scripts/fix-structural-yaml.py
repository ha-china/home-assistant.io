# Targeted structural repairs identified by bisect-yaml-blocks.py.
import re
from pathlib import Path

def patch(path, pairs):
    p = Path(path)
    t = p.read_text(encoding="utf-8")
    orig = t
    for old, new in pairs:
        if old not in t:
            print(f"  !! 未命中: {path} :: {old[:50]!r}")
            continue
        t = t.replace(old, new)
    if t != orig:
        p.write_text(t, encoding="utf-8")
        print(f"  修复: {path}")

# 1. Mangled quoted key "port: name": (upstream form) was translated into
#    "port: "name\":" — unbalanced quotes inside a mapping key.
patch("source/_integrations/numato.markdown", [
    ('            "port: "name\\":"', '            "port: name":'),
])
patch("source/_integrations/remote_rpi_gpio.markdown", [
    ('    "port: "name\\":"', '    "port: name":'),
])

# 2. modbus count description: translation inserted "custom" with quotes
#    inside an open double-quoted scalar and mangled the closing quote.
#    Upstream keeps data_type: custom unquoted inside backticks.
patch("source/_integrations/modbus.markdown", [
    ('      description: "读取当前温度所需的寄存器数量。\n      **仅对 `data_type: "custom` 和 `data_type: string` 有效**，其他数据类型的 count 会自动计算。\\""',
     '      description: "读取当前温度所需的寄存器数量。\n      **仅对 `data_type: custom` 和 `data_type: string` 有效**，其他数据类型的 count 会自动计算。"'),
    ('      description: "要读取的寄存器数量。\n      **仅对 `data_type: "custom` 和 `data_type: string` 有效**，其他数据类型的数量会自动计算。\\""',
     '      description: "要读取的寄存器数量。\n      **仅对 `data_type: custom` 和 `data_type: string` 有效**，其他数据类型的数量会自动计算。"'),
])
print("DONE")
