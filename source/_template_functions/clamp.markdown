---
title: "将数值限制（钳制）在范围内：clamp"
function_name: "clamp"
description: "将数值限制在最小值和最大值之间。"
available_as:
  - function
  - filter
category: math
return_type: float
limited: true
since: "2025.4"
related_functions:
  - wrap
  - remap
  - min
  - max
---

`clamp` 模板函数将数值限制在给定范围内。如果数值低于最小值，则返回最小值；如果高于最大值，则返回最大值；否则原样返回该数值。该范围在两端均为闭区间。

当您需要确保 {% term sensor %} 数值在用于 {% term automation %} 之前保持在安全范围内时，这非常有用。例如，您可以将亮度百分比限制在灯具支持的范围内，将恒温器设定点限制在安全的温度范围内，或者确保音量级别永远不会超过某个最大值。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ clamp(150, 0, 100) }}'
type: float
output: "100.0"

---
filter: '{{ 150 | clamp(0, 100) }}'
type: float
output: "100.0"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
clamp(
    value: Any,
    min_value: Any,
    max_value: Any,
) -> float
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
value:
  description: >
    要限制的数值。必须为数字。
  required: true
  type: float
min_value:
  description: >
    允许的最小值（闭区间下界）。必须为数字。
  required: true
  type: float
max_value:
  description: >
    允许的最大值（闭区间上界）。必须为数字。
  required: true
  type: float
{% endfunction_parameters %}

## 良好实践

- 两个边界均为闭区间，因此等于最小值或最大值的数值将原样返回。
- 结果始终为浮点数（float），即使所有输入都是整数。
- 如果 `min_value` 大于 `max_value`，结果将始终为 `min_value`。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 限制恒温器设定点

确保计算出的设定点保持在安全范围内。

{% example %}
template: |
  {% set desired = states("sensor.target_temperature") | float %}
  {{ clamp(desired, 16, 28) }}
type: float
output: "22.0"
{% endexample %}

### 限制亮度

将亮度数值保持在灯具所期望的 0-255 范围内。

{% example %}
template: |
  {% set raw = states("sensor.ambient_light") | float * 2.5 %}
  {{ clamp(raw, 0, 255) }}
type: float
output: "255.0"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
