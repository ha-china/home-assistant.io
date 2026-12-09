---
title: "获取标签 ID：label_id"
function_name: "label_id"
description: "返回给定标签名称对应的标签 ID。"
available_as:
  - function
  - filter
category: label
return_type: string
limited: false
since: "2024.4"
related_functions:
  - label_name
  - label_description
  - labels
  - label_areas
  - label_devices
  - label_entities
---

`label_id` 模板函数返回给定标签名称对应的唯一 {% term label %} ID。Home Assistant 中的每个标签都有一个内部 ID，即使重命名标签，该 ID 也保持不变，此函数可以让您通过人类可读的名称查找该 ID。

当您需要将标签 ID 传递给其他标签函数（例如 [`label_areas`](/home-assistant/template-functions/label_areas/)、[`label_devices`](/home-assistant/template-functions/label_devices/) 或 [`label_entities`](/home-assistant/template-functions/label_entities/)）时，此函数非常有用。例如，您可以在 {% term automation %} 中使用它，按名称动态查找具有特定标签的所有 {% term entities %} 或 {% term devices %}，而无需提前知道内部 ID。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ label_id("Critical") }}'
type: string
output: "critical"

---
filter: '{{ "Critical" | label_id }}'
type: string
output: "critical"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
label_id(
    lookup_value: str,
) -> str | None
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
lookup_value:
  description: >
    要查找的标签名称。返回匹配的标签 ID，如果不存在该名称的标签，则返回 `None`。您可以在 {% my labels title="**Settings** > **Areas, labels & zones**" %} 中找到标签。
  required: true
  type: string
{% endfunction_parameters %}

## 了解更多

- 当没有标签与名称匹配时，返回 `None`。
- 名称中的大小写字母和空格无关紧要。`"critical"` 可以匹配名为 `"Critical"` 的标签。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 按名称查找标签 ID

使用标签的友好名称查找其内部 ID。

{% example %}
template: '{{ label_id("Energy Monitoring") }}'
type: string
output: "energy_monitoring"
{% endexample %}

### 使用标签 ID 查找具有该标签的所有实体

将 `label_id` 与 [`label_entities`](/home-assistant/template-functions/label_entities/) 结合使用，通过标签的友好名称查找具有特定标签的所有实体。

{% example %}
template: '{{ label_entities(label_id("Critical")) }}'
type: list
output: |
  [
    "sensor.living_room_temperature",
    "binary_sensor.front_door",
  ]
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
