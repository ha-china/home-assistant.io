---
title: "将字节解包为值：unpack"
function_name: "unpack"
description: "使用 Python struct 格式字符串将字节解包为一个值。"
available_as:
  - function
  - filter
category: encoding
return_type: any
limited: true
since: "2023.4"
related_functions:
  - pack
  - from_hex
  - base64_decode
---

`unpack` 模板函数使用 struct 格式字符串将字节转换为 Python 原生值。它是 [`pack`](/home-assistant/template-functions/pack/) 的反向操作，工作方式类似于 Python 的 `struct.unpack_from` 函数，根据指定的格式从字节序列中提取单个值。

此函数主要用于物联网（IoT）和底层设备通信。许多物联网 {% term devices %} 以原始字节形式发送数据，需要根据特定格式进行解释。例如，蓝牙 {% term sensor %} 可能以 16 位大端整数形式发送温度，或者连接 MQTT 的微控制器可能以打包的二进制格式报告值。可选的 `offset` 参数允许您跳过数据开头的字节，这在您需要的值不在字节序列开头时非常有用。格式字符串遵循 [Python struct 模块语法](https://docs.python.org/3/library/struct.html#format-characters)。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ unpack("04d2" | from_hex, ">H") }}'
type: integer
output: "1234"

---
filter: '{{ "04d2" | from_hex | unpack(">H") }}'
type: integer
output: "1234"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
unpack(
    value: bytes,
    format_string: str,
    offset: int = 0,
) -> Any | None
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
value:
  description: >
    要解包的字节对象。必须包含足够的字节以满足指定的格式字符串。
  required: true
  type: string
format_string:
  description: >
    一个 Python struct 格式字符串，描述如何解释这些字节。常见格式包括 `>H`（大端无符号短整型）、`<i`（小端有符号整型）、`>f`（大端浮点型）。所有选项请参阅 [Python struct 文档](https://docs.python.org/3/library/struct.html#format-characters)。
  required: true
  type: string
offset:
  description: >
    解包之前从数据开头跳过的字节数。默认为 `0`（从开头开始）。
  required: false
  default: "0"
  type: integer
{% endfunction_parameters %}

## 使用偏移量

当您需要的值嵌入在较大的字节序列中时，可以使用 `offset` 参数跳转到正确的位置。

{% example %}
template: '{{ "000004d2" | from_hex | unpack(">H", offset=2) }}'
type: integer
output: "1234"
{% endexample %}

## 需要了解的事项

- 只解包单个值。如果您的格式字符串描述了多个字段，则只返回第一个。当您需要所有字段时，请使用不同的偏移量多次调用 `unpack`。
- 字节序列从 `offset` 开始必须包含足够的字节以满足格式字符串，否则该函数返回 `None`。
- 格式字符串遵循 [Python struct 模块语法](https://docs.python.org/3/library/struct.html#format-characters)，其中 `<` 和 `>` 设置小端或大端字节序。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 解码 BLE 传感器读数

从以 base64 编码的大端字节发送数据的低功耗蓝牙（Bluetooth Low Energy）传感器中解码温度值。

{% example %}
template: |
  {% set raw = states("sensor.ble_raw") | base64_decode(encoding=none) %}
  {{ raw | unpack(">h") / 100 }}
type: float
output: "21.5"
{% endexample %}

### 解码十六进制编码的传感器值

将 [`from_hex`](/home-assistant/template-functions/from_hex/) 与 `unpack` 结合使用，解码包含打包整数的十六进制字符串。

{% example %}
template: '{{ "04d2" | from_hex | unpack(">H") }}'
type: integer
output: "1234"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
