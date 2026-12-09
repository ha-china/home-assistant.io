---
title: "获取状态属性：state_attr"
function_name: "state_attr"
description: "从实体的状态中返回特定属性的值。"
available_as:
  - function
  - filter
category: state
return_type: any
limited: false
since: "0.7"
related_functions:
  - states
  - is_state_attr
  - is_state
  - has_value
---

`state_attr` 模板函数从{% term entity %}（实体）的状态中返回特定属性的值。Home Assistant 中的实体通常比其主状态包含更多信息。例如，一个 climate 实体的状态可能是 `heating`，但它还拥有 `temperature`、`current_temperature` 和 `hvac_modes` 等属性。

每当您需要实体主状态之外的信息时，就会用到这个函数。常见的例子包括读取灯光的亮度、{% term device %}（设备）的电池电量、实体的友好名称，或者 select 实体上可用的选项列表。如果实体或属性不存在，它会返回 `None` 而不是引发错误。

{% tip %}
对于仪表盘，[Tile 卡片](/home-assistant/dashboards/tile/)无需模板即可将属性显示为徽章。当您需要在自动化、通知消息或其他模板中使用该值时，请使用 `state_attr()`。
{% endtip %}

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ state_attr("climate.living_room", "temperature") }}'
type: float
output: "21.0"

---
filter: '{{ "climate.living_room" | state_attr("temperature") }}'
type: float
output: "21.0"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
state_attr(
    entity_id: str,
    attribute: str,
) -> Any
```

### 函数参数

以下参数可以提供给此函数。

{% function_parameters %}
entity_id:
  description: 要从中获取属性的实体 ID。
  required: true
  type: string
attribute:
  description: >
    要检索的属性名称。如果实体或属性不存在，则返回 `None`。
  required: true
  type: string
{% endfunction_parameters %}

{% tip %}

要查看实体的所有可用属性，请前往 {% my tools_states title="**Settings** > **Tools** > **States**" %} 并选择该实体。属性列在状态值下方。

{% endtip %}

## 背景知识

- 当实体或属性不存在时返回 `None`。可以与 [`| default(value)`](/home-assistant/template-functions/default/) 链接使用以提供回退值。
- 属性值保持其原始类型，因此像 `brightness` 这样的数值属性会以数字形式返回，无需转换。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 获取灯光的亮度

读取灯光当前设置的亮度。

{% example %}
template: '{{ state_attr("light.living_room", "brightness") }}'
type: integer
output: "178"
{% endexample %}

### 获取电池电量

检查设备的电池百分比。

{% example %}
template: '{{ state_attr("sensor.phone_battery", "battery_level") }}'
type: integer
output: "85"
{% endexample %}

### 在{% term condition %}（条件）中使用属性

检查当前温度是否低于目标温度。

{% example %}
template: |
  {{
    state_attr("climate.living_room", "current_temperature")
    < state_attr("climate.living_room", "temperature")
  }}
type: boolean
output: "true"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
