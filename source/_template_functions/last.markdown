---
title: "获取最后一项：last"
function_name: "last"
description: "返回列表的最后一项或字符串的最后一个字符。"
available_as:
  - filter
category: collection
return_type: any
limited: true
since: "0.7"
related_functions:
  - first
  - sort
  - select
---

`last` 过滤器返回列表的最后一项或字符串的最后一个字符。它提供了一种简洁、易读的方式来访问序列的末尾。

这通常用于从排序或过滤后的列表中获取最终结果。例如，在按状态值对 {% term sensors %} 进行排序后，`last` 会给出最高的读数。在过滤最近事件列表后，`last` 会给出最近的一条。它与 [`first`](/home-assistant/template-functions/first/) 自然搭配，可以访问序列的两端。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ [10, 20, 30] | last }}'
type: integer
output: "30"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
last(
    value: list,
) -> Any
```

### 函数参数

以下参数可以提供给此过滤器。

{% function_parameters %}
value:
  description: >
    要从中获取最后一项的列表或字符串。必须是非空序列。
  required: true
  type: any
{% endfunction_parameters %}

## 注意事项

- 如果序列为空，结果为未定义。它会显示为空，并且模板编辑器会显示警告。如果模板进一步使用该结果，例如在 `(items | last).name` 中，你会得到一个错误。可以与 [`| default(value)`](/home-assistant/template-functions/default/) 链接使用以提供回退值。
- 像 [`select`](/home-assistant/template-functions/select/) 和 [`map`](/home-assistant/template-functions/map/) 这样的过滤器返回的是生成器。`last` 无法从末尾读取生成器，因此会导致错误。请在 `last` 之前添加 [`| list`](/home-assistant/template-functions/list/)。
- 数字会导致错误。字符串则返回其最后一个字符。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 获取最高温度

保留状态为数字的温度传感器的状态，进行转换，按升序排序，然后选取最后一个（最高的）。

{% example %}
template: |
  {{
    expand("sensor.temperature_sensors")
    | map(attribute="state")
    | select("is_number")
    | map("float")
    | sort
    | last
  }}
type: float
output: "23.5"
{% endexample %}

### 获取最近更改的实体

按实体的最后更改时间排序，并选取最后一个。

{% example %}
template: |
  {{
    expand("light.home_lights")
    | sort(attribute="last_changed")
    | map(attribute="entity_id")
    | list
    | last
  }}
type: string
output: "light.bedroom"
{% endexample %}

### 字符串的最后一个字符

`last` 过滤器也适用于字符串，返回最后一个字符。

{% example %}
template: '{{ "Hello" | last }}'
type: string
output: "o"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
