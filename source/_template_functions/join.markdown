---
title: "Join a list into a string: join"
function_name: "join"
description: "Joins a list of values into a single string with a separator between each element."
available_as:
  - filter
category: strings
return_type: string
limited: true
since: "0.7"
related_functions:
  - flatten
  - set
---
`join` 过滤器可将值列表连接为单个字符串，并在每个元素之间放置分隔符。您也可以连接对象列表中某个特定属性的值。
每当您需要将列表项转换为易读的字符串时，这都非常有用。例如，您可能想列出当前处于开启状态的 {% term entities %} 的名称、为通知构建以逗号分隔的摘要，或者连接一列房间名称以便在仪表盘上显示。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ ["living room", "kitchen", "bedroom"] | join(", ") }}'
type: string
output: "living room, kitchen, bedroom"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
join(
    value: list,
    separator: str = "",
    attribute: str | None = None,
) -> str
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
value:
  description: >
    要连接为字符串的值列表。每个元素在连接之前都会先被转换为字符串。
  required: true
  type: list
separator:
  description: >
    放置在各元素之间的字符串。默认为空字符串（无分隔符）。
  required: false
  default: '""'
  type: string
attribute:
  description: >
    如果列表中包含对象，则按该属性进行连接，而不是连接对象本身。
  required: false
  type: string
{% endfunction_parameters %}

## 不使用分隔符进行连接

默认情况下，元素会被直接连接在一起，中间没有任何分隔符。

{% example %}
template: '{{ ["a", "b", "c"] | join }}'
title: 连接字母
type: string
output: abc
{% endexample %}

## 小贴士

- 默认分隔符为空字符串，因此在不提供参数时，各元素会直接连接在一起。
- 每个元素都会自动转换为字符串，因此您可以连接数字、布尔值以及其他类型。
- 每个元素都必须是具体的。由 [`select`](/template-functions/select/) 或 [`selectattr`](/template-functions/selectattr/) 生成的可迭代对象无需转换，但生成器应先转换为具体的列表。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 在通知中列出已开启的灯

构建一个易于阅读的列表，列出当前处于开启状态的灯。

{% example %}
template: |
  {% set lights = ["Living room", "Kitchen", "Porch"] %}
  Lights on: {{ lights | join(", ") }}
type: string
output: "Lights on: Living room, Kitchen, Porch"
{% endexample %}

### 从多个部分构建路径

使用分隔符将各个路径片段连接在一起。

{% example %}
template: '{{ ["home", "user", "config"] | join("/") }}'
type: string
output: home/user/config
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
