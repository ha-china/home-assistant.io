---
title: "按测试移除条目：reject"
function_name: "reject"
description: "过滤列表，移除通过给定测试的条目。与 select 相反。"
available_as:
  - filter
category: collection
return_type: iterable
limited: true
since: "0.7"
related_functions:
  - select
  - rejectattr
  - selectattr
  - map
---

`reject` 过滤器与 [`select`](/home-assistant/template-functions/select/) 相反。它遍历列表并移除通过给定测试的条目，只保留未通过的条目。

当描述想要排除的内容比描述想要保留的内容更容易时，这非常有用。例如，您可能想从列表中移除所有零值、排除不可用的状态，或过滤掉空字符串。与其编写带有取反条件的复杂 [`select`](/home-assistant/template-functions/select/)，`reject` 让您能够直接、清晰地表达排除逻辑。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ [1, 2, 3, 4, 5] | reject("greaterthan", 3) | list }}'
type: list
output: "[1, 2, 3]"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
reject(
    value: list,
    *args: str,
) -> iterable
```

### 函数参数

以下参数可以提供给此过滤器。

{% function_parameters %}
value:
  description: >
    要过滤的条目列表。
  required: true
  type: list
args:
  description: >
    以字符串形式表示的测试名称，后面可选跟测试的参数。如果未提供测试，则移除为真值（truthy）的条目。常用测试包括 `equalto`、`greaterthan`、`lessthan`、[`string`](/home-assistant/template-functions/string/)、`number`、[`contains`](/home-assistant/template-functions/contains/) 和 [`is_number`](/home-assistant/template-functions/is_number/)。
  required: false
  type: string
{% endfunction_parameters %}

## 按真值排除

当未指定测试时，`reject` 移除为真值（truthy）的条目，只保留假值（falsy）。

{% example %}
template: '{{ [0, 1, "", "hello", none, true] | reject | list }}'
type: list
output: "[0, '', None]"
{% endexample %}

## 排除特定值

{% example %}
template: |
  {{
    ["on", "off", "unavailable", "on", "unknown"]
    | reject("equalto", "unavailable") | list
  }}
title: 移除不可用的状态
type: list
output: "['on', 'off', 'on', 'unknown']"
{% endexample %}

## 需要知道

- 返回的是可迭代对象（iterable），而不是列表。在与 [`length`](/home-assistant/template-functions/length/)、[`first`](/home-assistant/template-functions/first/) 一起使用或循环两次之前，请先添加 [`| list`](/home-assistant/template-functions/list/)。
- 不带测试时，真值条目会被移除。零、空字符串和 `None` 会被保留，因为它们是假值。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 求平均值前移除零值

排除可能使平均值计算产生偏差的零读数。

{% example %}
template: |
  {{
    [21.5, 0, 19.8, 22.3, 0]
    | reject("equalto", 0)
    | list
    | average
    | round(1)
  }}
type: float
output: "21.2"
{% endexample %}

### 排除非数值

在执行计算之前移除不是有效数字的值。

{% example %}
template: |
  {{
    expand("sensor.temperature_sensors")
    | map(attribute="state")
    | reject("in", ["unavailable", "unknown"])
    | map("float")
    | list
  }}
type: list
output: "[21.5, 19.8, 22.3]"
{% endexample %}

### 移除空字符串

通过移除空或空白条目来清理列表。

{% example %}
template: |
  {% set items = ["kitchen", "", "bedroom", "", "hall"] %}
  {{ items | reject("equalto", "") | list }}
type: list
output: '["kitchen", "bedroom", "hall"]'
{% endexample %}

### 排除异常值

移除超出合理范围的温度读数。

{% example %}
template: |
  {{
    [21.5, 19.8, -40.0, 22.3, 99.9]
    | reject("greaterthan", 50)
    | reject("lessthan", -20)
    | list
  }}
type: list
output: "[21.5, 19.8, 22.3]"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
