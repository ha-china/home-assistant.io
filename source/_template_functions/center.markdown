---
title: "在字段中居中文本：center"
function_name: "center"
description: "将字符串在给定宽度的字段中居中，并用空格填充。"
available_as:
  - filter
category: strings
return_type: string
limited: true
since: "0.7"
related_functions:
  - indent
  - truncate
---

`center` 过滤器通过在字符串两侧填充空格，将字符串居中于指定宽度的字段中。如果字符串的长度已经超过给定宽度，则原样返回。
当你需要为固定宽度显示对齐文本，或构建格式化文本输出时，这会很有用。例如，你可能希望在通知中居中显示标题，或为期望固定字符数的显示格式化文本。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ "hello" | center(20) }}'
type: string
output: "       hello        "
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
center(
    value: str,
    width: int = 80,
) -> str
```

### 函数参数

可以向此函数提供以下参数。

{% function_parameters %}
value:
  description: >
    要在字段中居中的字符串。
  required: true
  type: string
width:
  description: >
    字段的总宽度。字符串两侧会用空格填充以填满此宽度。默认为 `80`。
  required: false
  default: "80"
  type: integer
{% endfunction_parameters %}

## 须知

- 默认宽度为 80 个字符，而不是输入字符串的长度。
- 如果字符串长度已经等于或大于宽度，则原样返回，不进行填充或截断。
- 当剩余空间为奇数时，会在右侧额外添加一个空格。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 在格式化文本中居中标题

在用于通知的格式化文本块中创建居中的标题。

{% example %}
template: '{{ "hello" | center(20) }}'
type: string
output: '       hello        '
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
