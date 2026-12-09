---
title: "获取楼层上的区域：floor_areas"
function_name: "floor_areas"
description: "返回属于给定楼层的区域 ID 列表。"
available_as:
  - function
  - filter
category: floor
return_type: list
limited: true
since: "2024.1"
related_functions:
  - floor_entities
  - floor_id
  - floor_name
  - floors
  - area_entities
  - area_name
---

`floor_areas` 模板函数返回属于给定 {% term floor %} 的 {% term area %} ID 列表。你可以通过楼层名称（如 _"Ground Floor"_）或其内部 ID 来指定楼层。它会返回在 Home Assistant 中被分配到该楼层的所有区域。

当你想一次性处理某个楼层上的所有区域时，这非常有用。例如，你可以在就寝时关闭一楼的所有灯，检查楼上是否有房间开着窗户，或者统计每个楼层有多少个房间。当你在 Home Assistant 中向楼层添加或移除区域时，该列表会自动更新，因此你的 {% term automations %} 和 {% term templates %} 始终与实际配置保持同步。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ floor_areas("Ground Floor") }}'
type: list
output: |
  [
    "living_room",
    "kitchen",
    "hallway",
  ]

---
filter: '{{ "Ground Floor" | floor_areas }}'
type: list
output: |
  [
    "living_room",
    "kitchen",
    "hallway",
  ]
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
floor_areas(
    floor_id_or_name: str,
) -> list[str]
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
floor_id_or_name:
  description: >
    楼层的名称或 ID。你可以在 {% my areas title="**Settings** > **Areas, labels & zones**" %} 中找到楼层 ID。
  required: true
  type: string
{% endfunction_parameters %}

## 背景知识

- 当楼层不存在或没有分配任何区域时，返回空列表。
- 返回的是区域 ID，而不是人类可读的名称。使用 [`area_name`](/home-assistant/template-functions/area_name/) 获取名称。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 统计某个楼层上有多少个区域

了解某个楼层上分配了多少个区域。

{% example %}
template: '{{ floor_areas("Ground Floor") | count }}'
type: integer
output: "3"
{% endexample %}

### 列出某个楼层上的区域名称

遍历某个楼层上的所有区域，并使用 [`area_name`](/home-assistant/template-functions/area_name/) 显示它们的名称。

{% example %}
template: |
  {% for area_id in floor_areas("Ground Floor") %}
    {{ area_name(area_id) }}
  {% endfor %}
type: string
output: |
  Living Room
  Kitchen
  Hallway
{% endexample %}

### 检查某个楼层上是否有区域存在移动

遍历某个楼层上的所有区域，检查是否有区域存在处于活动状态的移动 {% term sensor %}。这会使用 [`area_entities`](/home-assistant/template-functions/area_entities/) 获取每个区域的实体。

{% example %}
template: |
  {% for area_id in floor_areas("First Floor") %}
    {% if area_entities(area_id)
        | select("match", "binary_sensor.")
        | select("is_state", "on")
        | list
        | count > 0 %}
      Motion in {{ area_name(area_id) }}!
    {% endif %}
  {% endfor %}
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
