---
title: "平方根：sqrt"
function_name: "sqrt"
description: "返回一个值的平方根。"
available_as:
  - function
  - filter
category: math
return_type: float
limited: true
since: "0.117"
related_functions:
  - log
  - e
  - pi
---

`sqrt` 模板函数返回一个值的平方根。它封装了 Python 的 `math.sqrt`，因此输入必须是非负数。

这对于距离计算、均方根计算，或者任何需要对 {% term sensor %} 值求平方根的 {% term template %} 都很有用。例如，你可以计算两点之间的欧几里得距离，或者转换功率读数。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ sqrt(16) }}'
type: float
output: "4.0"

---
filter: '{{ 16 | sqrt }}'
type: float
output: "4.0"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
sqrt(
    value: Any,
    default: Any,
) -> float
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
value:
  description: >
    要计算平方根的值。必须是非负数。
  required: true
  type: float
default:
  description: >
    计算失败时返回的值，例如 `0`。例如，当输入为负数或非数值时，计算会失败。如果省略 `default` 且计算失败，`sqrt` 将抛出错误，模板也会失败。
  required: false
  type: any
{% endfunction_parameters %}

## 使用默认值

如果输入值可能是负数或非数值，请提供默认值以避免错误。这样可以在传感器暂时不可用时，防止你的 {% term template %} 出错。

{% example %}
template: |
  {{ sqrt(states("sensor.area") | float(-1), default=0) }}
type: float
output: "0"
{% endexample %}

## 注意事项

- 负数输入会抛出错误，除非你提供了默认值。
- 结果始终是浮点数，即使输入是完全平方数。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 距离计算

使用勾股定理计算两点之间的直线距离。

{% example %}
template: |
  {% set dx = 3 %}
  {% set dy = 4 %}
  {{ sqrt(dx**2 + dy**2) }}
type: float
output: "5.0"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
