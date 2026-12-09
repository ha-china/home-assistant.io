---
title: "获取带有标签的设备：label_devices"
function_name: "label_devices"
description: "返回已分配特定标签的设备 ID 列表。"
available_as:
  - function
  - filter
category: label
return_type: list
limited: true
since: "2024.4"
related_functions:
  - label_areas
  - label_entities
  - labels
  - label_id
  - label_name
---

`label_devices` 模板函数返回已分配特定{% term label %}的{% term device %} ID 列表。你可以通过标签名称或其内部 ID 来指定标签。这样你就能获取所有带有该标签的设备。

当你使用标签来组织设备，并希望对特定分组进行操作或检查时，这非常有用。例如，如果你将电池供电的设备标记为 _"Battery"_，你可以使用 `label_devices` 找到它们全部并检查其电池电量；或者如果你将某些设备标记为 _"Guest Room"_，你可以快速找到并控制供客人使用的所有设备。当你为设备添加或移除标签时，该列表会自动更新，因此你的{% term automations %}和{% term templates %}始终反映当前状态。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ label_devices("Battery") }}'
type: list
output: |
  [
    "a1b2c3d4e5f6a1b2c3d4e5f6",
    "f6e5d4c3b2a1f6e5d4c3b2a1",
  ]

---
filter: '{{ "Battery" | label_devices }}'
type: list
output: |
  [
    "a1b2c3d4e5f6a1b2c3d4e5f6",
    "f6e5d4c3b2a1f6e5d4c3b2a1",
  ]
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
label_devices(
    label_id_or_name: str,
) -> list[str]
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
label_id_or_name:
  description: >
    要查找的标签名称或 ID。返回已分配该标签的设备 ID。你可以在 {% my labels title="**Settings** > **Areas, labels & zones**" %} 中找到标签。
  required: true
  type: string
{% endfunction_parameters %}

## 了解更多

- 仅返回直接分配了该标签的设备。应用于实体或区域的标签不会向上汇总到其设备。
- 当标签不匹配任何设备时，返回空列表。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 统计带有特定标签的设备数量

了解有多少设备带有给定标签。

{% example %}
template: '{{ label_devices("Battery") | count }}'
type: integer
output: "2"
{% endexample %}

### 获取标签对应的设备名称

通过将 `label_devices` 与 [`device_name`](/home-assistant/template-functions/device_name/) 结合使用，列出所有带有特定标签的设备的友好名称。

{% example %}
template: |
  {% for device_id in label_devices("Battery") %}
    {{ device_name(device_id) }}
  {% endfor %}
type: string
output: |
  Living Room Motion Sensor
  Front Door Sensor
{% endexample %}

### 检查带标签设备的电池电量

查找所有带有 _"Battery"_ 标签的设备并检查其电池传感器实体。这会收集所有带标签设备的电池电量实体。

{% example %}
template: |
  {% for device_id in label_devices("Battery") %}
    {% set batteries = device_entities(device_id)
      | select("match", "sensor.")
      | select("search", "battery")
      | list %}
    {% for entity_id in batteries %}
      {{ device_name(device_id) }}: {{ states(entity_id) }}%
    {% endfor %}
  {% endfor %}
type: string
output: |
  Living Room Motion Sensor: 85%
  Front Door Sensor: 42%
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
