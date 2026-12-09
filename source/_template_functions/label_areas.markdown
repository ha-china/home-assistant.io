---
title: "获取带有标签的区域：label_areas"
function_name: "label_areas"
description: "返回已分配特定标签的区域 ID 列表。"
available_as:
  - function
  - filter
category: label
return_type: list
limited: true
since: "2024.4"
related_functions:
  - label_devices
  - label_entities
  - labels
  - label_id
  - label_name
---

`label_areas` 模板函数返回已分配特定{% term label %}的{% term area %} ID 列表。你可以通过标签名称或其内部 ID 来指定标签。这将为你提供所有带有该标签的区域。

当你使用标签来组织区域并希望对一组房间执行操作时，这非常有用。例如，如果你将某些区域标记为 _"Outdoor"_（室外），你可以使用 `label_areas` 找到所有室外区域，然后在夜间关闭它们的灯光，或者检查所有标记为 _"Heated"_（供暖）的房间的温度。当你为区域添加或移除标签时，该列表会自动更新，因此你的{% term automations %}和{% term templates %}始终保持同步。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ label_areas("Outdoor") }}'
type: list
output: |
  [
    "patio",
    "garden",
    "driveway",
  ]

---
filter: '{{ "Outdoor" | label_areas }}'
type: list
output: |
  [
    "patio",
    "garden",
    "driveway",
  ]
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
label_areas(
    label_id_or_name: str,
) -> list[str]
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
label_id_or_name:
  description: >
    要查找的标签名称或 ID。返回已分配该标签的区域 ID。你可以在 {% my labels title="**Settings** > **Areas, labels & zones**" %} 中找到标签。
  required: true
  type: string
{% endfunction_parameters %}

## 背景知识

- 当标签不存在或没有区域带有该标签时，返回空列表。
- 接受标签名称或标签 ID，优先按名称匹配。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 统计有多少区域带有某个标签

了解有多少区域带有特定标签。

{% example %}
template: '{{ label_areas("Outdoor") | count }}'
type: integer
output: "3"
{% endexample %}

### 列出带有特定标签的区域名称

通过将 `label_areas` 与 [`area_name`](/home-assistant/template-functions/area_name/) 结合使用，获取所有带有指定标签的区域的友好名称。

{% example %}
template: |
  {{
    label_areas("Outdoor")
    | map("area_name")
    | join(", ")
  }}
type: string
output: "Patio, Garden, Driveway"
{% endexample %}

### 关闭所有带有某标签的区域中的灯光

在自动化中使用它来查找所有带有某标签的区域并对其实体（entity）执行操作。此示例收集所有标记为 _"Outdoor"_ 的区域中的灯光实体。

{% example %}
template: |
  {% for area_id in label_areas("Outdoor") %}
    {% for entity_id in area_entities(area_id)
      | select("match", "light.") %}
      {{ entity_id }}
    {% endfor %}
  {% endfor %}
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
