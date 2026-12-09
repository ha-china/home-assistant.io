---
title: "为数值添加：add"
function_name: "add"
description: "将指定的数值加到一个数值上，如果转换失败可返回可选的默认值。"
available_as:
  - filter
category: type
return_type: float
limited: true
since: "2023.1"
related_functions:
  - multiply
  - float
  - int
  - round
---

`add` 过滤器将一个值转换为浮点数（float），并将指定的数值加到它上面。如果该值无法转换为数字，它会返回你提供的默认值，而不是抛出错误。

这是对 {% term sensor %} 值进行算术运算的便捷简写方式。你无需先转换为浮点数再相加，而是可以在一步中完成。当你需要对读数应用固定偏移量时，它尤其有用，例如根据校准值调整温度传感器、为计算出的价格添加基础费用，或平移时间值。关于乘法，请参阅 [`multiply`](/home-assistant/template-functions/multiply/)。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ states("sensor.temperature") | add(2.5) }}'
type: float
output: "24.0"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
add(
    value: Any,
    amount: float,
    default: Any,
) -> float | Any
```

### 函数参数

可以为该过滤器提供以下参数。

{% function_parameters %}
value:
  description: >
    要转换为浮点数并加数的值。必须是数字或可以转换为浮点数的字符串。
  required: true
  type: any
amount:
  description: >
    要加到该值上的数值。可以为负数以进行减法。
  required: true
  type: float
default:
  description: >
    转换失败时返回的值，例如 `0`。如果省略 `default` 且转换失败，`add` 会抛出错误并导致模板失败。
  required: false
  type: any
{% endfunction_parameters %}

## 减去数值

要进行减法，请传入负数。

{% example %}
template: '{{ states("sensor.temperature") | add(-5) }}'
title: 从一个值中减去 5
type: float
output: "16.5"
{% endexample %}

## 使用默认值

如果传感器可能不可用，请提供默认值以防止错误。

{% example %}
template: '{{ states("sensor.temperature") | add(2.5, default=0) }}'
title: 使用默认值的安全加法
type: float
output: "24.0"
{% endexample %}

## 需要知道的事

- 没有减法过滤器。请传入负数来进行减法。
- 结果始终是浮点数，即使两个输入都是整数。
- 不提供默认值时，非数字输入会抛出错误。在处理状态值时，请始终传入默认值。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 应用校准偏移量

使用已知的偏移量修正温度传感器读数。

{% example %}
template: '{{ states("sensor.outdoor_temperature") | add(-1.2) | round(1) }}'
title: 应用 -1.2 度的校准偏移量
type: float
output: "17.1"
{% endexample %}

### 计算包含基础费用的总额

为计算出的用量费用添加固定的基础费用。

{% example %}
template: |
  {{
    (states("sensor.energy_today") | float(0) * 0.25)
    | add(5.0) | round(2)
  }}
title: 包含基础费用的能源成本
type: float
output: "8.47"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
