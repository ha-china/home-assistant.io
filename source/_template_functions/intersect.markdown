---
title: "集合交集：intersect"
function_name: "intersect"
description: "返回两个列表中共同的项（集合交集）。"
available_as:
  - function
  - filter
category: collection
return_type: list
limited: true
since: "2023.1"
related_functions:
  - difference
  - union
  - symmetric_difference
  - set
---

`intersect` 模板函数返回一个列表，其中包含你提供的两个列表里都出现的项。这是集合交集运算：只有同时存在于两个列表中的项才会包含在结果中。

当你想要找出两个集合的共同之处时，这很有用。例如，你可能有一个处于开启状态的 {% term entities %} 列表，以及一个特定房间内实体的列表，你想知道该房间内哪些实体当前处于开启状态。或者你可能想找出哪些 {% term devices %} 出现在两个不同的分组中，或确定哪些家庭成员同时位于"home"地理位置区域和"allowed"列表中。由于它按集合运算执行，结果中会移除重复项。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ intersect([1, 2, 3, 4], [3, 4, 5, 6]) }}'
type: list
output: "[3, 4]"

---
filter: '{{ [1, 2, 3, 4] | intersect([3, 4, 5, 6]) }}'
type: list
output: "[3, 4]"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
intersect(
    value: list,
    other: list,
) -> list
```

### 函数参数

以下参数可传递给此函数。

{% function_parameters %}
value:
  description: >
    要比较的第一个列表。必须是列表或集合。
  required: true
  type: list
other:
  description: >
    要与之比较的第二个列表。必须是列表或集合。
  required: true
  type: list
{% endfunction_parameters %}

## 须知

- 结果中会移除重复项，因为此操作按集合运算执行。
- 顺序不会保留。如果需要一致的顺序，请添加 [`| sort`](/home-assistant/template-functions/sort/)。
- 当两个列表没有共同项时，返回空列表。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 查找同时属于两个分组的实体

确定哪些 {% term entities %} 出现在两个不同的分组中。

{% example %}
template: |
  {% set group_a = expand("light.downstairs_lights")
     | map(attribute="entity_id") | list %}
  {% set group_b = expand("light.automated_lights")
     | map(attribute="entity_id") | list %}
  {{ intersect(group_a, group_b) }}
type: list
output: '["light.kitchen", "light.hallway"]'
{% endexample %}

### 查找两个传感器列表之间的共同项

当两个传感器各自报告检测到的项目列表时，找出两者都检测到的项目。

{% example %}
template: |
  {% set cam1 = state_attr("sensor.camera_1", "detected_objects") %}
  {% set cam2 = state_attr("sensor.camera_2", "detected_objects") %}
  {{ intersect(cam1, cam2) }}
type: list
output: '["person", "car"]'
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
