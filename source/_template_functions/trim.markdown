---
title: "去除空白字符：trim"
function_name: "trim"
description: "去除字符串开头和结尾的空白字符（或指定字符）。"
available_as:
  - filter
category: strings
return_type: string
limited: true
since: "0.7"
related_functions:
  - replace
  - striptags
---

`trim` 过滤器会去除字符串开头和结尾的空白字符。你也可以选择指定要去除的字符，而不是空白字符。
这在处理 {% term sensor %} 值或其他可能在开头或结尾包含多余空格或不需要字符的数据时非常有用。例如，某些 {% term devices %} 报告的状态带有尾随空格，或者你可能需要在进一步处理值之前去除周围的引号或其他字符。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ "  hello world  " | trim }}'
type: string
output: hello world
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
trim(
    value: str,
    chars: str | None = None,
) -> str
```

### 函数参数

以下参数可以提供给此函数。

{% function_parameters %}
value:
  description: >
    要去除的字符串。开头和结尾的空白字符（或指定字符）将被移除。
  required: true
  type: string
chars:
  description: >
    要从两端去除的字符组成的字符串。如果未提供，则去除空白字符。
  required: false
  type: string
{% endfunction_parameters %}

## 去除特定字符

传入一个由要移除字符组成的字符串，以替代空白字符从两端移除。

{% example %}
template: '{{ "---hello---" | trim("-") }}'
title: 从两端去除短横线
type: string
output: hello
{% endexample %}

## 需要了解的内容

- 只影响字符串的开头和结尾。单词之间的空白字符保持不变。如需清理内部内容，请使用 [`replace`](/home-assistant/template-functions/replace/)。
- 当你传入 `chars` 参数时，该字符串中的每个字符都会被视为待去除的候选字符。`trim("-_")` 会从两端同时移除短横线和下划线。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 清理传感器值

在将传感器状态用于比较之前，去除多余的空白字符。

{% example %}
template: |
  {% set status = states("sensor.status") | trim %}
  {% if status == "ready" %}
    System is ready
  {% endif %}
type: string
output: "System is ready"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
