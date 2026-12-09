---
title: "获取设备名称：device_name"
function_name: "device_name"
description: "根据设备 ID 或实体 ID 返回设备名称。"
available_as:
  - function
  - filter
category: device
return_type: "string or None"
limited: false
since: "2021.11"
related_functions:
  - device_id
  - device_entities
  - device_attr
  - is_device_attr
---

`device_name` 模板函数返回 {% term device %} 的可读名称。你可以向它传递设备 ID 或 {% term entity %} ID。如果设备存在用户设置的名称，则返回该名称；否则使用默认设备名称。如果找不到匹配的设备，则返回 `None`。

当你想要在 {% term notification %}、仪表盘卡片或日志消息中显示或包含设备名称时，这很有用。例如，你可以遍历 {% term area %} 中的所有设备并列出它们的名称，或者在警报中包含设备名称，以便确切知道是哪个设备报告了问题。由于它同时接受设备 ID 和实体 ID，你可以使用手头可用的任意一种。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ device_name("a1b2c3d4e5f6a1b2c3d4e5f6") }}'
type: string
output: "客厅恒温器"

---
filter: '{{ "a1b2c3d4e5f6a1b2c3d4e5f6" | device_name }}'
type: string
output: "客厅恒温器"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
device_name(
    device_id_or_entity_id: str,
) -> str | None
```

### 函数参数

可以向此函数提供以下参数。

{% function_parameters %}
device_id_or_entity_id:
  description: >
    要查找的设备 ID 或实体 ID。使用实体 ID 时，函数会找到该实体所属的设备，并返回该设备的名称。
  required: true
  type: string
{% endfunction_parameters %}

## 须知

- 当没有设备与查找值匹配时返回 `None`。
- 如果设置了自定义名称，则使用自定义名称；否则返回集成提供的默认名称。
- 重命名设备会立即更新输出，因此结果可能会随时间变化。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 从实体 ID 获取设备名称

传入实体 ID，以查明它所属设备的名称。

{% example %}
template: '{{ device_name("sensor.living_room_temperature") }}'
type: string
output: "客厅恒温器"
{% endexample %}

### 在通知中包含设备名称

发送一条包含报告电量低的设备名称的 {% term notification %}。

{% example %}
action: |
  action:
    - action: notify.mobile
      data:
        message: >
          {{ device_name("binary_sensor.front_door_battery") }}
          电量低！
{% endexample %}

### 列出区域中的所有设备名称

与 [`area_devices`](/home-assistant/template-functions/area_devices/) 结合使用，以显示区域中所有设备的名称。

{% example %}
template: |
  {% for dev_id in area_devices("Kitchen") %}
    {{ device_name(dev_id) }}
  {% endfor %}
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
