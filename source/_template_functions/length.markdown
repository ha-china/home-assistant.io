---
title: "获取集合的长度：length"
function_name: "length"
description: "返回列表中的项数、字符串中的字符数或字典中的键数。也可以使用 count。"
available_as:
  - filter
aliases:
  - count
category: collection
return_type: integer
limited: true
since: "0.7"
related_functions:
  - first
  - last
  - select
---

`length` 过滤器返回集合中的项数。对于列表，它返回元素的数量。对于字符串，它返回字符的数量。对于字典，它返回键的数量。它也可以通过别名 `count` 使用。

这是处理{% term entity %}集合时最常用的过滤器之一。您会经常用它来统计有多少盏灯处于开启状态、有多少扇门是打开的、有多少个{% term sensors %}超过阈值，或者某个特定区域中有多少个{% term devices %}。它通常出现在过滤器链的末尾，位于 [`select`](/home-assistant/template-functions/select/)、[`selectattr`](/home-assistant/template-functions/selectattr/) 或 [`expand`](/home-assistant/template-functions/expand/) 之后。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ [1, 2, 3, 4, 5] | length }}'
type: integer
output: "5"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
length(
    value: Sized,
) -> int
```

### 函数参数

以下参数可以提供给此过滤器。

{% function_parameters %}
value:
  description: >
    要测量的列表、字符串或字典。任何支持 `len()` 的对象都可以接受。
  required: true
  type: any
{% endfunction_parameters %}

## count 别名

`count` 过滤器是 `length` 的别名。它们的行为完全相同。

{% example %}
template: '{{ ["a", "b", "c"] | count }}'
type: integer
output: "3"
{% endexample %}

## 注意事项

- 无法直接对生成器进行计数。请先在 [`select`](/home-assistant/template-functions/select/)、[`map`](/home-assistant/template-functions/map/) 或 [`selectattr`](/home-assistant/template-functions/selectattr/) 之后添加 [`| list`](/home-assistant/template-functions/list/)。
- 对于字符串，它统计的是字符数，而不是单词数或字节数。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 统计有多少盏灯处于开启状态

统计当前处于 "on" 状态的灯的数量。

{% example %}
template: |
  {{
    expand("light.home_lights")
    | selectattr("state", "eq", "on")
    | list
    | length
  }}
type: integer
output: "5"
{% endexample %}

### 统计打开的门

统计有多少个门传感器报告 "on"（打开）状态。

{% example %}
template: |
  {{
    expand("binary_sensor.door_sensors")
    | selectattr("state", "eq", "on")
    | list
    | count
  }}
type: integer
output: "2"
{% endexample %}

### 获取实体（entity）的属性数量

统计某个特定实体拥有多少个属性。

{% example %}
template: '{{ states.sensor.weather.attributes | length }}'
type: integer
output: "8"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
