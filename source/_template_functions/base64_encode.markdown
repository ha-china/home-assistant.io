---
title: "编码为 base64：base64_encode"
function_name: "base64_encode"
description: "将字符串或字节编码为 base64 字符串。"
available_as:
  - filter
category: encoding
return_type: string
limited: false
since: "0.117"
related_functions:
  - base64_decode
---

`base64_encode` 过滤器将字符串或字节值转换为其 base64 编码表示形式。Base64 编码将二进制数据转换为仅使用可打印 ASCII 字符的文本格式，使其可以安全地用于仅支持文本的场合。

当你需要通过纯文本渠道发送二进制数据或凭据时，这非常有用。例如，某些 REST API 要求认证头采用 base64 编码，某些 MQTT 负载需要将二进制数据编码为文本，或者你可能需要在通知中嵌入图像数据。该过滤器同时接受字符串和原始字节，并将其编码为标准 base64 字符串。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ "Hello, World!" | base64_encode }}'
type: string
output: "SGVsbG8sIFdvcmxkIQ=="
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
value | base64_encode() -> str
```

### 函数参数

以下参数可提供给此过滤器。

{% function_parameters %}
value:
  description: >
    要编码的字符串或字节值。字符串在编码前会先转换为 UTF-8 字节。
  required: true
  type: string
{% endfunction_parameters %}

## 须知

- 字符串在 base64 编码前会先按 UTF-8 编码。
- 当输入长度不是三的倍数时，结果会包含 `=` 填充字符。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 创建基本认证头

通过对凭据进行 base64 编码来构建 HTTP 基本认证头。

{% example %}
template: '{{ ("username:password") | base64_encode }}'
type: string
output: "dXNlcm5hbWU6cGFzc3dvcmQ="
{% endexample %}

### 编码传感器数据以便传输

对传感器值进行编码，以便纳入仅支持 base64 的负载中。

{% example %}
template: '{{ states("sensor.temperature") | base64_encode }}'
type: string
output: "MjEuNQ=="
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
