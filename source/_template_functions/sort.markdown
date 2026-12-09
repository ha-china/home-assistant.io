---
title: "排序列表：sort"
function_name: "sort"
description: "对列表中的项目进行排序，支持基于属性的排序和反向排序。"
available_as:
  - filter
category: collection
return_type: list
limited: true
since: "0.7"
related_functions:
  - reverse
  - first
  - last
  - dictsort
  - unique
---

`sort` 过滤器默认按升序对列表中的项目进行排序。你可以反转顺序、控制大小写敏感性，以及按每个项目的特定属性进行排序。

这是处理 {% term entity %} 集合时最常用的过滤器之一。它允许你按状态值对 {% term sensors %} 进行排序以找出最高或最低的读数、按亮度对灯具排序，或按名称对 {% term entities %} 进行字母顺序排序。结合 [`first`](/home-assistant/template-functions/first/) 或 [`last`](/home-assistant/template-functions/last/)，你可以快速找到任意一组实体中的最小值或最大值。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ [3, 1, 4, 1, 5, 9] | sort | list }}'
type: list
output: "[1, 1, 3, 4, 5, 9]"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
sort(
    value: list,
    reverse: bool = False,
    case_sensitive: bool = False,
    attribute: str | None = None,
) -> list
```

### 函数参数

可以为该过滤器提供以下参数。

{% function_parameters %}
value:
  description: >
    要排序的列表。
  required: true
  type: list
reverse:
  description: >
    如果为 `true`，则按降序排序。默认为 `false`。
  required: false
  default: "false"
  type: boolean
case_sensitive:
  description: >
    如果为 `true`，大写字母排在 小写字母之前。默认为 `false`，即大写和小写被视为相同。
  required: false
  default: "false"
  type: boolean
attribute:
  description: >
    按每个项目的该属性而不是项目本身进行排序。对于按特定属性对对象列表排序非常有用。
  required: false
  type: string
{% endfunction_parameters %}

## 按降序排序

使用 `reverse=true` 可以从高到低排序。

{% example %}
template: '{{ [3, 1, 4, 1, 5, 9] | sort(reverse=true) | list }}'
type: list
output: "[9, 5, 4, 3, 1, 1]"
{% endexample %}

## 按属性排序

按特定属性对对象列表进行排序。这在处理实体状态对象时尤其强大。

{% example %}
template: |
  {{
    expand("sensor.temperature_sensors")
    | sort(attribute="state")
    | map(attribute="entity_id")
    | list
  }}
title: 按状态值对传感器排序
type: list
output: |
  ["sensor.bedroom_temp", "sensor.living_room_temp",
   "sensor.kitchen_temp"]
{% endexample %}

## 值得了解的信息

- 默认排序不区分大小写。如需精确按大小写排序，请传入 `case_sensitive=true`。
- 对实体状态列表排序时按字符串的字母顺序进行，因此 `"9"` 会排在 `"10"` 之后。如果需要按数值排序，请先将值转换为数字。
- 混合类型（字符串和数字混在一起）会引发错误。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 找到最亮的灯

按亮度降序对灯具排序并获取第一个。

{% example %}
template: |
  {{
    expand("light.home_lights")
    | selectattr("state", "eq", "on")
    | sort(attribute="attributes.brightness", reverse=true)
    | map(attribute="entity_id")
    | first
  }}
type: string
output: "light.living_room"
{% endexample %}

### 按友好名称对实体进行字母顺序排序

按友好名称属性对一组实体进行排序以便显示。

{% example %}
template: |
  {% for entity in expand("light.home_lights")
    | sort(attribute="name") %}
    {{ entity.name }}: {{ entity.state }}
  {% endfor %}
type: string
output: |
  Bedroom light: off
  Kitchen light: on
  Living room light: on
{% endexample %}

### 获取最冷和最热的温度

将 `sort` 与 [`first`](/home-assistant/template-functions/first/) 和 [`last`](/home-assistant/template-functions/last/) 结合使用，可以找到两个极端值。

{% example %}
template: |
  {% set sensors = expand("sensor.temperature_sensors")
     | sort(attribute="state") %}
  Coldest: {{ sensors | first | attr("entity_id") }}
  Warmest: {{ sensors | last | attr("entity_id") }}
type: string
output: |
  Coldest: sensor.bedroom_temperature
  Warmest: sensor.kitchen_temperature
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
