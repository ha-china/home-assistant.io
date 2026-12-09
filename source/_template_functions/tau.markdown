---
title: "Tau: tau"
function_name: "tau"
description: "数学常数 tau（2 * pi），约为 6.28318。"
available_as:
  - function
category: math
return_type: float
limited: true
since: "0.117"
related_functions:
  - pi
  - e
  - sin
  - cos
  - tan
---

`tau` 模板常量提供数学常数 tau，其值等于 2 * [`pi`](/home-assistant/template-functions/pi/)，约为 6.28318。Tau 表示一整圈对应的弧度，使一些圆周和角度计算更加直观。

在处理完整旋转或周期性数值时，这非常有用。例如，可以用 `tau` 代替 `2 * pi` 来表示一个完整的圆。这可以让涉及角度 {% term sensor %} 数据或周期性计算的 {% term templates %} 更简洁、更易读。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ tau }}'
type: float
output: "6.283185307179586"
{% endtemplate_function_usage %}

## 背景知识

- 这是一个数学常数，约等于 6.28318，与 `2 * pi` 相同。
- 使用时无需加括号。`tau` 是一个值，而不是可以调用的函数。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 完整旋转的一部分

计算完整旋转的四分之一（90 度对应的弧度）。

{% example %}
template: |
  {{ tau / 4 }}
type: float
output: "1.5707963267948966"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
