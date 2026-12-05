---
title: "正弦：sin"
function_name: "sin"
description: "返回以弧度表示的值的正弦。"
available_as:
  - function
  - filter
category: math
return_type: float
limited: true
since: "0.117"
related_functions:
  - cos
  - tan
  - asin
  - acos
  - atan
  - atan2
---

`sin` 模板函数返回以弧度表示的值的正弦。它封装了 Python 的 `math.sin`，因此输入应为以弧度（而非角度）度量的角度。

当您需要创建平滑的循环动画、为{% term automations %}计算位置偏移，或基于{% term sensor %}数据（如风向或太阳高度角）进行三角函数计算时，这会非常有用。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ sin(1.5708) }}'
type: float
output: "1.0"

---
filter: '{{ 1.5708 | sin }}'
type: float
output: "1.0"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
sin(
    value: Any,
    default: Any,
) -> float
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
value:
  description: >
    要计算正弦的角度，以弧度表示。必须为数值。
  required: true
  type: float
default:
  description: >
    计算失败时返回的值，例如 `0`。例如，当输入不是数值时计算会失败。如果省略 `default` 且计算失败，`sin` 将引发错误并导致模板失败。
  required: false
  type: any
{% endfunction_parameters %}

## 使用默认值

如果输入值可能不是数值，请提供默认值以避免错误。这样可以在传感器暂时不可用时防止您的{% term template %}出错。

{% example %}
template: |
  {{ sin(states("sensor.wind_direction"), default=0) }}
type: float
output: "0"
{% endexample %}

## 注意事项

- 输入必须是弧度，而不是角度。将角度乘以 `pi / 180` 即可转换为弧度。
- 由于浮点数精度问题，`sin(pi)` 返回的是一个极小的数值，而不是精确的零。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 已知角度的正弦

先将角度转换为弧度，再计算 90 度的正弦。

{% example %}
template: |
  {{ sin(90 * (pi / 180)) }}
type: float
output: "1.0"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
