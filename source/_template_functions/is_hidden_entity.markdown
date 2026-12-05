---
title: "测试实体是否隐藏：is_hidden_entity"
function_name: "is_hidden_entity"
description: "测试一个实体（entity）是否在实体注册表中处于隐藏状态。"
available_as:
  - function
  - test
category: entity
return_type: boolean
limited: false
since: "2023.3"
related_functions:
  - has_value
  - is_state
  - entity_name
  - area_entities
---

`is_hidden_entity` 模板函数用于检查某个 {% term entity %} 是否在实体注册表中被标记为隐藏。如果该实体存在且处于隐藏状态，则返回 `true`，否则返回 `false`。

隐藏实体是您选择在默认用户界面中隐藏的实体。它们仍然存在并继续跟踪状态，但默认情况下不会显示在仪表盘上。当您在遍历某个 {% term area %} 或 {% term domain %} 中的实体并希望跳过已隐藏的实体时，此函数非常有用。例如，您可能想统计一个房间里有多少个可见的传感器，或者构建一个仅列出您未隐藏的实体的动态仪表盘卡片。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ is_hidden_entity("sensor.internal_diagnostics") }}'
type: boolean
output: "true"

---
test: |
  {% if "sensor.internal_diagnostics" is is_hidden_entity %}
    This entity is hidden
  {% endif %}
type: string
output: "This entity is hidden"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
is_hidden_entity(
    entity_id: str,
) -> bool
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
entity_id:
  description: >
    要检查的实体 ID。如果该实体存在于注册表中且处于隐藏状态，则返回 `true`。如果该实体未隐藏或不存在，则返回 `false`。
  required: true
  type: string
{% endfunction_parameters %}

## 注意事项

- 对于注册表中不存在的实体，也会返回 `false`，而不仅仅是可见的实体。
- 此函数仅检查注册表中的"hidden"标志。它不会检测被仪表盘卡片或自定义可见性设置过滤掉的实体。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 统计某个区域中的可见实体

统计某个 {% term area %} 中未隐藏的实体数量，以便了解实际有多少实体显示在仪表盘上。

{% example %}
template: |
  {{
    area_entities("Living Room")
    | reject("is_hidden_entity")
    | list
    | count
  }}
type: integer
output: "8"
{% endexample %}

### 从列表中过滤掉隐藏实体

构建一个仅包含厨房中可见传感器实体的列表。

{% example %}
template: |
  {% for entity_id in area_entities("Kitchen")
    | select("match", "sensor.")
    | reject("is_hidden_entity") %}
    {{ entity_id }}
  {% endfor %}
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
