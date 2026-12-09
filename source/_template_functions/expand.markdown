---
title: "将组展开为实体：expand"
function_name: "expand"
description: "将组和地理位置区域展开为单个实体状态对象的列表。"
available_as:
  - function
  - filter
category: state
return_type: list
limited: false
since: "0.117"
related_functions:
  - states
  - is_state
  - area_entities
---

`expand` 模板函数接受 {% term groups %}、{% term zones %} 或实体 ID 列表，并将它们展开为单个 {% term entity %} 状态对象的扁平列表。如果传入一个组，它会给出属于该组的所有单个实体，并去除重复项。

当您想处理一组实体集合时，这非常有用。例如，您可能有一个温度 {% term sensors %} 组，并想计算平均值、查找最高读数，或统计有多少个高于阈值。结果包含完整的状态对象，因此您可以访问每个对象上的 `.state`、`.entity_id`、`.attributes` 和 `.last_changed`。

{% tip %}
[组辅助元素](/home-assistant/integrations/group/) 可以组合实体并公开聚合值（计数、总和、最小值、最大值、平均值），而无需任何模板。当您需要在模板中处理各个实体时，请使用 `expand()`。
{% endtip %}

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ expand("light.living_room_lights") | map(attribute="entity_id") | list }}'
type: list
output: |
  [
    "light.living_room_ceiling",
    "light.living_room_lamp",
    "light.living_room_strip",
  ]

---
filter: '{{ "light.living_room_lights" | expand | map(attribute="entity_id") | list }}'
type: list
output: |
  [
    "light.living_room_ceiling",
    "light.living_room_lamp",
    "light.living_room_strip",
  ]
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
expand(
    *args: str | State | list,
) -> list[State]
```

### 函数参数

以下参数可提供给此函数。

{% function_parameters %}
args:
  description: >
    一个或多个实体 ID、状态对象、组，或这些的列表。组会展开为其各个实体。重复项会被移除。
  required: true
  type: [string, list]
{% endfunction_parameters %}

## 须知

- 返回完整的状态对象，而不是实体 ID。添加 `| map(attribute="entity_id")` 以获取 ID。
- 不存在的实体会被静默地从结果中丢弃。
- 结果已去除重复项，但未排序。要按实体 ID 排序，请添加 `| sort(attribute="entity_id")`。
- 组本身不属于结果的一部分，只有其成员属于结果。这也适用于您使用 [组](/home-assistant/integrations/group/) 集成创建的组，例如灯组。
- 一个地理位置区域会展开为该区域中的人员。
- 嵌套组会递归展开，因此最终会得到每一个单独的实体。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 统计一个组中有多少盏灯处于开启状态

{% example %}
template: |
  {{
    expand("light.home_lights")
    | selectattr("state", "eq", "on")
    | list
    | count
  }}
type: integer
output: "5"
{% endexample %}

### 计算一个组的平均温度

将 `expand` 与 [`average`](/home-assistant/template-functions/average/) 结合使用，以获取一组传感器的平均温度。

{% example %}
template: |
  {{
    expand("sensor.temperature_sensors")
    | map(attribute="state")
    | map("float")
    | average
  }}
type: float
output: "21.3"
{% endexample %}

### 查找值最高的实体

状态是文本，因此将状态从高到低排序会把 `"9"` 排在 `"21"` 之上。要按值排序，此示例会将每个值（作为数字）与其实体 ID 配对。然后它会将这些配对从高到低排序，并选取第一个。没有数字的传感器（例如不可用的传感器）会被排除。如果没有传感器具有数字，则模板不返回任何内容。

{% example %}
template: |
  {% set sensors = expand("sensor.temperature_sensors")
    | selectattr("state", "is_number") | list %}
  {% if sensors %}
  {{
    zip(
      sensors | map(attribute="state") | map("float"),
      sensors | map(attribute="entity_id")
    )
    | sort(reverse=true)
    | first
    | last
  }}
  {% endif %}
type: string
output: "sensor.kitchen_temperature"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
