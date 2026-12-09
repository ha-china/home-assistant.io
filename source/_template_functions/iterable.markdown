---
title: "测试是否可迭代：iterable"
function_name: "iterable"
description: "测试一个值是否可迭代。"
available_as:
  - test
category: type
return_type: boolean
limited: true
since: "0.7"
related_functions:
  - sequence
  - mapping
  - list
  - typeof
---

`iterable` 测试用于检查某个值是否可以迭代。对于列表、元组、字符串、字典、生成器以及其他可迭代类型，它返回 `true`。对于数字、布尔值和 `None` 等不可迭代类型，它返回 `false`。

当你需要在使用 {% jinja %}{% for %}{% endjinja %} 循环遍历某个值之前，先确认它是否可以循环时，这个测试非常有用。某些 {% term entity %} 属性有时可能是列表，有时则是单个值。使用 `iterable` 进行测试可以避免在值实际上无法循环时出现错误。

{% include template_functions/usage.md %}

{% template_function_usage %}
test: |
  {% if [1, 2, 3] is iterable %}
    It is iterable
  {% endif %}
type: string
output: "It is iterable"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
iterable(
    value: Any,
) -> bool
```

### 函数参数

可以为此测试提供以下参数。

{% function_parameters %}
value:
  description: >
    要测试的值。如果该值可以迭代，则返回 `true`。
  required: true
  type: any
{% endfunction_parameters %}

## 须知

- 字符串可以通过此测试，因为它们可以逐个字符地迭代。
- 如果你想排除字典，请使用 [`sequence`](/home-assistant/template-functions/sequence/)；如果只想匹配字典，请使用 [`mapping`](/home-assistant/template-functions/mapping/)。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 检查各种类型

列表、字符串和字典是可迭代的。数字和布尔值则不是。

{% example %}
template: |
  {{ [1, 2] is iterable }}
  {{ "hello" is iterable }}
  {{ 42 is iterable }}
type: boolean
output: |
  true
  true
  false
{% endexample %}

### 为循环添加保护

仅当属性确实可迭代时，才尝试遍历它。

{% example %}
template: |
  {% set items = state_attr("sensor.device", "features") %}
  {% if items is iterable %}
    {% for item in items %}
      - {{ item }}
    {% endfor %}
  {% else %}
    No features available
  {% endif %}
type: string
output: |
    - wifi
    - bluetooth
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
