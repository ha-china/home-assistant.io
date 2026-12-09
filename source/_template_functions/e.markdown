---
title: "欧拉数：e"
function_name: "e"
description: "数学常数 e（欧拉数），约等于 2.71828。"
available_as:
  - function
category: math
return_type: float
limited: true
since: "0.117"
related_functions:
  - pi
  - tau
  - log
---

`e` 模板常量提供数学常数 e（欧拉数），约等于 2.71828。它是自然对数的底数，在数学和科学中随处可见。

它可用作 {% term templates %} 中自然对数和指数运算的底数。例如，你可以将它与 [`log`](/home-assistant/template-functions/log/) 函数一起用于自然对数计算，或用于应用于 {% term sensor %} 数据的指数增长和衰减公式中。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ e }}'
type: float
output: "2.718281828459045"
{% endtemplate_function_usage %}

## 须知

- 这是一个约等于 2.71828 的数学常数。
- 使用时无需加括号。`e` 是一个值，而不是需要调用的函数。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 验证自然对数

验证 `e` 的自然对数为 1。

{% example %}
template: |
  {{ log(e) }}
type: float
output: "1.0"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
