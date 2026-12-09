---
title: "将十六进制字符串解码为字节：from_hex"
function_name: "from_hex"
description: "将十六进制字符串解码为字节。"
available_as:
  - filter
category: encoding
return_type: bytes
limited: true
since: "2023.4"
related_functions:
  - pack
  - unpack
  - base64_decode
---

`from_hex` 过滤器将十六进制字符串转换为字节（bytes）对象。输入字符串中的每两个十六进制字符会被转换为一个字节。例如，"48656c6c6f" 会解码为表示 "Hello" 的字节。

在处理以十六进制字符串表示二进制数据的物联网（IoT）{% term devices %}和协议时，这非常有用。许多 BLE（低功耗蓝牙）{% term sensors %}、Zigbee 设备和串口协议都以十六进制字符串的形式报告数据。`from_hex` 过滤器将这些十六进制字符串转换为字节，之后你可以使用 [`unpack`](/home-assistant/template-functions/unpack/) 进一步处理以提取数值，或将其解码为文本字符串。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ "48656c6c6f" | from_hex }}'
type: bytes
output: "b'Hello'"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
value | from_hex() -> bytes
```

### 函数参数

可以为该过滤器提供以下参数。

{% function_parameters %}
value:
  description: >
    要解码的十六进制字符串。必须包含偶数个十六进制字符（0-9、a-f、A-F）。
  required: true
  type: string
{% endfunction_parameters %}

## 背景知识

- 输入必须包含偶数个十六进制字符。长度为奇数的字符串会引发错误。
- 结果是原始字节。可以使用 [`string`](/home-assistant/template-functions/string/) 管道处理为文本，或使用 [`unpack`](/home-assistant/template-functions/unpack/) 处理为数值。
- 输入带有 `0x` 前缀会引发错误；请先去掉前缀。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 将十六进制传感器值解码为整数

使用 [`unpack`](/home-assistant/template-functions/unpack/) 将来自传感器的十六进制字符串转换为整数。

{% example %}
template: '{{ "04d2" | from_hex | unpack(">H") }}'
type: integer
output: "1234"
{% endexample %}

### 将十六进制解码为文本字符串

通过解码得到的字节，将十六进制编码的字符串转换为可读文本。

{% example %}
template: '{{ "486f6d65" | from_hex | string }}'
type: string
output: "Home"
{% endexample %}

### 处理 BLE 广播数据

从以十六进制字符串形式报告数据的 BLE 传感器中提取温度值。前两个字节（4 个十六进制字符）以大端有符号短整型（big-endian signed short）的形式包含温度值。

{% example %}
template: |
  {% set hex_data = states("sensor.ble_advertisement") %}
  {{ hex_data[:4] | from_hex | unpack(">h") / 100 }}
type: float
output: "21.5"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
