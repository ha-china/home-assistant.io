---
title: "获取设备的实体：device_entities"
function_name: "device_entities"
description: "返回与给定设备关联的实体 ID 列表。"
available_as:
  - function
  - filter
category: device
return_type: "list of strings"
limited: true
since: "2021.11"
related_functions:
  - device_id
  - device_name
  - device_attr
  - is_device_attr
---

`device_entities` 模板函数返回属于给定 {% term device %} 的 {% term entity %} ID 列表。传入设备 ID，它就会给出 Home Assistant 中与该设备关联的所有实体。

当你需要处理单个设备提供的所有实体时，这很有用。例如，智能插座可能提供一个开关实体、一个能耗传感器和一个信号强度传感器。借助 `device_entities`，你可以一次遍历所有这些实体。你可以用它检查设备上的任何实体是否不可用、为特定设备构建摘要卡片，或查找某个硬件上的所有传感器。

{% tip %}
{% my integrations title="**Settings** > **Devices & services**" %} 中的设备页面会列出属于该设备的所有实体。当你需要在模板表达式中使用该列表时，请使用 `device_entities()`。
{% endtip %}

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ device_entities("a1b2c3d4e5f6a1b2c3d4e5f6") }}'
type: list
output: |
  [
    "switch.smart_plug",
    "sensor.smart_plug_energy",
    "sensor.smart_plug_signal",
  ]

---
filter: '{{ "a1b2c3d4e5f6a1b2c3d4e5f6" | device_entities }}'
type: list
output: |
  [
    "switch.smart_plug",
    "sensor.smart_plug_energy",
    "sensor.smart_plug_signal",
  ]
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
device_entities(
    device_id: str,
) -> list[str]
```

### 函数参数

可以向此函数提供以下参数。

{% function_parameters %}
device_id:
  description: >
    设备的 ID。你可以使用 [`device_id`](/home-assistant/template-functions/device_id/) 函数搭配实体 ID 或设备名称来查找设备 ID。
  required: true
  type: string
{% endfunction_parameters %}

## 注意事项

- 当设备 ID 不匹配时，返回空列表。它不会引发错误。
- 只接受设备 ID，不接受实体 ID 或设备名称。请先使用 [`device_id`](/home-assistant/template-functions/device_id/) 解析这些内容。
- 结果中包含隐藏实体，但不包含已禁用实体。有关区别，请参阅[隐藏实体与已禁用实体](/home-assistant/docs/configuration/customizing-entities/#hidden-versus-disabled-entities)。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 统计设备上的实体数量

了解特定设备注册了多少个实体。

{% example %}
template: '{{ device_entities("a1b2c3d4e5f6a1b2c3d4e5f6") | count }}'
type: integer
output: "3"
{% endexample %}

### 检查设备上的任何实体是否不可用

这会检查属于某个设备的任何实体当前是否处于不可用状态。适用于监控设备健康状况。

{% example %}
template: |
  {{
    device_entities("a1b2c3d4e5f6a1b2c3d4e5f6")
    | select("is_state", "unavailable")
    | list
    | count > 0
  }}
type: boolean
output: "false"
{% endexample %}

### 获取设备上的所有传感器实体

将设备的实体筛选为仅包含传感器。

{% example %}
template: |
  {{
    device_entities("a1b2c3d4e5f6a1b2c3d4e5f6")
    | select("match", "sensor.")
    | list
  }}
type: list
output: |
  [
    "sensor.smart_plug_energy",
    "sensor.smart_plug_signal",
  ]
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
