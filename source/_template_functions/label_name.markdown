---
title: "Get label name: label_name"
function_name: "label_name"
description: "Returns the name of a label from its ID."
available_as:
  - function
  - filter
category: label
return_type: string
limited: false
since: "2024.4"
related_functions:
  - label_id
  - label_description
  - labels
  - label_areas
  - label_devices
  - label_entities
---
`label_name` 模板函数根据内部 ID 返回 {% term label %} 在 UI 中显示的名称。Home Assistant 中的每个标签都有一个 ID（例如 energy_monitoring）和一个显示名称（例如 _"Energy Monitoring"_），此函数会将 ID 转换为名称。

这对于构建动态消息和 {% term notifications %} 特别有用。您可以显示自己（或消息接收者）认识的实际名称，而不是显示技术性的标签 ID。例如，在列出应用于 {% term entity %} 或 {% term device %} 的标签时，您可以将 [`labels`](/template-functions/labels/) 返回的每个标签 ID 转换为其名称，从而获得更易读的输出。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ label_name("critical") }}'
type: string
output: "Critical"

---
filter: '{{ "critical" | label_name }}'
type: string
output: "Critical"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
label_name(
    lookup_value: str,
) -> str | None
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
lookup_value:
  description: >
    要查找的标签 ID。返回该标签的名称，如果不存在具有该 ID 的标签，则返回 `None`。
  required: true
  type: string
{% endfunction_parameters %}

## 注意事项

- 当标签不存在时，返回 `None`。
- 只接受标签 ID，而不接受名称。返回的名称是您在 UI 中看到的显示字符串。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 显示标签的名称

将标签 ID 转换为人类可读的名称。

{% example %}
template: '{{ label_name("energy_monitoring") }}'
type: string
output: "Energy Monitoring"
{% endexample %}

### 列出所有标签名称

使用 [`labels`](/template-functions/labels/) 结合 `label_name` 遍历所有标签并显示其名称。

{% example %}
template: |
  {% for lbl_id in labels() %}
    {{ label_name(lbl_id) }}
  {% endfor %}
type: string
output: |
  Outdoor
  Critical
  Energy Monitoring
{% endexample %}

### 以名称形式显示实体上的标签

获取分配给实体的标签，并显示其名称而不是 ID。

{% example %}
template: |
  {{
    labels("sensor.living_room_temperature")
    | map("label_name")
    | join(", ")
  }}
type: string
output: "Critical, Energy Monitoring"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
