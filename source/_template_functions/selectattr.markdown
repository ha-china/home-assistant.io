---
title: "按属性筛选条目的测试：selectattr"
function_name: "selectattr"
description: "筛选列表，仅保留指定属性通过测试的条目。"
available_as:
  - filter
category: collection
return_type: iterable
limited: true
since: "0.7"
related_functions:
  - rejectattr
  - select
  - reject
  - map
  - expand
---

`selectattr` 过滤器遍历对象列表，仅保留指定属性通过给定测试的条目。它是 [`select`](/home-assistant/template-functions/select/) 的基于属性的对应版本：[`select`](/home-assistant/template-functions/select/) 测试条目本身，而 `selectattr` 测试每个条目的属性。

这是 Home Assistant 模板中最常用的过滤器之一。它是筛选 [`expand`](/home-assistant/template-functions/expand/) 返回的 {% term entity %} 状态对象的主要方式。你可以筛选已开启的灯、超过阈值的传感器、特定区域中的设备，或根据属性匹配任意条件的实体。它非常灵活，出现在绝大多数处理实体集合的模板中。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: |
  {{ expand("light.home_lights")
    | selectattr("state", "eq", "on")
    | map(attribute="entity_id")
    | list
  }}
type: list
output: '["light.kitchen", "light.living_room"]'
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
selectattr(
    value: list,
    attribute: str,
    *args: str,
) -> iterable
```

### 函数参数

以下参数可以提供给此过滤器。

{% function_parameters %}
value:
  description: >
    要筛选的对象列表。
  required: true
  type: list
attribute:
  description: >
    要在每个条目上测试的属性。支持使用点号表示法访问嵌套属性（例如 `attributes.device_class`）。
  required: true
  type: string
args:
  description: >
    测试名称及可选参数。如果仅提供属性（不提供测试），则当属性为真值时保留条目。常用测试包括 [`eq`](/home-assistant/template-functions/eq/)、[`ne`](/home-assistant/template-functions/ne/)、[`gt`](/home-assistant/template-functions/gt/)、[`lt`](/home-assistant/template-functions/lt/)、[`ge`](/home-assistant/template-functions/ge/)、[`le`](/home-assistant/template-functions/le/)、[`contains`](/home-assistant/template-functions/contains/)、[`is_state`](/home-assistant/template-functions/is_state/) 和 `in`。
  required: false
  type: string
{% endfunction_parameters %}

## 按真值筛选

当未指定测试时，如果属性值为真值，则保留条目。

{% example %}
template: |
  {{
    expand("light.home_lights")
    | selectattr("attributes.brightness")
    | map(attribute="entity_id")
    | list
  }}
title: 设置了亮度属性的灯
type: list
output: '["light.kitchen", "light.living_room"]'
{% endexample %}

## 常用测试

### 等于（eq）

{% example %}
template: |
  {{
    expand("light.home_lights")
    | selectattr("state", "eq", "on")
    | map(attribute="name")
    | join(", ")
  }}
title: 已开启的灯的名称
type: string
output: "Kitchen light, Living room light"
{% endexample %}

### 不等于（ne）

{% example %}
template: |
  {{
    expand("sensor.home_sensors")
    | selectattr("state", "ne", "unavailable")
    | map(attribute="entity_id")
    | list
  }}
title: 可用的传感器
type: list
output: '["sensor.temperature", "sensor.humidity", "sensor.pressure"]'
{% endexample %}

### 大于（gt）

{% example %}
template: |
  {{
    expand("sensor.temperature_sensors")
    | selectattr("state", "gt", "22")
    | map(attribute="entity_id")
    | list
  }}
title: 高于 22 的传感器
type: list
output: '["sensor.kitchen_temp"]'
{% endexample %}

## 注意事项

- 返回的是可迭代对象，而不是列表。在与 [`length`](/home-assistant/template-functions/length/)、[`first`](/home-assistant/template-functions/first/)、[`last`](/home-assistant/template-functions/last/) 一起使用或循环两次之前，请先添加 [`| list`](/home-assistant/template-functions/list/)。
- 不指定测试名称时，当属性值为真值时保留条目。零、空字符串和 `None` 被视为假值。
- 数值比较默认按字母顺序比较状态字符串，除非先进行转换。作为字符串，`"9"` 大于 `"10"`。请在比较前应用 `| map(attribute='state') | map('float')`，或使用能即时转换的测试进行筛选。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 统计特定区域中已开启的灯

按状态筛选实体并统计结果数量。

{% example %}
template: |
  {{
    expand("light.home_lights")
    | selectattr("state", "eq", "on")
    | list
    | length
  }}
type: integer
output: "3"
{% endexample %}

### 按设备类别筛选

使用点号表示法按嵌套属性（如设备类别）进行筛选。

{% example %}
template: |
  {{
    expand("sensor.home_sensors")
    | selectattr("attributes.device_class", "eq", "temperature")
    | map(attribute="entity_id")
    | list
  }}
type: list
output: |
  ["sensor.bedroom_temp", "sensor.kitchen_temp",
   "sensor.living_room_temp"]
{% endexample %}

### 查找状态包含子字符串的实体

使用 [`contains`](/home-assistant/template-functions/contains/) 测试来匹配部分状态值。

{% example %}
template: |
  {{
    expand("media_player.speakers")
    | selectattr("state", "contains", "play")
    | map(attribute="name")
    | join(", ")
  }}
type: string
output: "Living room speaker, Bedroom speaker"
{% endexample %}

### 链式使用多个 selectattr 过滤器

按顺序应用多个过滤器以缩小结果范围。

{% example %}
template: |
  {{
    expand("light.home_lights")
    | selectattr("state", "eq", "on")
    | selectattr("attributes.brightness", "gt", 100)
    | map(attribute="name")
    | join(", ")
  }}
title: 已开启且明亮的灯
type: string
output: "Kitchen light, Living room light"
{% endexample %}

### 筛选不可用的实体

查找不可用（unavailable）或未知（unknown）的实体。

{% example %}
template: |
  {{
    expand("sensor.home_sensors")
    | selectattr("state", "in", ["unavailable", "unknown"])
    | map(attribute="entity_id")
    | list
  }}
title: 需要关注的传感器
type: list
output: '["sensor.outdoor_temp", "sensor.garage_humidity"]'
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
