---
title: "数值相乘：multiply"
function_name: "multiply"
description: "将数值乘以指定的量，转换失败时可返回可选的默认值。"
available_as:
  - filter
category: type
return_type: float
limited: true
since: "2023.1"
related_functions:
  - add
  - float
  - int
  - round
---

`multiply` 过滤器会将值转换为浮点数（float），然后乘以指定的量。如果该值无法转换为数字，它会返回你提供的默认值，而不是抛出错误。

这是缩放 {% term sensor %} 数值的便捷简写方式。无需先转换为浮点数再相乘，你可以一步完成。常见用途包括单位换算（瓦特转千瓦、摄氏度转华氏度）、将费率应用于能耗读数，或将百分比缩放到不同的范围。关于加法，请参阅 [`add`](/home-assistant/template-functions/add/)。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ states("sensor.power_watts") | multiply(0.001) }}'
type: float
output: "1.5"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
multiply(
    value: Any,
    amount: float,
    default: Any,
) -> float | Any
```

### 函数参数

以下参数可以提供给此过滤器。

{% function_parameters %}
value:
  description: >
    要转换为浮点数并相乘的值。必须是数字或可转换为浮点数的字符串。
  required: true
  type: any
amount:
  description: >
    用于乘以该值的量。
  required: true
  type: float
default:
  description: >
    转换失败时返回的值，例如 `0`。如果省略 `default` 且转换失败，`multiply` 会抛出错误，模板将失败。
  required: false
  type: any
{% endfunction_parameters %}

## 使用默认值

如果传感器可能不可用，请提供默认值以防止错误。

{% example %}
template: '{{ states("sensor.power_watts") | multiply(0.001, default=0) }}'
title: 使用默认值的安全乘法
type: float
output: "1.5"
{% endexample %}

## 需要知道的事项

- 没有除法过滤器。传入一个小数，例如 `0.001`，即可除以 1000。
- 结果始终是浮点数，即使两个输入都是整数。
- 不提供默认值时，非数字输入会抛出错误。在处理状态值时，请始终传入默认值。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 将瓦特转换为千瓦

将功率读数从瓦特缩放为千瓦，以便更清晰地显示。

{% example %}
template: '{{ states("sensor.power_usage") | multiply(0.001) | round(2) }}'
type: float
output: "1.50"
{% endexample %}

### 计算能源费用

将今天的能耗乘以每千瓦时的价格。

{% example %}
template: '{{ states("sensor.energy_today") | multiply(0.25) | round(2) }}'
title: 每千瓦时 0.25 时的能源费用
type: float
output: "3.47"
{% endexample %}

### 将百分比缩放为亮度值

将 0-100 的百分比转换为灯具的 0-255 亮度范围。

{% example %}
action: |
  action:
    - action: light.turn_on
      target:
        entity_id: light.desk_lamp
      data:
        brightness: >
          {{ states("sensor.ambient_light_pct") | multiply(2.55) | int(128) }}
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
