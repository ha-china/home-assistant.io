---
title: "按测试筛选条目：select"
function_name: "select"
description: "筛选列表，仅保留通过给定测试的条目。"
available_as:
  - filter
category: collection
return_type: iterable
limited: true
since: "0.7"
related_functions:
  - reject
  - selectattr
  - rejectattr
  - map
---

`select` 过滤器遍历一个列表，仅保留通过给定测试的条目。每个条目都会被单独测试，只有测试返回 true 的条目才会包含在结果中。

这是在 Home Assistant 模板中处理值列表时最强大的过滤器之一。你可以用它来筛选数值（仅保留高于某个阈值的值）、筛选字符串（仅保留匹配某个模式的字符串），或应用任何内置测试。它作用于条目本身；若要按每个条目的属性进行筛选，请改用 [`selectattr`](/home-assistant/template-functions/selectattr/)。`select` 过滤器通常与 [`map`](/home-assistant/template-functions/map/) 结合使用，先提取值，再进行筛选。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ [1, 2, 3, 4, 5] | select("greaterthan", 3) | list }}'
type: list
output: "[4, 5]"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
select(
    value: list,
    *args: str,
) -> iterable
```

### 函数参数

可以为该过滤器提供以下参数。

{% function_parameters %}
value:
  description: >
    要筛选的条目列表。
  required: true
  type: list
args:
  description: >
    以字符串形式表示的测试名称，后面可选跟测试的参数。如果未提供测试，则测试条目的真值性。常见测试包括 `equalto`、`greaterthan`、`lessthan`、[`string`](/home-assistant/template-functions/string/)、`number`、[`contains`](/home-assistant/template-functions/contains/)、[`is_state`](/home-assistant/template-functions/is_state/) 和 [`is_number`](/home-assistant/template-functions/is_number/)。
  required: false
  type: string
{% endfunction_parameters %}

## 按真值性筛选

当未指定测试时，`select` 保留为真值（truthy）的条目（即不是 `false`、`0`、`none` 或空值）。

{% example %}
template: '{{ [0, 1, "", "hello", none, true] | select | list }}'
type: list
output: "[1, 'hello', True]"
{% endexample %}

## 常见测试

### 大于 / 小于

{% example %}
template: |
  {{
    [18.5, 21.3, 25.0, 19.8, 22.1]
    | select("greaterthan", 20)
    | list
  }}
title: 高于 20 的温度
type: list
output: "[21.3, 25.0, 22.1]"
{% endexample %}

### 等于

{% example %}
template: |
  {{ ["on", "off", "on", "off", "on"] | select("equalto", "on") | list }}
title: 仅保留 "on" 值
type: list
output: "['on', 'on', 'on']"
{% endexample %}

### 包含

{% example %}
template: |
  {{
    ["sunny", "light rain", "cloudy", "heavy rain"]
    | select("contains", "rain")
    | list
  }}
title: 有雨的天气状况
type: list
output: "['light rain', 'heavy rain']"
{% endexample %}

## 注意事项

- 返回的是一个可迭代对象（iterable），而不是列表。在与 [`length`](/home-assistant/template-functions/length/)、[`first`](/home-assistant/template-functions/first/) 一起使用或进行两次循环之前，请先添加 [`| list`](/home-assistant/template-functions/list/)。
- 未指定测试时，保留真值条目。零、空字符串和 `None` 会被丢弃，因为它们是假值（falsy）。
- 若要按每个条目的属性进行筛选，请改用 [`selectattr`](/home-assistant/template-functions/selectattr/)。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 从传感器数据中筛选数值

提取状态值后，仅保留有效的数字。

{% example %}
template: |
  {{
    expand("sensor.temperature_sensors")
    | map(attribute="state")
    | select("is_number")
    | map("float")
    | list
  }}
type: list
output: "[21.5, 19.8, 22.3]"
{% endexample %}

### 查找高于阈值的温度

提取值，转换为浮点数，并筛选出高于目标值的那些。

{% example %}
template: |
  {{
    expand("sensor.temperature_sensors")
    | map(attribute="state")
    | map("float")
    | select("greaterthan", 21)
    | list
  }}
type: list
output: "[21.5, 22.3]"
{% endexample %}

### 统计匹配条件的值

将 `select` 与 [`list`](/home-assistant/template-functions/list/) 和 [`length`](/home-assistant/template-functions/length/) 结合使用，以统计匹配的条目数量。

{% example %}
template: |
  {{
    expand("binary_sensor.home_doors")
    | map(attribute="state")
    | select("equalto", "on")
    | list
    | length
  }}
title: 打开的门的数量
type: integer
output: "2"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
