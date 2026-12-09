---
title: "集合差集：difference"
function_name: "difference"
description: "返回在第一个列表中但不在第二个列表中的项（集合差集）。"
available_as:
  - function
  - filter
category: collection
return_type: list
limited: true
since: "2023.1"
related_functions:
  - intersect
  - union
  - symmetric_difference
  - set
---

`difference` 模板函数返回一个列表，其中包含在第一个列表中但不在第二个列表中的项。这就是集合差集运算：它会从第一个列表中移除所有也出现在第二个列表中的项。

当你想从集合中排除某些项时，这非常有用。例如，你可能有一个房间里的所有{% term entities %}，想移除其中已经关闭的那些；或者你有一个所有家庭成员的列表，想排除当前在家的成员。你也可以用它来找出哪些{% term devices %}已从分组中移除，或者从检测列表中过滤掉已知项。由于它作为集合运算执行，结果中的重复项会被移除。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ difference([1, 2, 3, 4, 5], [3, 4]) }}'
type: list
output: "[1, 2, 5]"

---
filter: '{{ [1, 2, 3, 4, 5] | difference([3, 4]) }}'
type: list
output: "[1, 2, 5]"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
difference(
    value: list,
    other: list,
) -> list
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
value:
  description: >
    第一个列表（基准集合）。必须是列表或集合。
  required: true
  type: list
other:
  description: >
    第二个列表（要移除的项）。必须是列表或集合。
  required: true
  type: list
{% endfunction_parameters %}

## 背景知识

- 由于这是一种集合运算，结果中的重复项会被移除。
- 不保证保留原有顺序。如果需要一致的顺序，请添加 [`| sort`](/home-assistant/template-functions/sort/)。
- 这是单向的。仅存在于第二个列表中的项不会出现在结果中。如需获取任一侧独有的项，请使用 [`symmetric_difference`](/home-assistant/template-functions/symmetric_difference/)。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 查找不在特定分组中的实体

确定哪些灯在一个分组中但不在另一个分组中。

{% example %}
template: |
  {% set home_lights = expand("light.home_lights")
     | map(attribute="entity_id") | list %}
  {% set automated = expand("light.automated_lights")
     | map(attribute="entity_id") | list %}
  {{ difference(home_lights, automated) }}
type: list
output: '["light.porch", "light.garage"]'
{% endexample %}

### 排除不可用的实体

从列表中过滤掉当前不可用的实体。

{% example %}
template: |
  {% set all_sensors = ["sensor.temp_a", "sensor.temp_b", "sensor.temp_c"] %}
  {% set unavailable = all_sensors | select("is_state", "unavailable") | list %}
  {{ difference(all_sensors, unavailable) }}
type: list
output: '["sensor.temp_a", "sensor.temp_c"]'
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
