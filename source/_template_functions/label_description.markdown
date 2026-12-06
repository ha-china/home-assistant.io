---
title: "Get label description: label_description"
function_name: "label_description"
description: "Returns the description of a label from its ID."
available_as:
  - function
  - filter
category: label
return_type: string
limited: true
since: "2024.4"
related_functions:
  - label_id
  - label_name
  - labels
  - label_areas
  - label_devices
  - label_entities
---
`label_description` 模板函数根据内部 ID 返回某个 {% term label %} 的描述文本。在 Home Assistant 中创建标签时，你可以选择为其添加一段描述来说明其用途，此函数可用于获取该描述。

当你想在标签名称之外显示更多与标签相关的上下文信息时，此功能非常有用。例如，如果你有一个名为 _"Critical"_ 的标签，其描述为 _"Sensors that trigger emergency alerts"_，你可以在仪表盘中显示该描述，或在 {% term notifications %} 中使用它来提供更多上下文。如果标签未设置描述，该函数将返回 `None`。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ label_description("critical") }}'
type: string
output: "Sensors that trigger emergency alerts"

---
filter: '{{ "critical" | label_description }}'
type: string
output: "Sensors that trigger emergency alerts"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
label_description(
    lookup_value: str,
) -> str | None
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
lookup_value:
  description: >
    要查找的标签 ID。返回该标签的描述；如果不存在具有该 ID 的标签，或该标签没有描述，则返回 `None`。
  required: true
  type: string
{% endfunction_parameters %}

## 温馨提示

- 当标签不存在或没有描述时，返回 `None`。
- 仅接受标签 ID，不接受标签名称。请先使用 [`label_id`](/template-functions/label_id/) 解析名称。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 显示标签的描述

获取特定标签的描述文本。

{% example %}
template: '{{ label_description("energy_monitoring") }}'
type: string
output: "Devices and sensors used for tracking energy usage"
{% endexample %}

### 列出标签及其描述

使用 [`labels`](/template-functions/labels/) 和 [`label_name`](/template-functions/label_name/) 遍历所有标签，并显示它们的名称及描述。

{% example %}
template: |
  {% for lbl_id in labels() %}
    {{ label_name(lbl_id) }}: {{ label_description(lbl_id) }}
  {% endfor %}
type: string
output: |
  Outdoor: Items located outside the house
  Critical: Sensors that trigger emergency alerts
  Energy Monitoring: Devices and sensors used for tracking energy usage
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
