---
title: "对列表中的值求和：sum"
function_name: "sum"
description: "对列表中的所有值求和，支持可选的属性提取和起始值。"
available_as:
  - filter
category: collection
return_type: number
limited: true
since: "0.7"
related_functions:
  - average
  - min
  - max
  - map
---

`sum` 过滤器会对列表中的所有值求和并返回总和。你可以选择指定一个 `attribute` 来对每个条目的特定属性求和，还可以指定一个 `start` 值作为求和的起始值。

每当你需要对来自{% term sensors %}或{% term entities %}的数值进行总计时，这都非常有用。例如，你可能想计算多个电表的总能耗、对所有灯光的亮度值求和，或者统计多个传感器检测到的物品总数。它非常适合在过滤链的末尾使用，即在提取数值并将其转换为数字之后。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ [10, 20, 30] | sum }}'
type: integer
output: "60"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
sum(
    value: list,
    attribute: str | None = None,
    start: int | float = 0,
) -> int | float
```

### 函数参数

以下参数可以提供给此过滤器。

{% function_parameters %}
value:
  description: >
    要求和的值列表。条目应为数字。
  required: true
  type: list
attribute:
  description: >
    如果提供，将从每个条目中提取此属性并求和。适用于对对象列表中的某个属性求和，而无需单独调用 [`map`](/home-assistant/template-functions/map/)。
  required: false
  type: string
start:
  description: >
    求和的起始值。默认为 `0`。
  required: false
  default: "0"
  type: float
{% endfunction_parameters %}

## 背景知识

- 空列表会返回 `0`（如果你提供了 `start` 值，则返回该值），而不会引发错误。
- 列表中的每个条目都必须是数字。如果状态或属性可能是字符串，请先通过 `map("float")` 或 `map("int")` 进行转换。

## 使用 attribute 求和

与其使用 `map(attribute=...)` 再 followed by `sum`，你可以直接将属性名称传递给 `sum`。

{% example %}
template: |
  {% set items = [{"name": "a", "value": 10}, {"name": "b", "value": 20}] %}
  {{ items | sum(attribute="value") }}
type: integer
output: "30"
{% endexample %}

## 使用起始值求和

使用 `start` 参数为总和添加一个偏移量。

{% example %}
template: '{{ [10, 20, 30] | sum(start=100) }}'
type: integer
output: "160"
{% endexample %}

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 计算多个电表的总能耗

对多个能量传感器的状态值求和。

{% example %}
template: |
  {{
    expand("sensor.energy_meters")
    | map(attribute="state")
    | map("float")
    | sum
    | round(2)
  }}
type: float
output: "47.83"
{% endexample %}

### 计算所有已开启灯光的总亮度

对所有活动灯光的亮度属性求和。

{% example %}
template: |
  {{
    expand("light.home_lights")
    | selectattr("state", "eq", "on")
    | map(attribute="attributes.brightness")
    | sum
  }}
type: integer
output: "447"
{% endexample %}

### 计算每日总费用

将每个传感器的消耗量乘以费率并对结果求和。

{% example %}
template: |
  {% set rate = 0.25 %}
  {{
    expand("sensor.energy_meters")
    | map(attribute="state")
    | map("float")
    | sum
    | multiply(rate)
    | round(2)
  }}
title: Total energy cost
type: float
output: "11.96"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
