---
title: "获取楼层名称：floor_name"
function_name: "floor_name"
description: "根据楼层 ID、区域名称、设备 ID 或实体 ID 返回楼层的名称。"
available_as:
  - function
  - filter
category: floor
return_type: string
limited: false
since: "2024.1"
related_functions:
  - floor_id
  - floor_areas
  - floor_entities
  - floors
  - area_name
---

`floor_name` 模板函数返回{% term floor %}的名称，与 UI 中显示的一致。你可以传入楼层 ID、{% term area %}名称或别名、{% term entity %} ID 或{% term device %} ID，它会告诉你所属楼层的名称。

这在构建动态消息和{% term notifications %}时特别有用。与其显示像 `ground_floor` 这样技术性的楼层 ID，不如显示你（或消息接收者）能识别的实际名称 _"Ground Floor"_。例如，当漏水传感器触发时，你的通知可以通过查询触发{% term sensor %}的楼层名称，显示 _"Water detected on the Ground Floor"_。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ floor_name("ground_floor") }}'
type: string
output: "Ground Floor"

---
filter: '{{ "ground_floor" | floor_name }}'
type: string
output: "Ground Floor"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
floor_name(
    lookup_value: str,
) -> str | None
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
lookup_value:
  description: >
    要查询的楼层 ID、区域名称、实体 ID 或设备 ID。返回楼层的名称，如果未找到匹配的楼层则返回 `None`。
  required: true
  type: string
{% endfunction_parameters %}

## 注意事项

- 当查询值不匹配任何楼层，或区域、实体、设备未分配到楼层时，返回 `None`。
- 它不接受楼层名称或区域 ID。对于区域 ID，请改用区域名称，例如 `floor_name(area_name(area_id))`。
- 实体通过其所属区域获得楼层。如果实体本身没有区域，则使用其设备所属的区域。
- 重命名楼层后名称会随之改变，因此输出可能随时间变化。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 从实体获取楼层名称

通过传入实体的实体 ID，查询传感器所在的楼层。

{% example %}
template: '{{ floor_name("sensor.living_room_temperature") }}'
type: string
output: "Ground Floor"
{% endexample %}

### 在使用触发器楼层的通知中使用

一个常见模式：当传感器触发{% term automation %}时，在通知中包含楼层名称。这适用于任何提供 `trigger.entity_id` 的{% term trigger %}，例如状态触发器或漏水触发器。

{% example %}
action: |
  action:
    - action: notify.mobile
      data:
        title: >
          {{ floor_name(trigger.entity_id) }}
        message: >
          Alert on {{ floor_name(trigger.entity_id) }}
{% endexample %}

### 列出所有楼层名称

遍历所有楼层并显示其名称。

{% example %}
template: |
  {% for id in floors() %}
    {{ floor_name(id) }}
  {% endfor %}
type: string
output: |
  Ground Floor
  First Floor
  Basement
{% endexample %}

### 显示每个区域的楼层

构建一个摘要，显示每个区域属于哪个楼层，使用 `floor_name` 来解析每个区域对应的人类可读楼层。

{% example %}
template: |
  {% for id in areas() %}
    {{ area_name(id) }}: {{ floor_name(area_name(id)) }}
  {% endfor %}
type: string
output: |
  Living Room: Ground Floor
  Kitchen: Ground Floor
  Bedroom: First Floor
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
