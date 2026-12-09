---
title: "获取翻译后的属性值：state_attr_translated"
function_name: "state_attr_translated"
description: "返回实体（entity）状态中特定属性的翻译后的值。"
available_as:
  - function
  - filter
category: state
return_type: any
limited: false
since: "2024.8"
related_functions:
  - state_attr
  - state_translated
  - states
---

`state_attr_translated` 模板函数返回 {% term entity %} 的属性值，并翻译为您配置的语言。[`state_attr`](/home-assistant/template-functions/state_attr/) 返回原始属性值，而此函数返回界面中显示的本地化版本。

当您显示由 {% term integrations %} 翻译过的属性值时，这非常有用，例如 HVAC 模式、风扇模式或预设名称。例如，如果您的 Home Assistant 设置为法语，`state_attr_translated("climate.living_room", "hvac_action")` 可能会返回 _"Chauffage"_ 而不是 `heating`。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ state_attr_translated("climate.living_room", "hvac_action") }}'
type: string
output: Heating

---
filter: '{{ "climate.living_room" | state_attr_translated("hvac_action") }}'
type: string
output: Heating
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
state_attr_translated(
    entity_id: str,
    attribute: str,
) -> Any
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
entity_id:
  description: 要获取翻译后属性的实体 ID。
  required: true
  type: string
attribute:
  description: >
    要检索的属性名称。如果有可用的翻译，则返回翻译后的值，否则返回原始值。如果实体或属性不存在，则返回 `None`。
  required: true
  type: string
{% endfunction_parameters %}

## 了解更多

- 当实体或属性不存在时返回 `None`。格式错误的实体 ID 会导致错误。
- 只有集成（integration）提供翻译的属性才会被本地化。如果您的语言没有翻译，则使用英文文本。如果完全没有翻译，则返回原始值。
- 只有文本值会被翻译。数字、列表和其他值将原样返回。
- 输出使用 Home Assistant 中 **设置** > **系统** > **常规** 下配置的语言。用户配置文件中的语言设置不会生效。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 显示翻译后的 HVAC 动作

以您的语言显示温控（climate）{% term entity %} 的当前动作。

{% example %}
template: |
  The heater is currently: {{ state_attr_translated(
      "climate.living_room", "hvac_action") }}
type: string
output: "The heater is currently: Heating"
{% endexample %}

### 显示翻译后的风扇模式

以友好的本地化方式显示媒体播放器或温控设备的模式。

{% example %}
template: 'Fan mode: {{ state_attr_translated("climate.bedroom", "fan_mode") }}'
type: string
output: "Fan mode: Auto"
{% endexample %}

### 构建本地化的状态消息

将翻译后的状态与翻译后的属性相结合，以您的语言构建状态行。

{% example %}
template: |
  {% set entity = "climate.living_room" %}
  The thermostat is {{ state_translated(entity) }} and {{
    state_attr_translated(entity, "preset_mode") | lower }}.
type: string
output: "The thermostat is Heat and eco."
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
