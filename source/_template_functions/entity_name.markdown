---
title: "获取实体名称：entity_name"
function_name: "entity_name"
description: "根据实体 ID 获取实体名称，不包含其设备的名称。"
available_as:
  - function
  - filter
category: entity
return_type: "string or None"
limited: false
since: "2026.4"
related_functions:
  - states
  - is_hidden_entity
  - area_name
  - device_name
---

`entity_name` 模板函数会根据实体 ID 返回 {% term entity %} 的名称，不包含其 {% term device %} 的名称。例如，对于设备 _客厅传感器_ 的温度传感器，它会返回 _温度_。它会先在 {% term entity %} 注册表中查找名称；如果实体未注册，则回退到状态对象的友好名称。如果实体完全不存在，则返回 `None`。

当你希望显示人类可读的名称而不是原始实体 ID 时，这很有用。例如，你可能想构建一个 {% term notification %}，其中显示"温度是 21 °C"，而不是"sensor.living_room_temperature 是 21 °C"。当你遍历实体 ID 列表并需要以可读格式向用户呈现其名称时，它也很有用。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ entity_name("sensor.living_room_temperature") }}'
type: string
output: "温度"

---
filter: '{{ "sensor.living_room_temperature" | entity_name }}'
type: string
output: "温度"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
entity_name(
    entity_id: str,
    *,
    fallback: bool = False,
) -> str | None
```

### 函数参数

以下参数可提供给此函数。

{% function_parameters %}
entity_id:
  description: >
    要查找的实体 ID。返回名称字符串；如果实体不存在，则返回 `None`。
  required: true
  type: string
fallback:
  description: >
    如果为 `true`，当实体没有自己的名称时（例如设备的主实体），返回设备的名称。例如，`entity_name("switch.coffee_machine", fallback=true)` 返回 `Coffee machine`，而不是空字符串。自 Home Assistant 2026.11 起可用。
  required: false
  default: "false"
  type: boolean
{% endfunction_parameters %}

## 注意事项

- 当实体不存在时返回 `None`。可与 [`| default(value)`](/home-assistant/template-functions/default/) 链式组合以提供回退值。
- 优先使用实体注册表中的名称（不包含设备名称），然后回退到状态对象的友好名称。
- 没有自身名称的实体（例如设备的主实体）会返回空字符串。要改为获取设备名称，请使用 `fallback=true`。
- `fallback` 参数是在 Home Assistant 2026.11 中添加的。在较早版本中使用它会导致错误 `entity_name() got an unexpected keyword argument 'fallback'`。
- 将 `entity_name` 用作筛选器时，请在括号中添加参数：`| entity_name(fallback=true)`。使用 [`map`](/home-assistant/template-functions/map/) 时，请使用 `map("entity_name", fallback=true)`。
- 传入实体 ID，而不是状态对象。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 在通知中使用实体名称

发送一个 {% term notification %}，其中使用 {% term sensor %} 的可读名称而不是其实体 ID。将 `entity_name` 与 [`device_name`](/home-assistant/template-functions/device_name/) 和 [`area_name`](/home-assistant/template-functions/area_name/) 组合，以根据各部分构建名称。没有值的部分（例如设备主实体的实体名称）会被省略。

例如，此动作会发送 `Hallway Front door sensor is on`：

{% example %}
action: |
  action:
    - action: notify.mobile
      data:
        message: >
          {% set door = "binary_sensor.front_door" %}
          {{ [area_name(door), device_name(door), entity_name(door)]
             | select | join(" ") }} is {{ states(door) }}
{% endexample %}

### 列出所有已开启的灯的名称

遍历所有灯实体，并显示当前已开启的每个灯的名称。
灯通常是其设备的主实体，因此 `fallback=true` 会为它们使用设备名称。

{% example %}
template: |
  {% for light in states.light | selectattr("state", "eq", "on") %}
    {{ entity_name(light.entity_id, fallback=true) }}
  {% endfor %}
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
