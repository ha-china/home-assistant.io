---
title: "将值打包为字节：pack"
function_name: "pack"
description: "使用 Python struct 格式字符串将值打包为字节。"
available_as:
  - function
  - filter
category: encoding
return_type: bytes
limited: true
since: "2023.4"
related_functions:
  - unpack
  - from_hex
  - base64_encode
---

`pack` 模板函数使用 Python struct 格式字符串将值转换为 bytes 对象。这与 Python 的 `struct.pack` 函数相同，允许您按照指定的格式将数字和其他值转换为其二进制表示形式。

此函数主要用于物联网（IoT）和底层设备通信。许多物联网 {% term devices %} 使用二进制协议进行通信，您需要以特定的字节格式发送数据。例如，您可能需要将温度值作为大端序 16 位整数发送到蓝牙设备，或者为连接 MQTT 的微控制器打包命令字节序列。格式字符串遵循 [Python struct 模块语法](https://docs.python.org/3/library/struct.html#format-characters)。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ pack(1234, ">H") }}'
type: bytes
output: "b''\\x04\\xd2''"

---
filter: '{{ 1234 | pack(">H") }}'
type: bytes
output: "b''\\x04\\xd2''"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
pack(
    value: Any,
    format_string: str,
) -> bytes | None
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
value:
  description: >
    要打包为字节的值。其类型必须与格式字符串所期望的类型匹配（例如，`>H` 需要整数）。
  required: true
  type: any
format_string:
  description: >
    描述字节布局的 Python struct 格式字符串。常见格式包括 `>H`（大端序无符号短整型）、`<i`（小端序有符号整型）、`>f`（大端序浮点型）。所有选项请参阅 [Python struct 文档](https://docs.python.org/3/library/struct.html#format-characters)。
  required: true
  type: string
{% endfunction_parameters %}

## 常用格式字符串

以下是您最常使用的格式字符串。`>` 前缀表示大端序（最高有效字节在前），`<` 表示小端序（最低有效字节在前）。

- `>B`：大端序无符号字节（1 字节）
- `>H`：大端序无符号短整型（2 字节）
- `>I`：大端序无符号整型（4 字节）
- `>f`：大端序浮点型（4 字节）
- `<H`：小端序无符号短整型（2 字节）
- `<i`：小端序有符号整型（4 字节）

## 注意事项

- 值的类型必须与格式说明符匹配，否则打包会失败。`>H` 需要一个介于 0 到 65535 之间的整数。
- 字节序很重要。`>` 是大端序（网络字节序），`<` 是小端序。
- 返回原始字节。若要通过文本通道传输，请与 [`base64_encode`](/home-assistant/template-functions/base64_encode/) 结合使用。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 为 BLE 设备打包温度值

将温度读数打包为大端序 16 位整数，以便传输到低功耗蓝牙（Bluetooth Low Energy）设备。

{% example %}
template: |
  {{
    states("sensor.temperature") | float | round(0) | int
    | pack(">H") | base64_encode
  }}
type: string
output: "ABU="
{% endexample %}

### 打包浮点数值

将浮点数打包为其二进制表示形式。

{% example %}
template: '{{ 3.14 | pack(">f") }}'
type: bytes
output: "b'@H\\xf5\\xc3'"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
