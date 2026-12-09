---
title: "测试同一对象：sameas"
function_name: "sameas"
description: "测试一个值是否与另一个值是同一对象（同一性检查）。"
available_as:
  - test
category: type
return_type: boolean
limited: true
since: "0.7"
related_functions:
  - eq
  - none
  - defined
---

`sameas` 测试检查两个值是否是内存中的同一个对象（同一性），而不仅仅是值相等。它等同于 Python 的 `is` 运算符。使用 `value is sameas(other)` 来执行该检查。

在大多数 Home Assistant 模板中，你会使用 [`eq`](/home-assistant/template-functions/eq/) 或 `==` 进行值比较。`sameas` 测试主要用于需要区分同一性和相等性的场景，例如检查一个值是否是 `true`、`false` 或 `none` 这些单例本身，而不仅仅是与它们相等。

{% include template_functions/usage.md %}

{% template_function_usage %}
test: |
  {% if true is sameas(true) %}
    Same object
  {% endif %}
type: string
output: "Same object"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
sameas(
    value: Any,
    other: Any,
) -> bool
```

### 函数参数

以下参数可以提供给此测试。

{% function_parameters %}
value:
  description: >
    要测试的值。这是同一性检查的左侧操作数。
  required: true
  type: any
other:
  description: >
    用于比较的对象。该测试检查两者是否指向同一个对象。
  required: true
  type: any
{% endfunction_parameters %}

## 背景知识

- 是同一性，而非相等性。即使 `1 == true`，`1 is sameas(true)` 的结果也是 `false`。
- 主要用于检查 `true`、`false` 和 `none` 这类单例。对于普通的值比较，请使用 [`eq`](/home-assistant/template-functions/eq/)。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 同一性与相等性

两个值可以相等，但不是同一个对象。

{% example %}
template: |
  {{ true is sameas(true) }}
  {{ 1 is sameas(true) }}
type: boolean
output: |
  true
  false
{% endexample %}

### 检查特定的单例

验证一个值是否是真正的 `none` 单例，而不是某个等于 `None` 的值。

{% example %}
template: |
  {% set val = none %}
  {% if val is sameas(none) %}
    Value is None
  {% endif %}
type: string
output: "Value is None"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
