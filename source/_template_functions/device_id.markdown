---
title: "获取设备 ID：device_id"
function_name: "device_id"
description: "返回给定实体 ID 或设备名称对应的设备 ID。"
available_as:
  - function
  - filter
category: device
return_type: "string or None"
limited: false
since: "2021.11"
related_functions:
  - device_entities
  - device_name
  - device_attr
  - is_device_attr
---

`device_id` 模板函数返回与某个{% term entity %}实体（entity）ID 或设备名称相关联的{% term device %}设备（device）ID。如果传入实体 ID，它会查找该实体所属的设备。如果传入设备名称，它会搜索名称完全匹配的设备。如果没有找到匹配的设备，则返回 `None`。

这是大多数与设备相关的模板工作的起点。由于许多设备函数都需要设备 ID，你通常会使用 `device_id` 从更易读的信息中获取该 ID。例如，你可能知道恒温器传感器的实体 ID，但需要设备 ID 才能通过 [`device_attr`](/home-assistant/template-functions/device_attr/) 查询制造商或固件版本。或者，你可能想使用 [`device_entities`](/home-assistant/template-functions/device_entities/) 查找与某个特定传感器位于同一设备上的所有实体。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ device_id("sensor.living_room_temperature") }}'
type: string
output: "a1b2c3d4e5f6a1b2c3d4e5f6"

---
filter: '{{ "sensor.living_room_temperature" | device_id }}'
type: string
output: "a1b2c3d4e5f6a1b2c3d4e5f6"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
device_id(
    entity_id_or_device_name: str,
) -> str | None
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
entity_id_or_device_name:
  description: >
    实体 ID 或设备名称。使用设备名称时，会先匹配你设置的自定义名称，然后回退到默认设备名称。
  required: true
  type: string
{% endfunction_parameters %}

## 了解更多

- 当没有匹配的设备，或实体不属于任何设备时，返回 `None`。
- 按名称查找需要完全匹配，包括大小写和空格。
- 设置自定义设备名称后，该名称将优先于默认设备名称。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 通过设备名称查找设备 ID

你也可以传入设备名称而不是实体 ID。当你知道设备的名称但不知道其 ID 时，这会非常方便。

{% example %}
template: '{{ device_id("Living Room Thermostat") }}'
type: string
output: "a1b2c3d4e5f6a1b2c3d4e5f6"
{% endexample %}

### 与 device_entities 链式使用以查找同设备的实体

查找与某个已知实体位于同一设备上的所有实体。当你知道设备上的一个实体并想发现其余实体时，这非常有用。

{% example %}
template: |
  {{
    device_id("sensor.living_room_temperature")
    | device_entities
  }}
type: list
output: |
  [
    "sensor.living_room_temperature",
    "sensor.living_room_humidity",
    "binary_sensor.living_room_battery",
  ]
{% endexample %}

### 通过实体 ID 获取设备的制造商

将 `device_id` 与 [`device_attr`](/home-assistant/template-functions/device_attr/) 结合使用，从实体 ID 开始查询设备属性。

{% example %}
template: |
  {{
    device_attr(
      device_id("sensor.living_room_temperature"),
      "manufacturer"
    )
  }}
type: string
output: "Aqara"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
