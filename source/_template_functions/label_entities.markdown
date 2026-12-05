---
title: "获取带有标签的实体：label_entities"
function_name: "label_entities"
description: "返回被分配了特定标签的实体 ID 列表。"
available_as:
  - function
  - filter
category: label
return_type: list
limited: true
since: "2024.4"
related_functions:
  - label_areas
  - label_devices
  - labels
  - label_id
  - label_name
---

`label_entities` 模板函数返回被分配了特定{% term label %}（标签）的{% term entity %}（实体）ID 列表。你可以通过标签名称或其内部 ID 来指定标签。这会为你提供所有带有该标签的实体。

当你想要对共享同一标签的一组实体执行操作，而不论它们属于哪个{% term area %}（区域）或{% term device %}（设备）时，这会非常有用。例如，如果你将某些传感器标记为 _"Critical"_，你可以使用 `label_entities` 一次性监控它们全部；或者如果你将与能源相关的实体标记为 _"Energy Monitoring"_，你可以构建一个自动包含每个已标记实体的仪表盘。当你为实体添加或移除标签时，该列表会自动更新，因此你的{% term automations %}（自动化）和{% term templates %}（模板）始终保持最新。

{% tip %}
自动化动作可以通过可视化编辑器按标签定位实体，无需模板。当你需要在模板表达式中循环遍历或筛选实体时，可以使用 `label_entities()`。
{% endtip %}

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ label_entities("Critical") }}'
type: list
output: |
  [
    "sensor.living_room_temperature",
    "binary_sensor.front_door",
    "binary_sensor.smoke_detector",
  ]

---
filter: '{{ "Critical" | label_entities }}'
type: list
output: |
  [
    "sensor.living_room_temperature",
    "binary_sensor.front_door",
    "binary_sensor.smoke_detector",
  ]
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
label_entities(
    label_id_or_name: str,
) -> list[str]
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
label_id_or_name:
  description: >
    要查找的标签名称或 ID。返回被分配了该标签的实体 ID。你可以在 {% my labels title="**Settings** > **Areas, labels & zones**" %} 中找到标签。
  required: true
  type: string
{% endfunction_parameters %}

## 了解更多

- 仅返回直接被分配了该标签的实体。应用于设备或区域的标签不会传递到其下属实体。
- 当标签不匹配任何实体时，返回空列表。
- 标签名称中的大小写字母和空格无关紧要。标签 ID 必须完全匹配。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 统计带有特定标签的实体数量

了解有多少实体被标记为给定标签。

{% example %}
template: '{{ label_entities("Critical") | count }}'
type: integer
output: "3"
{% endexample %}

### 检查是否有任何关键实体不可用

监控所有带有特定标签的实体，并报告其中是否有实体不可用。

{% example %}
template: |
  {{
    label_entities("Critical")
    | select("is_state", "unavailable")
    | list
    | count > 0
  }}
type: boolean
output: "false"
{% endexample %}

### 列出所有已标记实体的状态

显示每个带有给定标签的实体的当前状态。

{% example %}
template: |
  {% for entity_id in label_entities("Energy Monitoring") %}
    {{ state_attr(entity_id, "friendly_name") }}: {{ states(entity_id) }}
  {% endfor %}
type: string
output: |
  Living Room Power: 120
  Kitchen Power: 85
  Dryer Power: 2400
{% endexample %}

### 汇总已标记实体的能源使用量

计算所有带有特定标签的实体的总数值。这对于能源监控仪表盘非常有用。

{% example %}
template: |
  {{
    label_entities("Energy Monitoring")
    | map("states")
    | map("float", default=0)
    | sum
  }}
type: float
output: "2605.0"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
