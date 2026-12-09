---
title: "平均值（算术平均）：average"
function_name: "average"
description: "计算一组数值的算术平均值。"
available_as:
  - function
  - filter
category: math
return_type: float
limited: true
since: "2023.4"
related_functions:
  - median
  - statistical_mode
  - min
  - max
  - expand
---

`average` 模板函数用于计算一组数值的算术平均值。给它一个数字列表，它就会返回这些数字的平均值。这与将所有数值相加再除以数值个数所得的结果相同，只是你无需自己进行这项计算。

当你拥有多个测量同一指标的 {% term sensors %}，并希望得到一个单一的合并值时，这个函数就很有用。例如，你的客厅、卧室和厨房里可能都有温度传感器，而你想知道整个住宅的平均温度。或者，你可能想对多个房间的湿度读数求平均值，以决定是否开启除湿机。你也可以用它来平滑波动的传感器读数，或计算一组 {% term devices %} 的平均能耗。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ average(21.5, 22.0, 19.8) }}'
type: float
output: "21.1"

---
filter: '{{ [21.5, 22.0, 19.8] | average }}'
type: float
output: "21.1"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
average(
    *args: list | float,
    default: Any,
) -> float
```

### 函数参数

以下参数可以提供给此函数。

{% function_parameters %}
values:
  description: >
    要求平均值的数值。可以是列表，也可以是多个单独的参数。所有数值都必须是数字。
  required: true
  type: list
default:
  description: >
    当计算失败时返回的值，例如 `0`。例如，当列表为空或包含非数字值时，计算就会失败。如果你省略 `default` 且计算失败，`average` 会抛出错误，模板也会失败。
  required: false
  type: any
{% endfunction_parameters %}

## 使用默认值

如果列表可能为空或包含无效值，请提供一个默认值以避免出错。这可以防止在传感器暂时不可用时你的 {% term template %} 中断。

{% example %}
template: |
  {{
    [states("sensor.maybe_broken") | float(none)]
    | reject("none")
    | list
    | average(default=0)
  }}
type: float
output: "0"
{% endexample %}

## 须知

- 空列表会引发错误，除非你提供一个默认值。
- 所有项目都必须是数字。在求平均值之前，请使用 [`float`](/home-assistant/template-functions/float/) 转换状态字符串。
- 此函数计算的是算术平均值。若要求中间值，请使用 [`median`](/home-assistant/template-functions/median/)；若要求出现次数最多的值，请使用 [`statistical_mode`](/home-assistant/template-functions/statistical_mode/)。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 传感器值的平均值

将每个传感器的值作为单独的参数传入，即可计算多个房间的平均温度。

{% example %}
template: |
  {{
    average(
      states("sensor.living_room_temperature") | float,
      states("sensor.bedroom_temperature") | float,
      states("sensor.kitchen_temperature") | float
    )
  }}
type: float
output: "21.4"
{% endexample %}

### 一组实体的平均值

如果你有一个温度传感器的 {% term group %}，可以展开该组并在一个表达式中对其所有值求平均值。

{% example %}
template: |
  {{
    expand("sensor.indoor_temperatures")
    | map(attribute="state")
    | map("float")
    | average
  }}
type: float
output: "21.4"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
