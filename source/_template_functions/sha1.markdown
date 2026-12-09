---
title: "SHA1 哈希：sha1"
function_name: "sha1"
description: "计算字符串的 SHA1 哈希值。"
available_as:
  - function
  - filter
category: encoding
return_type: string
limited: false
since: "0.117"
related_functions:
  - md5
  - sha256
  - sha512
---

`sha1` 模板函数计算字符串的 SHA1 哈希值，并以十六进制字符串的形式返回结果。SHA1 可以从任意输入字符串生成一个 160 位（40 个十六进制字符）的哈希值。

当您需要比 MD5 更长的哈希值来生成标识符或校验和时，这会很有用。与 MD5 的 32 个字符相比，SHA1 提供 40 个字符的十六进制输出。与 MD5 一样，不建议将其用于安全敏感的用途。对于加密相关的使用场景，请优先使用 [`sha256`](/home-assistant/template-functions/sha256/) 或 [`sha512`](/home-assistant/template-functions/sha512/)。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ sha1("Hello, World!") }}'
type: string
output: "0a0a9f2a6772942557ab5355d76af442f8f65e01"

---
filter: '{{ "Hello, World!" | sha1 }}'
type: string
output: "0a0a9f2a6772942557ab5355d76af442f8f65e01"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
sha1(
    value: str,
) -> str
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
value:
  description: >
    要进行哈希计算的字符串。该字符串在哈希计算前会被编码为 UTF-8。
  required: true
  type: string
{% endfunction_parameters %}

## 背景知识

- SHA1 已不再被认为适用于加密用途。对于任何敏感内容，请优先使用 [`sha256`](/home-assistant/template-functions/sha256/) 或 [`sha512`](/home-assistant/template-functions/sha512/)。
- 结果始终是一个 40 个字符的小写十六进制字符串。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 生成唯一标识符

根据实体（entity）ID 和日期的组合创建一个一致的标识符。

{% example %}
template: '{{ sha1("sensor.temperature_" ~ now().date() | string) }}'
type: string
output: "b2e5f8a1c3d4e6f7a8b9c0d1e2f3a4b5c6d7e8f9"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
