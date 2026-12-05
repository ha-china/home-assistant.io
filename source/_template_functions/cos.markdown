---
title: "余弦：cos"
function_name: "cos"
description: "返回以弧度表示的值的余弦。"
available_as:
  - function
  - filter
category: math
return_type: float
limited: true
since: "0.117"
related_functions:
  - sin
  - tan
  - asin
  - acos
  - atan
  - atan2
---

`cos` 模板函数返回以弧度表示的值的余弦。它封装了 Python 的 `math.cos`，因此输入应为以弧度而非角度测量的角度。

这对于基于 {% term sensor %} 数据进行的三角计算很有用，例如根据角度计算水平距离、将太阳高度角投影为可用值，或在 {% term automations %} 中创建平滑的周期模式。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ cos(0) }}'
type: float
output: "1.0"

---
filter: '{{ 0 | cos }}'
type: float
output: "1.0"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
cos(
    value: Any,
    default: Any,
) -> float
```

### 函数参数

可以将以下参数提供给此函数。

{% function_parameters %}
value:
  description: >
    要计算余弦的弧度角。必须为数值。
  required: true
  type: float
default:
  description: >
    计算失败时要返回的值，例如 `0`。例如，如果输入不是数值，计算就会失败。如果省略 `default` 且计算失败，`cos` 会引发错误，模板也会失败。
  required: false
  type: any
{% endfunction_parameters %}

## 使用默认值

如果输入值可能不是数值，请提供默认值以避免错误。这样当传感器暂时不可用时，可以防止 {% term template %} 中断。

{% example %}
template: |
  {{ cos(states("sensor.angle"), default=1) }}
type: float
output: "1"
{% endexample %}

## 注意事项

- 输入必须以弧度为单位，而不是角度。乘以 `pi / 180` 可将角度转换为弧度。
- 由于浮点精度，`cos(pi / 2)` 会返回一个非常小的数，而不是精确的零。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 已知角度的余弦

先转换为弧度，再计算 60 度的余弦。

{% example %}
template: |
  {{ cos(60 * (pi / 180)) }}
type: float
output: "0.5"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
