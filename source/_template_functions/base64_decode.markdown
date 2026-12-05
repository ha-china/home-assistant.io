---
title: "从 base64 解码：base64_decode"
function_name: "base64_decode"
description: "解码 base64 编码的字符串。"
available_as:
  - filter
category: encoding
return_type: string
limited: false
since: "0.117"
related_functions:
  - base64_encode
---

`base64_decode` 过滤器接收一个 base64 编码的字符串，并将其解码回原始形式。默认情况下，它返回一个 UTF-8 字符串，但你可以将编码设置为 `none` 以获取原始字节。

当你从外部服务或 {% term sensors %} 接收 base64 编码的数据时，这非常有用。例如，某些 MQTT 消息包含 base64 编码的负载，某些 API 以 base64 格式返回数据，或者你可能收到需要解码的编码凭据。可选的 `encoding` 参数让你可以控制解码后的字节如何被解释。在处理不是文本字符串的二进制数据时，将其设置为 `none`。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ "SGVsbG8sIFdvcmxkIQ==" | base64_decode }}'
type: string
output: "Hello, World!"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
value | base64_decode(
    encoding: str | None = "utf-8",
) -> str | bytes
```

### 函数参数

以下参数可以提供给此过滤器。

{% function_parameters %}
value:
  description: >
    要解码的 base64 编码字符串。
  required: true
  type: string
encoding:
  description: >
    将解码后的字节转换为字符串时使用的字符编码。默认为 `utf-8`。设置为 `none` 可返回原始字节而不是字符串。
  required: false
  default: '"utf-8"'
  type: string
{% endfunction_parameters %}

## 解码为原始字节

将 `encoding` 设置为 `none` 以获取原始字节而不是字符串。当编码的数据不是文本时，这非常有用。

{% example %}
template: '{{ "AQIDBA==" | base64_decode(encoding=none) }}'
type: bytes
output: "b'\\x01\\x02\\x03\\x04'"
{% endexample %}

## 需要了解的信息

- 默认情况下，解码后的字节被解释为 UTF-8。非 UTF-8 的二进制数据会引发错误，除非你传入 `encoding=none`。
- 设置 `encoding=none` 会返回原始字节，它们会以 `b'...'` 前缀显示，并且不能直接与字符串拼接。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 解码 MQTT 负载

解码从 MQTT 主题接收到的 base64 编码消息。

{% example %}
template: '{{ states("sensor.mqtt_encoded") | base64_decode }}'
type: string
output: "Temperature: 21.5C"
{% endexample %}

### 解码并解析 JSON

解码一个包含 JSON 数据的 base64 字符串，然后解析它。

{% example %}
template: |
  {% set decoded = "eyJ0ZW1wIjogMjEuNX0=" | base64_decode %}
  {{ decoded | from_json }}
type: dict
output: "{'temp': 21.5}"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
