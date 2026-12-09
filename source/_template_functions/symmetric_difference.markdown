---
title: "求对称差集：symmetric_difference"
function_name: "symmetric_difference"
description: "返回仅在其中一个列表中出现的项目。"
available_as:
  - function
  - filter
category: collection
return_type: list
limited: true
since: "2023.1"
related_functions:
  - intersect
  - difference
  - union
  - set
---

`symmetric_difference` 模板函数返回一个列表，其中包含仅存在于两个列表之一、但不同时存在于两者中的项目。这就是集合的对称差集（symmetric difference）运算：它给出每个列表所独有的项目，并排除两个列表共有的项目。

当您想找出两个集合之间发生了什么变化时，这非常有用。例如，您可以将今天的活跃 {% term devices %} 列表与昨天的进行比较，以查看哪些设备被添加或移除。或者，您可以比较两个组的成员，以找出哪些 {% term entities %} 是每个组所独有的。它实际上相当于在两个方向上组合两次 [`difference`](/home-assistant/template-functions/difference/) 调用的结果。由于它作为集合运算运行，因此结果中的重复项会被移除。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ symmetric_difference([1, 2, 3, 4], [3, 4, 5, 6]) }}'
type: list
output: "[1, 2, 5, 6]"

---
filter: '{{ [1, 2, 3, 4] | symmetric_difference([3, 4, 5, 6]) }}'
type: list
output: "[1, 2, 5, 6]"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
symmetric_difference(
    value: list,
    other: list,
) -> list
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
value:
  description: >
    第一个列表。必须是列表或集合。
  required: true
  type: list
other:
  description: >
    第二个列表。必须是列表或集合。
  required: true
  type: list
{% endfunction_parameters %}

## 谨记

- 任一输入列表内部的重复项都会被合并：结果将两个输入都视为集合。
- 结果中项目的顺序无法保证，因此不要依赖特定的排序。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 查找每个组所独有的设备

确定哪些 {% term entities %} 在其中一个组中而不在另一个组中，反之亦然。

{% example %}
template: |
  {% set morning = ["light.kitchen", "light.hallway", "light.bedroom"] %}
  {% set evening = ["light.hallway", "light.bedroom",
                    "light.porch", "light.living_room"] %}
  {{ symmetric_difference(morning, evening) }}
type: list
output: '["light.kitchen", "light.porch", "light.living_room"]'
{% endexample %}

### 检测列表中的变化

比较先前和当前的列表，以找出被添加或移除的项目。

{% example %}
template: |
  {% set previous = ["sensor.temp_a", "sensor.temp_b", "sensor.temp_c"] %}
  {% set current = ["sensor.temp_b", "sensor.temp_c", "sensor.temp_d"] %}
  {{ symmetric_difference(previous, current) }}
type: list
output: '["sensor.temp_a", "sensor.temp_d"]'
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
