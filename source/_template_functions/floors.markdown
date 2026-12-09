---
title: "获取所有楼层：floors"
function_name: "floors"
description: "返回 Home Assistant 实例中所有楼层 ID 的列表。"
available_as:
  - function
category: floor
return_type: list
limited: true
since: "2024.1"
related_functions:
  - floor_id
  - floor_name
  - floor_areas
  - floor_entities
  - areas
---

`floors` 模板函数返回 Home Assistant 实例中所有 {% term floor %} ID 的列表。你在 Home Assistant 中创建的每个楼层都有一个唯一的 ID，此函数会为你提供所有这些 ID。

当你想要遍历家中的每个楼层并对其进行某些操作时，这会非常有用。例如，你可以检查哪些楼层的灯是开着的，统计每个楼层有多少个 {% term areas %}，或者构建整个家中活动情况的摘要。由于楼层可以随时添加或删除，使用 `floors()` 可以确保你的 {% term templates %} 始终反映当前的设置。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ floors() }}'
type: list
output: |
  [
    "ground_floor",
    "first_floor",
    "basement",
  ]
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
floors() -> list[str]
```

## 需要了解的信息

- 返回的是楼层 ID，而不是名称。可以配合 [`floor_name`](/home-assistant/template-functions/floor_name/) 来显示名称。
- 返回的顺序没有保证，因此如果需要稳定的排序，请在显示前先进行排序。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 统计你有多少个楼层

一种查看 Home Assistant 实例中设置了多少个楼层的便捷方法。

{% example %}
template: '{{ floors() | count }}'
type: integer
output: "3"
{% endexample %}

### 列出所有楼层名称

遍历所有楼层，并使用 [`floor_name`](/home-assistant/template-functions/floor_name/) 显示它们的名称。

{% example %}
template: |
  {% for floor_id in floors() %}
    {{ floor_name(floor_id) }}
  {% endfor %}
type: string
output: |
  Ground Floor
  First Floor
  Basement
{% endexample %}

### 统计每个楼层开着的灯的数量

构建一个摘要，显示每个楼层有多少盏灯是开着的。此示例遍历所有楼层，使用 [`floor_entities`](/home-assistant/template-functions/floor_entities/) 获取每个楼层上的 {% term entities %}，并统计处于开启状态的灯的数量。

{% example %}
template: |
  {% for id in floors() %}
    {% set lights = floor_entities(id)
      | select("match", "light.")
      | select("is_state", "on")
      | list %}
    {% if lights | count > 0 %}
      {{ floor_name(id) }}: {{ lights | count }} lights on
    {% endif %}
  {% endfor %}
type: string
output: |
  Ground Floor: 5 lights on
  First Floor: 2 lights on
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
