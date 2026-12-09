---
title: "获取所有区域：areas"
function_name: "areas"
description: "返回你的 Home Assistant 实例中所有区域 ID 的列表。"
available_as:
  - function
category: area
return_type: list
limited: true
since: "2021.11"
related_functions:
  - area_id
  - area_name
  - area_entities
  - area_devices
---

`areas` 模板函数会返回你的 Home Assistant 实例中所有 {% term area %} ID 的列表。你在 Home Assistant 中创建的每个区域都有一个唯一的 ID，而这个函数会把它们全部提供给你。

当你想要遍历家中的每个区域并对其执行某些操作时，这个函数非常有用。例如，你可以检查所有区域是否有运动，统计有多少个房间的灯是亮着的，或者构建一个会根据你的区域动态调整的仪表盘。由于区域可以随时添加或删除，使用 `areas()` 能确保你的 {% term templates %} 始终反映当前的设置。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ areas() }}'
type: list
output: |
  [
    "living_room",
    "kitchen",
    "bedroom",
    "hallway",
  ]
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
areas() -> list[str]
```

## 须知

- 返回的是区域 ID，而不是人类可读的名称。请与 [`area_name`](/home-assistant/template-functions/area_name/) 搭配使用，以获取用于显示的名称。
- 该列表是无序的。如果你需要一致的顺序，请应用 [`| sort`](/home-assistant/template-functions/sort/)。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 统计你拥有多少个区域

一种便捷的方式，用于查看你的 Home Assistant 实例中设置了多少个区域。

{% example %}
template: '{{ areas() | count }}'
type: integer
output: "4"
{% endexample %}

### 检查是否有任何区域存在运动

遍历所有区域，并检查其中是否有任何区域存在处于活动状态的运动 {% term sensor %}。

{% example %}
template: |
  {% for area_id in areas() %}
    {% if area_entities(area_id)
        | select("match", "binary_sensor.")
        | select("is_state", "on")
        | list
        | count > 0 %}
      Motion in {{ area_name(area_id) }}!
    {% endif %}
  {% endfor %}
{% endexample %}

### 统计每个房间亮着的灯

生成一份摘要，说明每个区域有多少盏灯处于开启状态。它会遍历所有区域，并统计每个区域中处于活动状态的灯。

{% example %}
template: |
  {% for id in areas() %}
    {% set lights = area_entities(id)
      | select("match", "light.")
      | select("is_state", "on")
      | list %}
    {% if lights | count > 0 %}
      {{ area_name(id) }}: {{ lights | count }} lights on
    {% endif %}
  {% endfor %}
type: string
output: |
  Living Room: 3 lights on
  Kitchen: 1 lights on
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
