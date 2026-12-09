---
title: "测试类字符串：string_like"
function_name: "string_like"
description: "测试一个值是否为字符串、bytes 或 bytearray。"
available_as:
  - test
category: type
return_type: boolean
limited: true
since: "2023.11"
related_functions:
  - string
  - iterable
  - sequence
  - typeof
---

`string_like` 测试用于检查一个值是否为字符串或类字符串对象。对于字符串、bytes 和 bytearray，它返回 `true`；对于其他所有内容（包括列表、数字和字典），它返回 `false`。

内置的 [`string`](/home-assistant/template-functions/string_test/) 测试只匹配文本字符串。字符串、bytes 和 bytearray 都是可迭代的，因此 [`iterable`](/home-assistant/template-functions/iterable/) 测试对它们同样返回 `true`。当您想将这些类文本的值与列表、元组等集合区分开时，请使用 `string_like`。

{% include template_functions/usage.md %}

{% template_function_usage %}
test: |
  {% if "hello" is string_like %}
    It is string-like
  {% endif %}
type: string
output: "It is string-like"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
string_like(
    value: Any,
) -> bool
```

### 函数参数

以下参数可以提供给此测试。

{% function_parameters %}
value:
  description: >
    要测试的值。如果该值是字符串、bytes 或 bytearray，则返回 `true`。
  required: true
  type: any
{% endfunction_parameters %}

## 良好实践

- 字符串、bytes 和 bytearray 会通过测试。内置的 [`string`](https://www.home-assistant.io/template-functions/string_test/) 测试仅对字符串通过。
- 数字、列表、元组、集合和字典不会通过测试。
- 若要仅查找集合，可将此测试与 `iterable` 结合使用：`value is iterable and value is not string_like`。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 区分类文本的值与其他值

检查一个值是字符串或 bytes，而不是列表或数字。

{% example %}
template: |
  {{ "abc" is string_like }}
  {{ ("616263" | from_hex) is string_like }}
  {{ [1, 2, 3] is string_like }}
  {{ 42 is string_like }}
type: boolean
output: |
  true
  true
  false
  false
{% endexample %}

### 查找集合但排除文本

字符串是可迭代的，因此仅使用 `iterable` 也会匹配它们。请使用 `is not string_like` 将它们排除。

{% example %}
template: |
  {{ "abc" is iterable and "abc" is not string_like }}
  {{ [1, 2, 3] is iterable and [1, 2, 3] is not string_like }}
type: boolean
output: |
  false
  true
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
