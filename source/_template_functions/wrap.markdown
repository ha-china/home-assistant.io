---
title: "循环折返数值：wrap"
function_name: "wrap"
description: "在给定范围内对数值进行循环折返。"
available_as:
  - function
  - filter
category: math
return_type: float
limited: true
since: "2025.4"
related_functions:
  - clamp
  - remap
---

`wrap` 模板函数会在给定范围内对数值进行循环折返。当数值超过最大值时，会绕回到最小值，反之亦然。最小值是包含的，最大值是不包含的，因此结果始终位于 [min, max) 范围内。

这对于处理角度、一天中的小时数等循环量，或任何应该循环而不是被钳制的数值非常有用。例如，您可以将计算出的航向折返到 0-360 度范围内，或将一天中的小时偏移量保持在 24 小时周期内。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ wrap(370, 0, 360) }}'
type: float
output: "10.0"

---
filter: '{{ 370 | wrap(0, 360) }}'
type: float
output: "10.0"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
wrap(
    value: Any,
    min_value: Any,
    max_value: Any,
) -> float
```

### 函数参数

以下参数可以提供给此函数。

{% function_parameters %}
value:
  description: >
    要折返的数值。必须为数字。
  required: true
  type: float
min_value:
  description: >
    范围的最小值（包含）。必须为数字。
  required: true
  type: float
max_value:
  description: >
    范围的最大值（不包含）。必须为数字且大于 min_value。
  required: true
  type: float
{% endfunction_parameters %}

## 需要了解的信息

- 即使所有输入都是整数，结果也始终是浮点数（float）。
- 范围是半开区间：包含 `min_value`，不包含 `max_value`。折返一个等于 `max_value` 的值会返回 `min_value`。
- 与 [`clamp`](/home-assistant/template-functions/clamp/) 不同，超出范围的值会循环折返，而不是被固定在最近的边界上。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 折返罗盘航向

将计算出的罗盘航向保持在标准的 0-360 度范围内。

{% example %}
template: |
  {% set heading = states("sensor.wind_direction") | float + 45 %}
  {{ wrap(heading, 0, 360) }}
type: float
output: "35.0"
{% endexample %}

### 折返负值

低于最小值的数值会从最大值一端绕回。

{% example %}
template: |
  {{ wrap(-10, 0, 360) }}
type: float
output: "350.0"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
