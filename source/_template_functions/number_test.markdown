---
title: "Test if number: number"
function_name: "number"
description: "测试一个值是否为数字（整数或浮点数）。"
available_as:
  - test
category: type
return_type: boolean
limited: true
since: "0.7"
related_functions:
  - is_number
  - integer_test
  - float_test
  - typeof
---

`number` 测试用于检查一个值是否为数字，即整数或浮点数。对于这两种类型它返回 `true`，对于其他任何值（包括数字字符串）都返回 `false`。

此测试检查的是值的 Python 类型，而不是字符串能否被解析为数字。如果你需要检查像 `21.5` 这样的字符串能否转换为数字，请改用 [`is_number`](/home-assistant/template-functions/is_number/)。当你已经拥有一个来自计算或属性的值，并希望在继续之前确认它是数字时，`number` 测试就很有用。

{% include template_functions/usage.md %}

{% template_function_usage %}
test: |
  {% if 42 is number %}
    It is a number
  {% endif %}
type: string
output: "It is a number"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
number(
    value: Any,
) -> bool
```

### 函数参数

此测试可以接受以下参数。

{% function_parameters %}
value:
  description: >
    要测试的值。如果该值是整数或浮点数，则返回 `true`。
  required: true
  type: any
{% endfunction_parameters %}

## 背景知识

- 此测试检查的是 Python 类型。像 `"21.5"` 这样的数字字符串无法通过。
- 要测试一个值能否被解析为数字，请改用 [`is_number`](/home-assistant/template-functions/is_number/)。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 检查各种类型

整数和浮点数都能通过 `number` 测试，但字符串不能。

{% example %}
template: |
  {{ 42 is number }}
  {{ 21.5 is number }}
  {{ "42" is number }}
type: boolean
output: |
  true
  true
  false
{% endexample %}

### 校验属性值

在进行数学运算之前，检查{% term entity %}实体（entity）的属性是否为数字类型。

{% example %}
template: |
  {% set brightness = state_attr("light.living_room", "brightness") %}
  {% if brightness is number %}
    Brightness: {{ (brightness / 255 * 100) | round(0) }}%
  {% else %}
    Brightness unknown
  {% endif %}
type: string
output: "Brightness: 75%"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
