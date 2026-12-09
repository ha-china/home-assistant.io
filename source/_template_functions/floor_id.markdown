---
title: "获取楼层 ID：floor_id"
function_name: "floor_id"
description: "根据给定的楼层名称、区域名称、设备 ID 或实体 ID 返回对应的楼层 ID。"
available_as:
  - function
  - filter
category: floor
return_type: string
limited: false
since: "2024.1"
related_functions:
  - floor_name
  - floor_areas
  - floor_entities
  - floors
  - area_id
---

`floor_id` 模板函数根据给定的楼层名称或别名、{% term area %} 名称或别名、{% term device %} ID 或 {% term entity %} ID，返回唯一的楼层 ID。Home Assistant 中的每个 {% term floor %} 都有一个内部 ID，即使重命名楼层，该 ID 也保持不变，此函数可用于查询该 ID。

当您需要将楼层 ID 传递给其他楼层函数（如 [`floor_areas`](/home-assistant/template-functions/floor_areas/) 或 [`floor_entities`](/home-assistant/template-functions/floor_entities/)），或者想了解某个实体、设备或区域属于哪个楼层时，此函数非常有用。例如，您可以在 {% term automation %} 中使用它来确定运动 {% term sensor %} 所在的楼层，然后对该楼层上的所有设备执行操作。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ floor_id("Ground Floor") }}'
type: string
output: "ground_floor"

---
filter: '{{ "Ground Floor" | floor_id }}'
type: string
output: "ground_floor"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
floor_id(
    lookup_value: str,
) -> str | None
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
lookup_value:
  description: >
    要查找的楼层名称、区域名称、实体 ID 或设备 ID。如果给定的是楼层名称，则返回匹配的楼层 ID。如果给定的是区域名称、实体 ID 或设备 ID，则返回该区域、实体或设备所属楼层的楼层 ID。
  required: true
  type: string
{% endfunction_parameters %}

## 注意事项

- 当查找值不匹配任何楼层，或者区域、实体或设备未分配到任何楼层时，返回 `None`。
- 它不接受楼层 ID 或区域 ID。对于区域 ID，请改为传入区域名称，例如 `floor_id(area_name(area_id))`。
- 名称和别名中的大小写字母和空格无关紧要。例如，`"ground floor"` 匹配楼层 _Ground Floor_。
- 楼层名称会先于区域名称进行检查。如果楼层和区域同名，则返回该楼层的 ID。
- 实体通过其所属区域获得楼层。如果实体本身没有区域，则使用其设备所属的区域。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 查找实体所在的楼层

查找特定实体属于哪个楼层。

{% example %}
template: '{{ floor_id("sensor.living_room_temperature") }}'
type: string
output: "ground_floor"
{% endexample %}

### 查找区域所在的楼层

通过传入区域名称，查找特定区域被分配到哪个楼层。

{% example %}
template: '{{ floor_id("Kitchen") }}'
type: string
output: "ground_floor"
{% endexample %}

### 按楼层对区域分组

将 `floor_id` 与 [`areas`](/home-assistant/template-functions/areas/) 结合使用，以了解每个楼层包含哪些区域。

{% example %}
template: |
  {% for area_id in areas() %}
    {{ area_name(area_id) }} is on {{ floor_name(floor_id(area_name(area_id))) }}
  {% endfor %}
type: string
output: |
  Living Room is on Ground Floor
  Kitchen is on Ground Floor
  Bedroom is on First Floor
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
