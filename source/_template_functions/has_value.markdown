---
title: "检查实体是否有值：has_value"
function_name: "has_value"
description: "测试实体是否存在并具有有效状态（不是 unavailable 或 unknown）。"
available_as:
  - function
  - filter
  - test
category: state
return_type: boolean
limited: false
since: "2023.3"
related_functions:
  - states
  - is_state
  - state_attr
---

`has_value` 模板函数用于检查 {% term entity %} 是否存在并具有有意义的状态。如果实体不存在、为 `unavailable` 或为 `unknown`，则返回 `false`。否则返回 `true`。

这对于构建健壮的 {% term templates %} 至关重要，使其在 {% term sensor %} 离线或尚未上报时不会出错。传感器可能会暂时变为 `unavailable`（例如，当电池供电的 {% term device %} 进入休眠时）或 `unknown`（在 Home Assistant 启动期间）。先通过 `has_value` 进行检查，可以避免计算中出现错误，或者改为显示回退消息，而不是显示令人困惑的值。

{% tip %}
自动化触发器和条件允许你通过可视化编辑器要求实体具有有效状态。当你需要在模板表达式中进行检查时，请使用 `has_value()`。
{% endtip %}

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ has_value("sensor.temperature") }}'
type: boolean
output: "true"

---
filter: '{{ "sensor.temperature" | has_value }}'
type: boolean
output: "true"

---
test: |
  {% if "sensor.temperature" is has_value %}
    Sensor is available
  {% endif %}
type: string
output: "Sensor is available"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
has_value(
    entity_id: str,
) -> bool
```

### 函数参数

可以向此函数提供以下参数。

{% function_parameters %}
entity_id:
  description: >
    要检查的实体 ID。如果实体存在且其状态不是 `unavailable` 或 `unknown`，则返回 `true`。
  required: true
  type: string
{% endfunction_parameters %}

{% tip %}

你可以通过 {% my tools_states title="**Settings** > **Tools** > **States**" %} 查看实体是否为 `unavailable` 或 `unknown`。状态列会显示当前值。

{% endtip %}

## 须知

- 对于不存在的实体返回 `false`，因此在使用 [`states`](/home-assistant/template-functions/states/) 读取状态之前先使用此函数，可避免在下游处理 `unknown` 或 `unavailable`。
- 将 `unavailable` 和 `unknown` 同等对待。如果你只想排除其中一种，请使用 [`is_state`](/home-assistant/template-functions/is_state/) 与特定状态进行比较。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 安全地读取传感器值并使用回退内容

仅在传感器值可用时使用它，否则显示默认消息。

{% example %}
template: |
  {% if has_value("sensor.outdoor_temperature") %}
    It's {{ states("sensor.outdoor_temperature") }}°C outside
  {% else %}
    Temperature sensor is not available
  {% endif %}
type: string
output: "It's 18.5°C outside"
{% endexample %}

### 为计算添加防护

在进行数学运算之前，先检查传感器是否有值，以防止出错。

{% example %}
template: |
  {% if has_value("sensor.power_usage") %}
    {{ states("sensor.power_usage") | float * 0.25 }}
  {% else %}
    0
  {% endif %}
type: float
output: "62.5"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
