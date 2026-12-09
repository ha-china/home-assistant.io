---
title: "绝对值：abs"
function_name: "abs"
description: "返回一个数字的绝对值。"
available_as:
  - filter
category: math
return_type: number
limited: true
since: "0.7"
related_functions:
  - round
  - float
  - int
  - clamp
---

`abs` 过滤器返回一个数字的绝对值，即该数字到零的距离，与正负号无关。负数会变为正数，而正数和零保持不变。
当你只关心差异的大小而不关心方向时，这非常有用。例如，在计算温度与目标值相差多少时，绝对值能告诉你偏差的大小，而无论实际温度是高于还是低于目标值。它也适用于计算两个 {% term sensor %} 读数之间的差值，因为读数的顺序可能不确定。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ -5 | abs }}'
type: integer
output: "5"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
value | abs() -> number
```

### 函数参数

以下参数可以提供给此过滤器。

{% function_parameters %}
value:
  description: >
    要获取绝对值的数字。负值会变为正值，正值保持不变。
  required: true
  type: float
{% endfunction_parameters %}

## 浮点数的绝对值

该过滤器既适用于整数，也适用于浮点数。

{% example %}
template: '{{ -21.5 | abs }}'
type: float
output: "21.5"
{% endexample %}

## 需要知道的事项

- 当值不是数字时会引发错误，因此如果你处理的是状态字符串，请先使用 [`float`](/home-assistant/template-functions/float/) 或 [`int`](/home-assistant/template-functions/int/) 进行转换。
- 适用于整数和浮点数，并保留原始数字类型。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 计算温度偏差

计算当前温度与目标值相差多少，无论方向如何。

{% example %}
template: |
  {% set current = states("sensor.temperature") | float(0) %}
  {% set target = 22.0 %}
  {{ (current - target) | abs | round(1) }} degrees from target
type: string
output: "1.5 degrees from target"
{% endexample %}

### 计算两个传感器之间的差值

计算两个 {% term sensor %} 读数之间的绝对差值。

{% example %}
template: |
  {% set indoor = states("sensor.indoor_temp") | float(0) %}
  {% set outdoor = states("sensor.outdoor_temp") | float(0) %}
  Difference: {{ (indoor - outdoor) | abs | round(1) }} degrees
type: string
output: "Difference: 8.3 degrees"
{% endexample %}

### 在自动化条件中使用

仅当功耗变化超过阈值时才触发，无论方向如何。

{% example %}
automation: |
  condition:
    - condition: template
      value_template: >
        {{
          (states("sensor.power_now") | float(0)
          - states("sensor.power_previous") | float(0))
          | abs > 500
        }}
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
