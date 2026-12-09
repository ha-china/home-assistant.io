---
title: "测试状态属性：is_state_attr"
function_name: "is_state_attr"
description: "测试实体（entity）的特定属性是否具有给定值。"
available_as:
  - function
  - test
category: state
return_type: boolean
limited: false
since: "0.7"
related_functions:
  - state_attr
  - is_state
  - states
  - has_value
---

`is_state_attr` 模板函数检查 {% term entity %} 的特定属性是否与给定值匹配。它返回 `true` 或 `false`。这是 [`is_state`](/home-assistant/template-functions/is_state/) 的属性版本，后者检查主状态。

当你需要根据实体（entity）的属性而不是其主状态做出决策时，就会用到它。例如，检查灯的颜色模式是否设置为 `color_temp`、媒体播放器的源是否为特定输入，或 {% term device %} 的电量是否处于某个值。与 [`is_state`](/home-assistant/template-functions/is_state/) 一样，如果实体不存在，它会安全地返回 `false`。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ is_state_attr("light.desk", "color_mode", "color_temp") }}'
type: boolean
output: "true"

---
test: |
  {% if "light.desk" is is_state_attr("color_mode", "color_temp") %}
    Light is in color temperature mode
  {% endif %}
type: string
output: "Light is in color temperature mode"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
is_state_attr(
    entity_id: str,
    attribute: str,
    value: Any,
) -> bool
```

### 函数参数

可以将以下参数提供给此函数。

{% function_parameters %}
entity_id:
  description: 要检查的实体 ID。
  required: true
  type: string
attribute:
  description: 要测试的属性的名称。
  required: true
  type: string
value:
  description: 用于与该属性比较的值。
  required: true
  type: any
{% endfunction_parameters %}

{% tip %}

要查找实体的确切属性名称和值，请转到 {% my tools_states title="**Settings** > **Tools** > **States**" %} 并选择该实体。

{% endtip %}

## 须知

- 当实体或属性不存在时，返回 `false`（而不是错误）。
- 比较是类型严格的。当属性是整数 `255` 时，`is_state_attr("light.x", "brightness", "255")` 为 `false`。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 检查媒体播放器是否正在从特定源播放

{% example %}
template: '{{ is_state_attr("media_player.tv", "source", "HDMI 1") }}'
type: boolean
output: "true"
{% endexample %}

### 在 {% term automation %} {% term condition %} 中使用

仅当温控系统处于制热模式时才继续。

{% example %}
automation: |
  condition:
    - condition: template
      value_template: >
        {{ is_state_attr("climate.living_room", "hvac_action", "heating") }}
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
