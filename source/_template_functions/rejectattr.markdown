---
title: "按属性测试移除条目：rejectattr"
function_name: "rejectattr"
description: "过滤一个列表，移除指定属性通过测试的条目。selectattr 的反向操作。"
available_as:
  - filter
category: collection
return_type: iterable
limited: true
since: "0.7"
related_functions:
  - selectattr
  - reject
  - select
  - map
  - expand
---

`rejectattr` 过滤器是 [`selectattr`](/home-assistant/template-functions/selectattr/) 的反向操作。它遍历一个对象列表，并移除其中指定属性通过给定测试的条目，只保留未通过测试的条目。

当你想根据属性排除{% term entities %}而不是选择它们时，这非常有用。例如，你可能想从列表中移除所有不可用的实体、排除处于关闭状态的实体，或过滤掉具有特定设备类别的传感器。它为编写带有否定条件的 [`selectattr`](/home-assistant/template-functions/selectattr/) 提供了一种更简洁、更易读的替代方案。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: |
  {{ expand("light.home_lights")
    | rejectattr("state", "eq", "off")
    | map(attribute="entity_id")
    | list
  }}
type: list
output: '["light.kitchen", "light.living_room"]'
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
rejectattr(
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
    要过滤的对象列表。
  required: true
  type: list
attribute:
  description: >
    要在每个条目上测试的属性。支持使用点号表示法访问嵌套属性（例如，`attributes.device_class`）。
  required: true
  type: string
args:
  description: >
    测试名称和可选参数。如果只提供了属性（没有测试），则当属性为真值时移除该条目。常见的测试包括 [`eq`](/home-assistant/template-functions/eq/)、[`ne`](/home-assistant/template-functions/ne/)、[`gt`](/home-assistant/template-functions/gt/)、[`lt`](/home-assistant/template-functions/lt/)、[`contains`](/home-assistant/template-functions/contains/) 和 `in`。
  required: false
  type: string
{% endfunction_parameters %}

## 按真值移除

当未指定测试时，如果属性值为真值，则移除该条目。

{% example %}
template: |
  {{
    expand("light.home_lights")
    | rejectattr("attributes.brightness")
    | map(attribute="entity_id")
    | list
  }}
title: 未设置亮度值的灯
type: list
output: '["light.hall", "light.porch"]'
{% endexample %}

## 需要知道

- 返回的是一个可迭代对象（iterable），而不是列表。在与 [`length`](/home-assistant/template-functions/length/)、[`first`](/home-assistant/template-functions/first/) 一起使用或循环两次之前，请先添加 [`| list`](/home-assistant/template-functions/list/)。
- 不指定测试时，当属性为真值则移除条目。
- 对状态字符串进行数值比较时，除非先进行转换，否则会按字母顺序比较。作为字符串，`"9"` 大于 `"10"`。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 排除不可用的实体

在处理之前移除不可用或未知的实体。

{% example %}
template: |
  {{
    expand("sensor.home_sensors")
    | rejectattr("state", "in", ["unavailable", "unknown"])
    | map(attribute="entity_id")
    | list
  }}
title: 仅可用的传感器
type: list
output: '["sensor.temperature", "sensor.humidity", "sensor.pressure"]'
{% endexample %}

### 移除处于关闭状态的实体

只保留不处于 "off" 状态的实体。

{% example %}
template: |
  {{
    expand("light.home_lights")
    | rejectattr("state", "eq", "off")
    | map(attribute="name")
    | join(", ")
  }}
type: string
output: "Kitchen light, Living room light"
{% endexample %}

### 排除特定的设备类别

从集合中移除特定设备类别的传感器。

{% example %}
template: |
  {{
    expand("sensor.home_sensors")
    | rejectattr("attributes.device_class", "eq", "battery")
    | map(attribute="entity_id")
    | list
  }}
title: 除电池传感器外的所有传感器
type: list
output: '["sensor.temperature", "sensor.humidity", "sensor.pressure"]'
{% endexample %}

### 将 rejectattr 与 selectattr 链式使用

组合这两个过滤器，以精确控制包含哪些实体。

{% example %}
template: |
  {{
    expand("sensor.home_sensors")
    | rejectattr("state", "in", ["unavailable", "unknown"])
    | selectattr("attributes.device_class", "eq", "temperature")
    | map(attribute="state")
    | map("float")
    | average
    | round(1)
  }}
title: 排除不可用传感器后的平均温度
type: float
output: "21.2"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
