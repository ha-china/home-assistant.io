---
title: "移除重复值：unique"
function_name: "unique"
description: "从列表中移除重复值，仅保留唯一项。"
available_as:
  - filter
category: collection
return_type: list
limited: true
since: "0.7"
related_functions:
  - set
  - sort
  - select
  - groupby
---

`unique` 过滤器从列表中移除重复值，仅保留每个值的第一次出现。与转换为 [`set`](/home-assistant/template-functions/set/) 不同，`unique` 过滤器会保留条目的原始顺序。你还可以基于每个条目的特定属性进行去重。

当你有一个可能包含重复项的列表，并希望在保持顺序不变的情况下移除重复项时，这非常有用。例如，你可能从多个 {% term entities %} 收集状态，想知道存在哪些不同的状态；或者你可能合并多个 {% term devices %} 列表，需要消除重复项。`attribute` 参数在处理对象列表时尤其有用，可以让你按特定属性去重。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ [1, 2, 2, 3, 1, 4] | unique | list }}'
type: list
output: "[1, 2, 3, 4]"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
unique(
    value: list,
    case_sensitive: bool = False,
    attribute: str | None = None,
) -> list
```

### 函数参数

以下参数可以提供给此过滤器。

{% function_parameters %}
value:
  description: >
    要移除重复项的列表。
  required: true
  type: list
case_sensitive:
  description: >
    如果为 `true`，"On" 和 "on" 将被视为不同的值。默认为 `false`。
  required: false
  default: "false"
  type: boolean
attribute:
  description: >
    基于每个条目的此属性进行去重。仅保留每个唯一属性值的第一个条目。
  required: false
  type: string
{% endfunction_parameters %}

## 按属性去重

基于特定属性对对象列表进行去重，仅保留每个唯一属性值的第一个对象。

{% example %}
template: |
  {{
    expand("sensor.home_sensors")
    | unique(attribute="state")
    | map(attribute="entity_id")
    | list
  }}
title: 每个唯一状态值对应一个传感器
type: list
output: '["sensor.kitchen_temp", "sensor.bedroom_temp"]'
{% endexample %}

## 需要知道的事项

- 与 Python 的标准行为不同，此过滤器默认不区分大小写。如果你希望 `"On"` 和 `"on"` 被视为不同的值，请传入 `case_sensitive=true`。
- 返回一个生成器，因此如果你需要多次遍历结果或直接显示它，请将结果通过 [`list`](/home-assistant/template-functions/list/) 进行管道处理。
- 每个值的第一次出现优先，保留列表的原始顺序。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 查找实体间的不同状态

从一组实体中获取唯一的状态值。

{% example %}
template: |
  {{
    expand("light.home_lights")
    | map(attribute="state")
    | unique
    | list
  }}
type: list
output: '["on", "off"]'
{% endexample %}

### 对合并后的列表去重

合并来自多个来源的实体时，移除出现多次的实体。

{% example %}
template: |
  {% set list1 = ["light.kitchen", "light.bedroom", "light.hall"] %}
  {% set list2 = ["light.bedroom", "light.porch", "light.kitchen"] %}
  {{ (list1 + list2) | unique | list }}
type: list
output: '["light.kitchen", "light.bedroom", "light.hall", "light.porch"]'
{% endexample %}

### 区分大小写的去重

默认情况下，`unique` 不区分大小写。使用 `case_sensitive=true` 将不同的大小写视为不同的值。

{% example %}
template: |
  {{ ["On", "on", "OFF", "off"] | unique(case_sensitive=true) | list }}
type: list
output: '["On", "on", "OFF", "off"]'
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
