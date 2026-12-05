---
title: "统计众数：statistical_mode"
function_name: "statistical_mode"
description: "返回一组值中出现频率最高的值。"
available_as:
  - function
  - filter
category: math
return_type: float
limited: true
since: "2023.4"
related_functions:
  - average
  - median
  - min
  - max
  - expand
---

`statistical_mode` 模板函数返回集合中出现频率最高的值。给它一组值，它会返回出现次数最多的那个。如果多个值的频率相同，则返回最先遇到的那个。

当你想从一组 {% term sensors %} 中找出最常见的读数而不是数值平均值时，这个函数非常有用。例如，如果多个运动传感器各自将房间报告为"有人"或"无人"，众数会告诉你大多数传感器一致认同的结果。它也适用于数值，例如找出一组灯中最常见的亮度设置。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ statistical_mode(21, 22, 21, 23, 21) }}'
type: float
output: "21"

---
filter: '{{ [21, 22, 21, 23, 21] | statistical_mode }}'
type: float
output: "21"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
statistical_mode(
    *args: list | float,
    default: Any,
) -> float
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
values:
  description: >
    要查找众数的值。可以是列表或多个单独的参数。
  required: true
  type: list
default:
  description: >
    计算失败时返回的值，例如 `0`。例如，列表为空时计算会失败。如果省略 `default` 且计算失败，`statistical_mode` 会引发错误并导致模板失败。
  required: false
  type: any
{% endfunction_parameters %}

## 使用默认值

如果列表可能为空或包含无效值，请提供默认值以避免错误。这可以防止在传感器暂时不可用时你的 {% term template %} 出错。

{% example %}
template: |
  {{
    [states("sensor.maybe_broken") | float(none)]
    | reject("none")
    | list
    | statistical_mode(default=0)
  }}
type: float
output: "0"
{% endexample %}

## 需要知道的事

- 当多个值的频率并列最高时，最先遇到的那个胜出。
- 适用于任何可哈希类型，不仅限于数字。像 `"on"` 和 `"off"` 这样的字符串也是有效输入。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 最常见的温度读数

找出多个传感器中最常报告的温度。

{% example %}
template: |
  {{
    statistical_mode(
      states("sensor.living_room_temperature") | float,
      states("sensor.bedroom_temperature") | float,
      states("sensor.kitchen_temperature") | float,
      states("sensor.hallway_temperature") | float
    )
  }}
type: float
output: "21.0"
{% endexample %}

### 一组实体（entity）的众数

如果你有一个传感器 {% term group %}，可以展开该分组并在一个表达式中找出最常见的值。

{% example %}
template: |
  {{
    expand("sensor.indoor_temperatures")
    | map(attribute="state")
    | map("float")
    | statistical_mode
  }}
type: float
output: "21.0"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
