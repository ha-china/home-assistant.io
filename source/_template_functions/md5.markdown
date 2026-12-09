---
title: "MD5 哈希：md5"
function_name: "md5"
description: "计算字符串的 MD5 哈希值。"
available_as:
  - function
  - filter
category: encoding
return_type: string
limited: false
since: "0.117"
related_functions:
  - sha1
  - sha256
  - sha512
---

`md5` 模板函数计算字符串的 MD5 哈希值，并以十六进制字符串的形式返回结果。MD5 会从任意输入字符串生成一个 128 位（32 个十六进制字符）的哈希值。

当您需要从一个可变长度的字符串生成一个一致的、固定长度的标识符时，这会很有用。例如，您可以对实体（entity）ID 进行哈希以创建唯一的文件名、生成缓存键，或创建一个确定性标识符供外部服务使用。请注意，MD5 在密码哈希或安全用途上不被认为是加密安全的。如需更强的哈希算法，请使用 [`sha256`](/home-assistant/template-functions/sha256/) 或 [`sha512`](/home-assistant/template-functions/sha512/)。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ md5("Hello, World!") }}'
type: string
output: "65a8e27d8879283831b664bd8b7f0ad4"

---
filter: '{{ "Hello, World!" | md5 }}'
type: string
output: "65a8e27d8879283831b664bd8b7f0ad4"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
md5(
    value: str,
) -> str
```

### 函数参数

以下参数可以提供给此函数。

{% function_parameters %}
value:
  description: >
    要哈希的字符串。该字符串在哈希之前会被编码为 UTF-8。
  required: true
  type: string
{% endfunction_parameters %}

## 背景知识

- MD5 对于密码或敏感数据来说并不安全。对于这些用途，请使用 [`sha256`](/home-assistant/template-functions/sha256/) 或 [`sha512`](/home-assistant/template-functions/sha512/)。
- 输入在哈希之前会被编码为 UTF-8，输出为小写十六进制，长度始终为 32 个字符。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 生成唯一标识符

从实体 ID 创建一个简短且一致的标识符。

{% example %}
template: '{{ "light.living_room_ceiling" | md5 }}'
type: string
output: "a3c2f8b1d4e5f6a7b8c9d0e1f2a3b4c5"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
