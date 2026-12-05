---
title: "集合并集：union"
function_name: "union"
description: "返回两个列表中所有不重复的条目（集合并集）。"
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
  - symmetric_difference
  - set
---

`union` 模板函数将两个列表合并，并返回两者中所有不重复的条目。这是集合并集操作：出现在任一列表中的每个条目都会在结果中出现一次，重复项会被移除。

当您想合并两个集合而不产生重复条目时，这非常有用。例如，您可能想将来自两个不同分组的 {% term entities %} 合并为一个列表，合并来自多个 {% term sensors %} 的检测到的对象，或者构建跨多个房间的所有 {% term devices %} 的完整列表。由于它作为集合操作运行，每个条目在结果中只出现一次，无论它在输入列表中出现了多少次。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ union([1, 2, 3], [3, 4, 5]) }}'
type: list
output: "[1, 2, 3, 4, 5]"

---
filter: '{{ [1, 2, 3] | union([3, 4, 5]) }}'
type: list
output: "[1, 2, 3, 4, 5]"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
union(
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

## 良好实践

- 任一输入列表内部的重复项都会在结果中被移除。
- 条目的顺序无法保证，因此不要依赖特定的排序。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 合并来自多个分组的实体

构建跨两个分组的所有不重复 {% term entities %} 的完整列表。

{% example %}
template: |
  {% set group_a = expand("light.downstairs_lights")
     | map(attribute="entity_id") | list %}
  {% set group_b = expand("light.upstairs_lights")
     | map(attribute="entity_id") | list %}
  {{ union(group_a, group_b) }}
type: list
output: '["light.kitchen", "light.hallway", "light.bedroom", "light.bathroom"]'
{% endexample %}

### 合并来自多个摄像头的检测对象

合并检测列表，以全面了解所有摄像头检测到的内容。

{% example %}
template: |
  {% set cam1 = state_attr("sensor.camera_1", "detected_objects") %}
  {% set cam2 = state_attr("sensor.camera_2", "detected_objects") %}
  {{ union(cam1, cam2) }}
type: list
output: '["person", "car", "dog", "cat"]'
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
