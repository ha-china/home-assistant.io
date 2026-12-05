---
title: "获取楼层上的实体：floor_entities"
function_name: "floor_entities"
description: "返回指定楼层上所有实体的实体 ID 列表。"
available_as:
  - function
  - filter
category: floor
return_type: list
limited: true
since: "2024.1"
related_functions:
  - floor_areas
  - floor_id
  - floor_name
  - floors
  - area_entities
---

`floor_entities` 模板函数返回指定 {% term floor %} 上所有 {% term entity %} 的 ID 列表。你可以通过楼层的名称（例如 _"Ground Floor"_）或其内部 ID 来指定楼层。它会收集分配给该楼层的每个 {% term area %} 中的实体，并为你提供一个单一的扁平列表。

当你希望一次处理整个楼层中的所有实体，而不必逐个区域循环时，这会很有用。例如，你可以在就寝时关闭楼上楼层的所有灯光，统计一楼有多少个 {% term sensors %} 处于活动状态，或者检查某个楼层上是否有任何窗户打开。当你在 Home Assistant 中向楼层添加或移除 {% term devices %} 和区域时，该列表会自动更新，因此你的 {% term automations %} 和 {% term templates %} 始终保持同步。

{% tip %}
自动化动作可以通过可视化编辑器以整个楼层为目标，无需模板。当你需要在模板表达式中循环遍历或筛选实体时，请使用 `floor_entities()`。
{% endtip %}

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ floor_entities("Ground Floor") }}'
type: list
output: |
  [
    "light.living_room_ceiling",
    "sensor.living_room_temperature",
    "light.kitchen_counter",
    "sensor.kitchen_humidity",
    "light.hallway",
  ]
---
filter: '{{ "Ground Floor" | floor_entities }}'
type: list
output: |
  [
    "light.living_room_ceiling",
    "sensor.living_room_temperature",
    "light.kitchen_counter",
    "sensor.kitchen_humidity",
    "light.hallway",
  ]
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
floor_entities(
    floor_id_or_name: str,
) -> list[str]
```

### 函数参数

以下参数可提供给此函数。

{% function_parameters %}
floor_id_or_name:
  description: >
    楼层的名称或 ID。你可以在 {% my areas title="**Settings** > **Areas, labels & zones**" %} 中找到楼层 ID。
  required: true
  type: string
{% endfunction_parameters %}

## 须知

- 没有区域的实体（或其区域未分配到楼层）不会包含在内。
- 结果会汇总该楼层上每个区域中的实体，包括从这些区域中的设备继承的实体。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 统计楼层中处于开启状态的灯光数量

想要知道整个楼层当前有多少盏灯处于开启状态？此示例会将楼层中的实体筛选为灯光，并统计处于开启状态的数量。

{% example %}
template: |
  {{
    floor_entities("Ground Floor")
    | select("match", "light.")
    | select("is_state", "on")
    | list
    | count
  }}
type: integer
output: "3"
{% endexample %}

### 检查楼层上是否有窗户打开

此示例检查一楼是否有任何窗户传感器当前处于打开状态。它可用作自动化中的 {% term condition %}，例如，当楼上窗户打开时阻止开启供暖。

{% example %}
template: |
  {{
    floor_entities("First Floor")
    | select("match", "binary_sensor.")
    | select("is_state", "on")
    | list
    | count > 0
  }}
type: boolean
output: "true"
{% endexample %}

### 关闭楼层上的所有灯光

在 {% term automation %} 动作中使用 `floor_entities` 来关闭指定楼层上的所有灯光。这对于会关闭整个楼层的"晚安"例程非常方便。

{% example %}
action: |
  action:
    - action: light.turn_off
      target:
        entity_id: >
          {{
            floor_entities("First Floor")
            | select("match", "light.")
            | list
          }}
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
