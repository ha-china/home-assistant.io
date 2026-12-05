---
title: "按行宽换行文本：wordwrap"
function_name: "wordwrap"
description: "通过插入换行符，将文本按给定的行宽进行换行。"
available_as:
  - filter
category: strings
return_type: string
limited: true
since: "0.7"
related_functions:
  - truncate
  - indent
  - wordcount
---

`wordwrap` 过滤器会在字符串中插入换行符，使每一行的长度不超过指定的宽度。默认情况下，它会在单词边界处换行，因此单词不会被拆分。
当您需要为不会自动换行的场景（例如固定宽度的通知模板或文本显示屏）格式化长文本时，这非常有用。例如，您可以将一条较长的状态消息换行到特定宽度，用于纯文本通知。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ "The quick brown fox jumps over the lazy dog" | wordwrap(20) }}'
type: string
output: "The quick brown fox\njumps over the lazy\ndog"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
wordwrap(
    value: str,
    width: int = 79,
    break_long_words: bool = True,
    break_on_hyphens: bool = True,
    wrapstring: str | None = None,
) -> str
```

### 函数参数

以下参数可以提供给此函数。

{% function_parameters %}
value:
  description: >
    要换行的字符串。
  required: true
  type: string
width:
  description: >
    每行的最大字符数。默认为 `79`。
  required: false
  default: "79"
  type: integer
break_long_words:
  description: >
    如果为 `true`，超过宽度的单词将被拆分。如果为 `false`，长单词将保持完整，可能会超出宽度。默认为 `true`。
  required: false
  default: "true"
  type: boolean
break_on_hyphens:
  description: >
    如果为 `true`，可以在复合词中的连字符处换行。默认为 `true`。
  required: false
  default: "true"
  type: boolean
wrapstring:
  description: >
    用于换行的字符串。默认为换行符。
  required: false
  type: string
{% endfunction_parameters %}

## 使用自定义换行字符串

在 HTML 上下文中换行时，请使用 HTML `<br>` 标签代替换行符。

{% example %}
template: |
  {{
    "A long message that needs wrapping for HTML display"
    | wordwrap(25, wrapstring="<br>")
  }}
title: Wrap with HTML line breaks
type: string
output: "A long message that needs<br>wrapping for HTML<br>display"
{% endexample %}

## 了解更多

- 输入中已有的换行符会被保留，并被视为段落分隔。
- 当 `break_long_words` 设置为 `false` 时，超过宽度的单词会单独完整地保留在一行中，可能会超出目标宽度。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 为文本显示屏格式化通知

对消息进行换行，使其适应固定宽度的显示屏。

{% example %}
template: |
  {{ states("sensor.daily_summary") | wordwrap(40) }}
type: string
output: |-
  Today was sunny with a high of 28
  degrees. Expected to cool down
  overnight.
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
