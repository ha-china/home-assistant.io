---
title: "Pi: pi"
function_name: "pi"
description: "数学常数 pi，约等于 3.14159。"
available_as:
  - function
category: math
return_type: float
limited: true
since: "0.117"
related_functions:
  - tau
  - e
  - sin
  - cos
  - tan
---

`pi` 模板常量提供数学常数 pi，约等于 3.14159。它是圆的周长与直径之比，是三角函数和几何计算的基础。

它常用于在三角函数计算中进行角度与弧度之间的转换。例如，在将基于角度的 {% term sensor %} 值传递给 [`sin`](/home-assistant/template-functions/sin/)、[`cos`](/home-assistant/template-functions/cos/) 或 [`tan`](/home-assistant/template-functions/tan/) 之前，你可能需要将其乘以 `pi / 180`。在 {% term templates %} 中进行与圆相关的几何计算时，它也非常有用。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ pi }}'
type: float
output: "3.141592653589793"
{% endtemplate_function_usage %}

## 良好实践

- 这是一个约等于 3.14159 的数学常数。
- 直接使用，无需加括号。`pi` 是一个值，而不是一个可供调用的函数。
- 像 [`sin`](/home-assistant/template-functions/sin/)、[`cos`](/home-assistant/template-functions/cos/) 和 [`tan`](/home-assistant/template-functions/tan/) 这样的三角函数需要弧度值，因此请先将角度值乘以 `pi / 180`。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 将角度转换为弧度

将以角度为单位的传感器值转换为弧度，以便与三角函数一起使用。

{% example %}
template: |
  {% set degrees = states("sensor.wind_direction") | float %}
  {{ degrees * (pi / 180) }}
type: float
output: "3.141592653589793"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
