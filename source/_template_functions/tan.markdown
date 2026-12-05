---
title: "正切：tan"
function_name: "tan"
description: "返回以弧度给出的值的正切。"
available_as:
  - function
  - filter
category: math
return_type: float
limited: true
since: "0.117"
related_functions:
  - sin
  - cos
  - asin
  - acos
  - atan
  - atan2
---

`tan` 模板函数返回以弧度给出的值的正切。它封装了 Python 的 `math.tan`，因此输入应为以弧度（而非角度）度量的角度。

这在涉及坡度、梯度或从 {% term sensor %} 数据推导出的角度的计算中非常有用。例如，你可以用它根据太阳高度角计算投影阴影的长度。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ tan(0.7854) }}'
type: float
output: "1.0"

---
filter: '{{ 0.7854 | tan }}'
type: float
output: "1.0"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
tan(
    value: Any,
    default: Any,
) -> float
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
value:
  description: >
    要计算正切的角度，以弧度为单位。必须为数值。
  required: true
  type: float
default:
  description: >
    计算失败时返回的值，例如 `0`。例如，当输入不是数值时计算会失败。如果省略 `default` 且计算失败，`tan` 将引发错误并导致模板失败。
  required: false
  type: any
{% endfunction_parameters %}

## 使用默认值

如果输入值可能不是数值，请提供默认值以避免错误。这样可以在传感器暂时不可用时防止你的 {% term template %} 出错。

{% example %}
template: |
  {{ tan(states("sensor.slope_angle"), default=0) }}
type: float
output: "0"
{% endexample %}

## 注意事项

- 输入应为弧度而非角度。在传入之前，请将角度值乘以 `pi / 180`。
- 正切在 90 度、270 度（依此类推）处无定义。由于浮点数行为，接近这些角度的输入会返回非常大的数值。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 已知角度的正切

先将 45 度转换为弧度，再计算其正切。

{% example %}
template: |
  {{ tan(45 * (pi / 180)) }}
type: float
output: "1.0"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
