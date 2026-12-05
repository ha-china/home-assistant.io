---
title: "获取区域名称：area_name"
function_name: "area_name"
description: "根据区域 ID、实体 ID 或设备 ID 返回区域名称。"
available_as:
  - function
  - filter
category: area
return_type: string
limited: false
since: "2021.11"
related_functions:
  - area_id
  - area_entities
  - area_devices
  - areas
---

`area_name` 模板函数返回 {% term area %} 的名称，与界面中显示的一致。你可以传入区域 ID、{% term entity %} ID 或 {% term device %} ID，它会告诉你该区域所属的名称。

这在构建动态消息和 {% term notifications %} 时特别有用。与其显示像 `living_room` 这样的技术性区域 ID，你可以显示你（或接收消息的人）能识别的实际名称 _"Living Room"_。例如，当检测到运动时，你的通知可以通过查找触发 {% term sensor %} 所属的区域名称，显示 _"Motion detected in the Living Room"_。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ area_name("living_room") }}'
type: string
output: "Living Room"

---
filter: '{{ "living_room" | area_name }}'
type: string
output: "Living Room"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
area_name(
    lookup_value: str,
) -> str | None
```

### 函数参数

可以向此函数提供以下参数。

{% function_parameters %}
lookup_value:
  description: >
    要查找的区域 ID、实体 ID 或设备 ID。返回区域名称，如果未找到匹配的区域则返回 `None`。
  required: true
  type: string
{% endfunction_parameters %}

## 须知

- 当查找值未匹配到区域、实体或设备时，返回 `None`。
- 当实体或设备未分配区域时，结果为 `None`。
- 名称反映区域的当前名称，因此重命名区域会立即更新输出。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 从实体获取区域名称

通过传入传感器的实体 ID，找出它所在的房间。

{% example %}
template: '{{ area_name("sensor.living_room_temperature") }}'
type: string
output: "Living Room"
{% endexample %}

### 在通知中使用触发区域

一个非常常见的模式：当传感器触发 {% term automation %} 时，在通知中包含房间名称。这适用于任何提供 `trigger.entity_id` 的 {% term trigger %}，例如状态或运动触发器。

{% example %}
action: |
  action:
    - action: notify.mobile
      data:
        title: >
          {{ area_name(trigger.entity_id) }}
        message: >
          Motion detected in {{ area_name(trigger.entity_id) }}
{% endexample %}

### 列出所有区域名称

遍历所有区域并显示它们的名称。

{% example %}
template: |
  {% for area_id in areas() %}
    {{ area_name(area_id) }}
  {% endfor %}
type: string
output: |
  Living Room
  Kitchen
  Bedroom
  Hallway
{% endexample %}

### 列出窗户打开的卧室

一个常见的用例：构建一条消息，列出哪些房间的窗户或门是打开的。这里使用 `area_name` 作为筛选器，将每个打开的传感器的实体 ID 转换为房间名称，然后去重。

{% example %}
template: |
  {{
    states.binary_sensor
    | selectattr('attributes.device_class', 'in',
        ('window', 'door'))
    | map(attribute='entity_id')
    | select('is_state', 'on')
    | map('area_name')
    | select
    | unique
    | list
    | join(', ')
  }}
type: string
output: "Kitchen, Bedroom"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
