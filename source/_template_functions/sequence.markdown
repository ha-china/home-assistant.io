---
title: "sequence 测试"
function_name: "sequence"
description: "测试一个值是否为序列（sequence，列表、元组、字符串或字典）。"
available_as:
  - test
category: type
return_type: boolean
limited: true
since: "0.7"
related_functions:
  - iterable
  - mapping
  - list
  - typeof
---

`sequence` 测试检查一个值是否具有长度并且可以被索引。这包括列表、元组、字符串和字典。与 [`iterable`](/home-assistant/template-functions/iterable/) 测试不同，它对生成器和集合返回 `false`。它对数字和 `none` 也返回 `false`。

当你需要区分序列（有序、可索引的集合）和映射（mapping，键值对集合）时，这个测试非常有用。例如，在处理可能是列表或字典的 {% term entity %} 属性时，使用 `sequence` 进行测试（并确认该值不是 [`mapping`](/home-assistant/template-functions/mapping/)）可以让你确定访问数据的正确方式。

{% include template_functions/usage.md %}

{% template_function_usage %}
test: |
  {% if [1, 2, 3] is sequence %}
    It is a sequence
  {% endif %}
type: string
output: "It is a sequence"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
sequence(
    value: Any,
) -> bool
```

### 函数参数

此测试可以接受以下参数。

{% function_parameters %}
value:
  description: >
    要测试的值。如果该值是序列（列表、元组、字符串或字典），则返回 `true`。
  required: true
  type: any
{% endfunction_parameters %}

## 背景知识

- 在 Jinja 中，字典也会通过此测试，因此当你需要排除字典时，请配合 `is not mapping` 使用。
- 字符串会作为序列通过测试，因为它们的行为类似于字符组成的序列。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 检查各种类型

列表、字符串和字典都是序列，但数字不是。

{% example %}
template: |
  {{ [1, 2, 3] is sequence }}
  {{ "hello" is sequence }}
  {{ {"a": 1} is sequence }}
  {{ 42 is sequence }}
type: boolean
output: |
  true
  true
  true
  false
{% endexample %}

### 确定如何处理数据

在索引访问之前，先检查某个属性是否为类似列表的序列。

{% example %}
template: |
  {% set data = state_attr("sensor.forecast", "list") %}
  {% if data is sequence and data is not mapping %}
    First item: {{ data[0] }}
  {% endif %}
type: string
output: "First item: sunny"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
