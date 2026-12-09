---
title: "对字典排序：dictsort"
function_name: "dictsort"
description: "按字典的键或值对字典排序，返回键/值对列表。"
available_as:
  - filter
category: collection
return_type: list
limited: true
since: "0.7"
related_functions:
  - sort
  - items
  - groupby
---

`dictsort` 过滤器对字典进行排序，并按排序后的顺序返回 `(key, value)` 元组的列表。默认情况下，它按键以升序排序，但你也可以改为按值排序、控制大小写敏感性，以及反转排序方向。

当你希望以可预测的顺序显示或处理字典数据时，这很有用。例如，你可能有一个由 {% term entity %} 属性组成的字典，想按名称的字母顺序显示它们；或者你可能想对一个房间名称到温度的映射进行排序，让最暖的房间排在最前面。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ {"b": 2, "a": 1, "c": 3} | dictsort }}'
type: list
output: "[('a', 1), ('b', 2), ('c', 3)]"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
dictsort(
    value: dict,
    case_sensitive: bool = False,
    by: str = "key",
    reverse: bool = False,
) -> list[tuple]
```

### 函数参数

以下参数可以提供给此过滤器。

{% function_parameters %}
value:
  description: >
    要排序的字典。
  required: true
  type: map
case_sensitive:
  description: >
    排序是否应区分大小写。默认为 `false`，即大写和小写字母被视为相同。
  required: false
  default: "false"
  type: boolean
by:
  description: >
    是按 `key` 还是按 `value` 排序。默认为 `key`。
  required: false
  default: '"key"'
  type: string
reverse:
  description: >
    如果为 `true`，则按降序排序。默认为 `false`。
  required: false
  default: "false"
  type: boolean
{% endfunction_parameters %}

## 按值排序

按字典条目的值而不是键进行排序。

{% example %}
template: |
  {{
    {"kitchen": 22.5, "bedroom": 19.8, "living_room": 21.3}
    | dictsort(by="value")
  }}
type: list
output: "[('bedroom', 19.8), ('living_room', 21.3), ('kitchen', 22.5)]"
{% endexample %}

## 反转排序顺序

按降序排序，以便先看到最高的值。

{% example %}
template: |
  {{
    {"kitchen": 22.5, "bedroom": 19.8, "living_room": 21.3}
    | dictsort(by="value", reverse=true)
  }}
type: list
output: "[('kitchen', 22.5), ('living_room', 21.3), ('bedroom', 19.8)]"
{% endexample %}

## 须知

- 返回的是 `(key, value)` 元组的列表，而不是字典。使用 `result[0][0]` 访问第一个键。
- 默认不区分大小写，这与 [`sort`](/home-assistant/template-functions/sort/) 不同。传入 `case_sensitive=true` 以匹配精确大小写。
- 对混合类型的值（字符串和数字混在一起）排序会引发错误。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 显示排序后的实体属性

按字母顺序排序并显示传感器的所有属性。

{% example %}
template: |
  {% for key, value in state_attr("sensor.weather", "forecast")[0] | dictsort %}
    {{ key }}: {{ value }}
  {% endfor %}
type: string
output: |
  condition: sunny
  temperature: 24
  wind_speed: 12
{% endexample %}

### 查找最暖的房间

按值降序对温度映射排序，并选取第一条条目。

{% example %}
template: |
  {% set temps = {"Kitchen": 22.5, "Bedroom": 19.8, "Living room": 21.3} %}
  {% set sorted = temps | dictsort(by="value", reverse=true) %}
  The warmest room is {{ sorted[0][0] }} at {{ sorted[0][1] }}°C
type: string
output: "The warmest room is Kitchen at 22.5°C"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
