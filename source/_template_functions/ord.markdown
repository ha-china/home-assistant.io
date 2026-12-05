---
title: "Unicode 码点：ord"
function_name: "ord"
description: "返回单个字符的 Unicode 码点。"
available_as:
  - filter
category: functional
return_type: integer
limited: true
since: "0.7"
related_functions: []
---

`ord` 过滤器返回单个字符的 Unicode 码点（一个整数）。它封装了 Python 内置的 `ord()` 函数。例如，`A` 变为 `65`，`a` 变为 `97`。

当您需要在 {% term templates %} 中处理字符编码时，这会很有用。例如，您可能需要将字符转换为其数字表示形式以进行协议通信、按数值比较字符，或基于字母表中的字符位置进行计算。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ "A" | ord }}'
type: integer
output: "65"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
ord(
    character: str,
) -> int
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
character:
  description: >
    要转换为其 Unicode 码点的单个字符。必须是长度为 1 的字符串。
  required: true
  type: string
{% endfunction_parameters %}

## 常见字符编码

一些常用的字符编码供参考：

{% example %}
template: |
  A = {{ "A" | ord }}, Z = {{ "Z" | ord }}
  a = {{ "a" | ord }}, z = {{ "z" | ord }}
  0 = {{ "0" | ord }}, 9 = {{ "9" | ord }}
title: ASCII 字符编码
type: string
output: |
  A = 65, Z = 90
  a = 97, z = 122
  0 = 48, 9 = 57
{% endexample %}

## 注意事项

- 输入必须恰好是一个字符。长度超过一个字符的字符串会引发错误。
- 适用于任何 Unicode 字符，而不仅仅是 ASCII。对于表情符号或非拉丁文字，码点可能是一个较大的数字。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 检查字符是否为大写

使用码点来判断一个字符是否为大写字母。

{% example %}
template: |
  {% set char = "H" %}
  {% set code = char | ord %}
  {{ code >= 65 and code <= 90 }}
title: 大写检查
type: boolean
output: "true"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
