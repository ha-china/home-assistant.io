---
title: "展平嵌套列表：flatten"
function_name: "flatten"
description: "将嵌套列表展平为单个扁平列表。"
available_as:
  - function
  - filter
category: collection
return_type: list
limited: true
since: "2023.1"
related_functions:
  - shuffle
  - combine
  - expand
---

`flatten` 模板函数接收一个包含其他列表的列表（嵌套列表），并将其展平为单个扁平列表。所有层级嵌套中的项目都会被提升到顶层，这对于处理深度嵌套的数据结构非常有用。

当你从多个来源收集数据、而每个来源都返回一个列表，最终得到一个列表的列表时，这个函数就很有用。例如，你可能会从多个各自返回一组数值列表的 {% term sensors %} 中收集属性，或者你可能合并多个组并希望得到包含所有 {% term entities %} 的单个扁平列表。可选的 `levels` 参数让你可以控制要展平的嵌套层级数，因此如有需要，你可以对深度嵌套的结构进行部分展平。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ flatten([[1, 2], [3, [4, 5]]]) }}'
type: list
output: "[1, 2, 3, 4, 5]"

---
filter: '{{ [[1, 2], [3, [4, 5]]] | flatten }}'
type: list
output: "[1, 2, 3, 4, 5]"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
flatten(
    value: list,
    levels: int | None = None,
) -> list
```

### 函数参数

以下参数可以提供给此函数。

{% function_parameters %}
value:
  description: >
    要展平的嵌套列表。它可以是除文本以外的任何集合，例如列表、元组或集合。文本、数字或其他单个值会引发错误。
  required: true
  type: list
levels:
  description: >
    要展平的嵌套层级数。如果未提供，则完全展平所有层级。设置为 `1` 时仅展平一层深度。设置为 `0` 时得到未展平的副本。
  required: false
  type: integer
{% endfunction_parameters %}

## 控制展平深度

默认情况下，`flatten` 会移除所有嵌套。使用 `levels` 参数可以控制展平的深度。

{% example %}
template: '{{ [[1, [2, 3]], [4, [5, 6]]] | flatten(levels=1) }}'
type: list
output: "[1, [2, 3], 4, [5, 6]]"
{% endexample %}

## 须知

- 如果不使用 `levels`，每一层嵌套都会被移除，这在深度结构化的数据上可能会产生令人意外的结果。
- 除文本以外的任何嵌套集合都会被解包，包括元组和集合。文本会保持为单个项目。
- 列表中的字典会被替换为其键。
- `none` 项目会保留在列表中。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 展平来自多个实体的传感器属性

当多个 {% term sensors %} 各自在某个属性中返回一个列表时，将它们合并并展平为一个列表。

{% example %}
template: |
  {{
    [
      state_attr("sensor.room_a", "device_list"),
      state_attr("sensor.room_b", "device_list")
    ] | flatten
  }}
type: list
output: '["device_1", "device_2", "device_3", "device_4"]'
{% endexample %}

### 展平并统计唯一项目

展平一个嵌套结构，然后统计唯一值。

{% example %}
template: |
  {{ [[1, 2, 3], [2, 3, 4], [4, 5]] | flatten | unique | list | count }}
type: integer
output: "5"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
