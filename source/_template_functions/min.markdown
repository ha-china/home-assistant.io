---
title: "最小值：min"
function_name: "min"
description: "返回一组值中的最小值。"
available_as:
  - function
  - filter
category: math
return_type: any
limited: true
since: "0.117"
related_functions:
  - max
  - average
  - median
  - clamp
  - expand
---

`min` 模板函数返回一个集合中的最小值。`min` 过滤器来自 Jinja。Home Assistant 添加了一个包装此过滤器的 `min` 函数。使用该函数时，您可以将值作为列表或作为多个独立参数传入。

当您需要在多个 {% term sensors %} 中找出最低读数时，这非常有用。例如，您可能想找出家中最冷的房间、所有 {% term devices %} 中最低的电池电量，或一组读数中的最小能耗。您还可以将它与 [`expand`](/home-assistant/template-functions/expand/) 结合使用来处理实体（entity）组。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ min(21.5, 22.0, 19.8) }}'
type: float
output: "19.8"

---
filter: '{{ [21.5, 22.0, 19.8] | min }}'
type: float
output: "19.8"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
min(
    *args: list | float,
    case_sensitive: bool = False,
    attribute: str | int | None = None,
) -> Any
```

### 函数参数

以下参数可以提供给此函数或过滤器。

{% function_parameters %}
values:
  description: >
    要查找最小值的数值。可以是列表或多个独立参数。
  required: true
  type: list
case_sensitive:
  description: >
    比较文本时是否区分大小写。默认情况下，大写和小写字母视为相同。
  required: false
  type: boolean
  default: "false"
attribute:
  description: >
    当值为对象或字典时要比较的属性。支持点号表示法（例如 `attributes.brightness`）。
  required: false
  type: string
{% endfunction_parameters %}

## 了解更多

- 只有一个参数时，该参数必须是列表或其他可迭代对象。有两个或更多参数时，`min` 直接比较这些参数。
- 结果与各项的类型相同。例如，数字列表返回一个数字。
- 空列表返回未定义的值。输出为空，并且 Home Assistant 会记录一条警告。不带参数调用 `min()` 会引发错误。
- 字符串按文本比较，而不是按数字比较。例如，`min("9", "21")` 返回 `"21"`。请先使用 [`float`](/home-assistant/template-functions/float/) 转换状态字符串。
- 文本比较默认忽略大小写。设置 `case_sensitive=true` 可将大写和小写字母视为不同。
- 在输入中混合字符串和数字会引发错误。请先使用 [`float`](/home-assistant/template-functions/float/) 转换状态字符串。
- 您可以在 [`map`](/home-assistant/template-functions/map/) 之后直接将 `min` 用作过滤器。无需先添加 [`| list`](/home-assistant/template-functions/list/)。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 最小传感器值

找出多个房间中的最低温度。

{% example %}
template: |
  {{
    min(
      states("sensor.living_room_temperature") | float,
      states("sensor.bedroom_temperature") | float,
      states("sensor.kitchen_temperature") | float
    )
  }}
type: float
output: "19.8"
{% endexample %}

### 列表中的最小值

直接将列表传给函数。

{% example %}
template: |
  {{ min([21.5, 22.0, 19.8]) }}
type: float
output: "19.8"
{% endexample %}

### 实体组中的最小值

如果您有一个传感器 {% term group %}，可以展开该组并找出最小值。

{% example %}
template: |
  {{
    expand("sensor.indoor_temperatures")
    | map(attribute="state")
    | map("float")
    | min
  }}
type: float
output: "19.8"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
