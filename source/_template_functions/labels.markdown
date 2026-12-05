---
title: "获取所有标签：labels"
function_name: "labels"
description: "返回所有标签 ID 的列表，或分配给特定实体、设备或区域的标签。"
available_as:
  - function
  - filter
category: label
return_type: list
limited: true
since: "2024.4"
related_functions:
  - label_id
  - label_name
  - label_description
  - label_areas
  - label_devices
  - label_entities
---

`labels` 模板函数在不带参数调用时，返回 Home Assistant 实例中所有{% term label %} ID 的列表。当传入{% term entity %} ID、{% term device %} ID 或{% term area %} ID 调用时，它只返回分配给该特定项目的标签。

标签是您可以分配给实体、设备和区域用于组织的标记。当您想以编程方式处理标签时，此函数非常有用。例如，您可以列出系统中的所有标签、检查某个特定传感器应用了哪些标签，或者根据标签分配构建{% term automations %}。由于标签可以随时添加或删除，使用 `labels()` 可确保您的{% term templates %}始终反映当前的设置。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ labels() }}'
type: list
output: |
  [
    "outdoor",
    "critical",
    "energy_monitoring",
  ]

---
filter: '{{ "light.living_room" | labels }}'
type: list
output: |
  [
    "outdoor",
    "critical",
  ]
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
labels() -> list[str]
labels(
    lookup_value: str,
) -> list[str]
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
lookup_value:
  description: >
    要查找的实体 ID、设备 ID 或区域 ID。提供时，仅返回分配给该项目的标签。省略时，返回所有标签 ID。
  required: false
  type: string
{% endfunction_parameters %}

## 了解更多

- 不带参数时，返回所有标签 ID。传入 ID 时，仅返回分配给该特定实体、设备或区域的标签。
- 设备或区域上的标签不会向上汇总到其实体的标签中。
- 当查找值不匹配或没有标签时，返回空列表。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 统计您有多少个标签

查看 Home Assistant 实例中定义了多少个标签的便捷方法。

{% example %}
template: '{{ labels() | count }}'
type: integer
output: "3"
{% endexample %}

### 获取特定实体的标签

了解某个特定实体被分配了哪些标签。

{% example %}
template: '{{ labels("sensor.living_room_temperature") }}'
type: list
output: |
  [
    "critical",
    "energy_monitoring",
  ]
{% endexample %}

### 获取某个区域的标签

通过传入区域 ID，检查某个特定区域被分配了哪些标签。

{% example %}
template: '{{ labels("living_room") }}'
type: list
output: |
  [
    "outdoor",
  ]
{% endexample %}

### 检查实体是否具有特定标签

确定某个特定标签是否已应用于实体。

{% example %}
template: '{{ "critical" in labels("sensor.living_room_temperature") }}'
type: boolean
output: "true"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
