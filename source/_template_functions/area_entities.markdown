---
title: "获取区域中的实体：area_entities"
function_name: "area_entities"
description: "返回与给定区域关联的实体 ID 列表。"
available_as:
  - function
  - filter
category: area
return_type: "list of strings"
limited: true
since: "2021.11"
related_functions:
  - areas
  - area_id
  - area_name
  - area_devices
---

`area_entities` 模板函数返回属于给定{% term area %}的实体 ID 列表。您可以通过区域名称（如 _"客厅"_）或其内部 ID 来指定区域。它会给出在 Home Assistant 中已分配给该区域的所有{% term entities %}。

当您想一次性处理某个房间中的所有实体，而不必手动逐一列出时，这非常有用。例如，您可以在就寝时关闭卧室里的所有灯，检查家中是否有窗户打开，或者统计某个{% term floor %}上当前有多少个运动传感器处于活动状态。当您在 Home Assistant 中向某个区域添加或移除{% term devices %}时，该列表会自动更新，因此您的{% term automations %}和{% term templates %}始终与实际配置保持同步。

{% tip %}
通过可视化编辑器，自动化动作可以以整个区域为目标，无需模板。当您需要在模板表达式中循环遍历或筛选实体时，可以使用 `area_entities()`。
{% endtip %}

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ area_entities("Living Room") }}'
type: list
output: |
  [
    "light.living_room_ceiling",
    "sensor.living_room_temperature",
    "binary_sensor.living_room_motion",
  ]

---
filter: '{{ "Living Room" | area_entities }}'
type: list
output: |
  [
    "light.living_room_ceiling",
    "sensor.living_room_temperature",
    "binary_sensor.living_room_motion",
  ]
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
area_entities(
    area_name_or_id: str,
) -> list[str]
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
area_name_or_id:
  description: >
    区域的名称或 ID。您可以在{% my areas title="**Settings** > **Areas, labels & zones**" %}中找到区域 ID。
  required: true
  type: string
{% endfunction_parameters %}

## 背景知识

- 当区域没有实体或名称不匹配时，返回空列表。它不会引发错误。
- 包括直接分配给该区域的实体，以及从该区域中的设备继承的实体。
- 区域名称和别名中的大小写字母和空格无关紧要。`"Living Room"` 和 `"living room"` 会找到同一个区域。区域 ID 必须完全匹配。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 统计区域中已开启的灯的数量

想知道一个房间里当前有多少盏灯是开着的？此示例将 [`area_entities`](/home-assistant/template-functions/area_entities/) 与过滤器结合使用，先筛选出灯，再统计其中已开启的数量。

{% example %}
template: |
  {{
    area_entities("Kitchen")
    | select("match", "light.")
    | select("is_state", "on")
    | list
    | count
  }}
type: integer
output: "3"
{% endexample %}

### 检查区域中是否有运动传感器处于活动状态

此示例检查走廊中是否有运动传感器当前正在检测到运动。可用作自动化中的{% term condition %}。

{% example %}
template: |
  {{
    area_entities("Hallway")
    | select("match", "binary_sensor.")
    | select("is_state", "on")
    | list
    | count > 0
  }}
type: boolean
output: "true"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
