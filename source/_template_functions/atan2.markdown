---
title: "四象限反正切：atan2"
function_name: "atan2"
description: "返回 y/x 的四象限反正切值，单位为弧度。"
available_as:
  - function
  - filter
category: math
return_type: float
limited: true
since: "0.117"
related_functions:
  - atan
  - sin
  - cos
  - tan
---

`atan2` 模板函数返回 y/x 的四象限反正切值，单位为弧度。与只接受单个比值的 [`atan`](/home-assistant/template-functions/atan/) 不同，`atan2` 接受两个独立的值（y 和 x），并能正确确定所有四个象限中的角度。结果的范围为 [-pi, pi]。

当您需要根据两个坐标分量计算真实的方位角或方向角时，这非常有用。例如，您可以计算到地图上某一点的角度，或者根据独立的南北向和东西向风速 {% term sensors %} 确定风向。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ atan2(1, 1) }}'
type: float
output: "0.7853981633974483"

---
filter: '{{ (1, 1) | atan2 }}'
type: float
output: "0.7853981633974483"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
atan2(
    y: Any,
    x: Any,
    default: Any,
) -> float
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
y:
  description: >
    y 坐标（垂直分量）。必须为数值。
  required: true
  type: float
x:
  description: >
    x 坐标（水平分量）。必须为数值。
  required: true
  type: float
default:
  description: >
    计算失败时返回的值，例如 `0`。例如，如果任一输入不是数值，计算就会失败。如果省略 `default` 且计算失败，`atan2` 将引发错误，模板也会失败。
  required: false
  type: any
{% endfunction_parameters %}

## 使用默认值

如果任一输入可能不是数值，请提供默认值以避免错误。这样可以在传感器暂时不可用时防止您的 {% term template %} 出错。

{% example %}
template: |
  {{
    atan2(
      states("sensor.wind_ns") | float(0),
      states("sensor.wind_ew") | float(0),
      default=0
    )
  }}
type: float
output: "0"
{% endexample %}

## 注意事项

- 参数顺序是 `y, x`，而不是 `x, y`。将它们互换会使角度反转。
- 结果以弧度表示，并覆盖所有四个象限，这与 [`atan`](/home-assistant/template-functions/atan/) 不同。
- 当 `x` 和 `y` 都为零时，结果为 `0.0`。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 以列表形式传递值

您还可以将 y 和 x 值作为列表或元组传递，这在处理坐标对时非常方便。

{% example %}
template: |
  {{ atan2([1, 0]) }}
type: float
output: "1.5707963267948966"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
