---
title: "统计中位数：median"
function_name: "median"
description: "计算一组数值的统计中位数（中间值）。"
available_as:
  - function
  - filter
category: math
return_type: float
limited: true
since: "2023.4"
related_functions:
  - average
  - statistical_mode
  - min
  - max
  - expand
---

`median` 模板函数用于计算一组数值的统计中位数。给它一个数字列表，它会返回排序后的中间值。如果列表中的元素数量为偶数，则返回两个中间值的平均值。

当你希望从多个 {% term sensors %} 中获得一个代表性数值，且该数值受异常值的影响比 [`average`](/home-assistant/template-functions/average/) 更小时，这个函数非常有用。例如，如果你有五个温度传感器，其中一个读数错误地偏高，中位数会忽略该异常值，从而更准确地反映实际温度。它适用于任何不希望单个极端值影响结果的情况。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ median(21.5, 22.0, 19.8) }}'
type: float
output: "21.5"

---
filter: '{{ [21.5, 22.0, 19.8] | median }}'
type: float
output: "21.5"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
median(
    *args: list | float,
    default: Any,
) -> float
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
values:
  description: >
    要查找中位数的数值。可以是列表或多个单独的参数。所有值必须为数字。
  required: true
  type: list
default:
  description: >
    计算失败时返回的值，例如 `0`。例如，当列表为空或包含非数字值时，计算会失败。如果省略 `default` 且计算失败，`median` 会引发错误，模板也会失败。
  required: false
  type: any
{% endfunction_parameters %}

## 使用默认值

如果列表可能为空或包含无效值，请提供默认值以避免错误。这可以防止在传感器暂时不可用时，你的 {% term template %} 出错。

{% example %}
template: |
  {{
    [states("sensor.maybe_broken") | float(none)]
    | reject("none")
    | list
    | median(default=0)
  }}
type: float
output: "0"
{% endexample %}

## 需要知道的事项

- 空列表会引发错误，除非你提供了默认值。
- 当数值数量为偶数时，结果是两个中间值的平均值。
- 与 [`average`](/home-assistant/template-functions/average/) 相比，它对异常值不那么敏感，因此更适合有噪声的传感器数据。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 传感器数值的中位数

计算多个房间的温度中位数。

{% example %}
template: |
  {{
    median(
      states("sensor.living_room_temperature") | float,
      states("sensor.bedroom_temperature") | float,
      states("sensor.kitchen_temperature") | float
    )
  }}
type: float
output: "21.5"
{% endexample %}

### 一组实体（entity）的中位数

如果你有一个温度传感器的 {% term group %}，可以展开该分组，并在一个表达式中求出所有值的中位数。

{% example %}
template: |
  {{
    expand("sensor.indoor_temperatures")
    | map(attribute="state")
    | map("float")
    | median
  }}
type: float
output: "21.5"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
