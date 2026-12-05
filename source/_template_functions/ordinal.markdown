---
title: "将数字转换为序数词：ordinal"
function_name: "ordinal"
description: "将数字转换为其序数词字符串表示形式（1st、2nd、3rd 等等）。"
available_as:
  - filter
category: strings
return_type: string
limited: true
since: "0.117"
related_functions:
  - slugify
  - urlencode
---

`ordinal` 模板过滤器将数字转换为其序数词字符串表示形式。给它 `1`，它返回 `1st`；给它 `2`，它返回 `2nd`；给它 `3`，它返回 `3rd`，依此类推。它能正确处理 11th、12th 和 13th 这些特殊情况。

这对于创建包含排名或位置的人类可读消息非常有用。例如，你可能想在 {% term notification %} 中显示"这是今天门第 3 次打开"，或者在仪表盘上显示"2nd 层"。任何你希望数字在英文文本中读起来自然的地方，这个过滤器都能处理。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ 1 | ordinal }}'
type: string
output: 1st
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
ordinal(
    value: int | str,
) -> str
```

### 函数参数

以下参数可以提供给此函数。

{% function_parameters %}
value:
  description: >
    要转换为序数词字符串的数字。可以是整数或数字的字符串表示形式。
  required: true
  type: [integer, string]
{% endfunction_parameters %}

## 良好实践

- 仅支持英文后缀。不支持其他语言。
- 以 11、12 和 13 结尾的数字使用 `th`，而不是 `st`、`nd` 或 `rd`。
- 结果包含数字和后缀两部分，例如 `"21st"`，而不仅仅是后缀。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 显示带序数词后缀的计数器

使用计数器辅助元素（helper）显示事件今天发生了多少次，并采用自然流畅的序数词格式。

{% example %}
template: |
  {{
    "This is the " ~ (states("counter.door_opens") | int | ordinal)
    ~ " time the door opened today."
  }}
type: string
output: "This is the 5th time the door opened today."
{% endexample %}

### 以序数词形式显示日期

以友好的格式显示当前日期，并使用序数词形式的日期数字。

{% example %}
template: |
  {{
    "Today is the " ~ (now().day | ordinal)
    ~ " of " ~ now().strftime("%B") ~ "."
  }}
type: string
output: "Today is the 15th of March."
{% endexample %}

### 处理特殊情况

该过滤器能正确处理 11、12 和 13 的英文序数词特殊情况。

{% example %}
template: |
  {{ 11 | ordinal }}, {{ 12 | ordinal }}, {{ 13 | ordinal }},
  {{ 21 | ordinal }}, {{ 22 | ordinal }}, {{ 23 | ordinal }}
type: string
output: "11th, 12th, 13th, 21st, 22nd, 23rd"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
