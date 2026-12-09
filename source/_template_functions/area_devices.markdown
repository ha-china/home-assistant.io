---
title: "获取区域中的设备：area_devices"
function_name: "area_devices"
description: "返回与给定区域关联的设备 ID 列表。"
available_as:
  - function
  - filter
category: area
return_type: list
limited: true
since: "2021.11"
related_functions:
  - area_entities
  - areas
  - area_id
  - area_name
---

`area_devices` 模板函数返回属于给定{% term area %}的设备 ID 列表。您可以通过区域名称或其内部 ID 来指定区域。虽然 [`area_entities`](/home-assistant/template-functions/area_entities/) 为您提供单个{% term entity %}的 ID，但 `area_devices` 为您提供{% term devices %}本身。

当您需要在设备层面而非实体层面进行操作时，这非常有用。例如，您可能想统计一个房间里有多少物理设备、检查某个特定设备是否已分配给某个区域，或者遍历所有设备以查找它们的属性。每个设备可以拥有多个实体，因此同一区域的设备列表通常比实体列表更短。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ area_devices("Living Room") }}'
type: list
output: |
  [
    "a1b2c3d4e5f6a1b2c3d4e5f6",
    "f6e5d4c3b2a1f6e5d4c3b2a1",
  ]

---
filter: '{{ "Living Room" | area_devices }}'
type: list
output: |
  [
    "a1b2c3d4e5f6a1b2c3d4e5f6",
    "f6e5d4c3b2a1f6e5d4c3b2a1",
  ]
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
area_devices(
    area_name_or_id: str,
) -> list[str]
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
area_name_or_id:
  description: >
    区域的名称或 ID。您可以在 {% my areas title="**Settings** > **Areas, labels & zones**" %} 中查找区域 ID。
  required: true
  type: string
{% endfunction_parameters %}

## 背景知识

- 当区域没有设备或名称不匹配时，返回一个空列表。它不会抛出错误。
- 一个设备只能属于一个区域。直接分配给某个区域但未通过设备分配的实体不包含在此列表中。
- 该列表包含的是设备 ID，而不是实体 ID。使用 [`device_entities`](/home-assistant/template-functions/device_entities/) 可以获取每个设备的实体。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 统计一个房间中有多少设备

了解某个区域中分配了多少物理设备。

{% example %}
template: '{{ area_devices("Kitchen") | count }}'
type: integer
output: "5"
{% endexample %}

### 获取区域中每个设备的名称

遍历区域中的所有设备，并使用 [`device_name`](/home-assistant/template-functions/device_name/) 显示它们的名称。

{% example %}
template: |
  {% for device_id in area_devices("Living Room") %}
    {{ device_name(device_id) }}
  {% endfor %}
{% endexample %}

### 检查区域中是否有设备有固件更新

将 `area_devices` 与实体查询结合使用，查看房间中是否有设备有待处理的更新。

{% example %}
template: |
  {{
    area_devices("Office")
    | map("device_entities")
    | sum(start=[])
    | select("match", "update.")
    | select("is_state", "on")
    | list
    | count > 0
  }}
type: boolean
output: "true"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
