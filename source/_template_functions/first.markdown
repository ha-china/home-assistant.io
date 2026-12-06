---
title: "Get first item: first"
function_name: "first"
description: "Returns the first item of a list or the first character of a string."
available_as:
  - filter
category: collection
return_type: any
limited: true
since: "0.7"
related_functions:
  - last
  - sort
  - select
---
`first` 过滤器返回列表的第一项或字符串的第一个字符。它提供了一种简洁易读的方式来访问序列的开头。

它通常用于过滤器链的末尾，在对 {% term entities %} 列表进行排序、筛选或其他缩小范围的操作之后，选取最上面的结果。例如，在按数值对温度 {% term sensors %} 排序后，可以使用 `first` 获取最冷的读数。在按状态筛选灯之后，使用 `first` 获取第一个匹配项。在处理实体集合时，它是最常用的过滤器之一。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ [10, 20, 30] | first }}'
type: integer
output: "10"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
first(
    value: list,
) -> Any
```

### 函数参数

可以向此过滤器提供以下参数。

{% function_parameters %}
value:
  description: >
    要从中获取第一项的列表或字符串。必须是非空序列。
  required: true
  type: any
{% endfunction_parameters %}

## 值得了解

- 如果序列为空，则结果未定义。它会显示为空，并且模板编辑器会显示警告。如果模板进一步使用该结果，例如在 `(items | first).name` 中，则会报错。如果可能为空，请与 [`| default(value)`](/template-functions/default/) 链式使用。
- 适用于任何序列，包括字符串（返回第一个字符）和生成器。
- `first` 不会排序。它按接收到的顺序返回第一项。例如，[`expand`](/template-functions/expand/) 的结果并未排序，因此如果顺序很重要，请先添加 [`| sort(attribute="entity_id")`](/template-functions/sort/)。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 获取温度最低的实体

状态是文本，因此直接对状态排序会把 `"9"` 排在 `"21"` 之后。为了按温度排序，本示例将每个温度（作为数字）与其实体 ID 配对。然后对这些配对进行排序，并选取第一个（即最低的）。没有数字的传感器（例如不可用的传感器）将被排除。如果没有传感器具有数字，模板将不返回任何内容。

{% example %}
template: |
  {% set sensors = expand("sensor.temperature_sensors")
    | selectattr("state", "is_number") | list %}
  {% if sensors %}
  {{
    zip(
      sensors | map(attribute="state") | map("float"),
      sensors | map(attribute="entity_id")
    )
    | sort
    | first
    | last
  }}
  {% endif %}
type: string
output: "sensor.bedroom_temperature"
{% endexample %}

### 获取第一个处于开启状态的灯

查找当前开启的第一个灯。

{% example %}
template: |
  {{
    expand("light.home_lights")
    | selectattr("state", "eq", "on")
    | map(attribute="entity_id")
    | first
  }}
type: string
output: "light.kitchen"
{% endexample %}

### 字符串的第一个字符

`first` 过滤器也适用于字符串，会返回第一个字符。

{% example %}
template: '{{ "Hello" | first }}'
type: string
output: "H"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
