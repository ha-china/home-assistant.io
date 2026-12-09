---
title: "获取区域 ID：area_id"
function_name: "area_id"
description: "返回给定区域名称、实体 ID 或设备 ID 的区域 ID。"
available_as:
  - function
  - filter
category: area
return_type: string
limited: false
since: "2021.11"
related_functions:
  - area_name
  - area_entities
  - area_devices
  - areas
---

`area_id` 模板函数返回给定区域名称或别名、{% term entity %} ID 或 {% term device %} ID 的唯一区域 ID。Home Assistant 中的每个 {% term area %} 都有一个内部 ID，即使你重命名该区域，这个 ID 也保持不变，而此函数可以让你查询到它。

当你需要将区域 ID 传递给其他区域函数（例如 [`area_entities`](/home-assistant/template-functions/area_entities/) 或 [`area_devices`](/home-assistant/template-functions/area_devices/)），或者想知道某个特定实体或设备属于哪个区域时，这个函数非常有用。例如，你可以在 {% term automation %} 中使用它来确定是哪个房间触发了运动 {% term sensor %}，然后对该房间中的所有设备执行操作。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ area_id("Living Room") }}'
type: string
output: "living_room"

---
filter: '{{ "Living Room" | area_id }}'
type: string
output: "living_room"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
area_id(
    lookup_value: str,
) -> str | None
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
lookup_value:
  description: >
    要查找的区域名称、实体 ID 或设备 ID。如果给定的是区域名称，则返回匹配的区域 ID。如果给定的是实体 ID 或设备 ID，则返回该实体或设备的区域 ID。
  required: true
  type: string
{% endfunction_parameters %}

## 背景知识

- 当查找值没有匹配到任何区域时，返回 `None`。
- 区域 ID 是稳定的，重命名区域后不会改变，因此可以放心地在模板中硬编码。
- 没有自己所属区域的实体将使用其设备所在的区域。只有当实体和设备都没有区域时，结果才为 `None`。
- 区域名称和别名中的大小写字母以及空格无关紧要。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 查找实体所属的区域

查找某个特定实体属于哪个区域。

{% example %}
template: '{{ area_id("sensor.living_room_temperature") }}'
type: string
output: "living_room"
{% endexample %}

### 查找设备所属的区域

通过传入设备 ID，查找某个设备被分配到了哪个区域。

{% example %}
template: '{{ area_id("deadbeefdeadbeefdeadbeef") }}'
type: string
output: "kitchen"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
