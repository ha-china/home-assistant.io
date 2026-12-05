---
title: "缩进文本：indent"
function_name: "indent"
description: "按给定的空格数缩进文本，并可为第一行和空行提供选项。"
available_as:
  - filter
category: strings
return_type: string
limited: true
since: "0.7"
related_functions:
  - center
  - wordwrap
---

`indent` 过滤器会在字符串中每一行的开头添加指定数量的空格，或你选择的文本。默认情况下，第一行和空行不会被缩进，但你可以通过 `first` 和 `blank` 参数更改此行为。
这在构建需要正确格式化的多行文本输出时非常有用。例如，你可能想在通知中缩进一段 YAML 数据、格式化一组 {% term entity %} 状态以便于阅读显示，或者在更大的多行消息中对齐文本。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ "line 1\nline 2\nline 3" | indent(4) }}'
type: string
output: "line 1\n    line 2\n    line 3"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
indent(
    value: str,
    width: int | str = 4,
    first: bool = False,
    blank: bool = False,
) -> str
```

### 函数参数

可以向此函数提供以下参数。

{% function_parameters %}
value:
  description: >
    要缩进的字符串。每一行（可选择排除第一行和空行）都将以指定数量的空格作为前缀。
  required: true
  type: string
width:
  description: >
    要在每个缩进行开头添加的空格数量。你也可以传入用作缩进的文本，例如 `"\t"` 表示制表符，或 `"> "` 表示引用符号。默认为 `4`。
  required: false
  default: "4"
  type: [integer, string]
first:
  description: >
    是否也缩进第一行。默认为 `false`。
  required: false
  default: "false"
  type: boolean
blank:
  description: >
    是否缩进空行。默认为 `false`。
  required: false
  default: "false"
  type: boolean
{% endfunction_parameters %}

## 同时缩进第一行

将 `first` 设置为 `true`，即可同时缩进第一行。

{% example %}
template: '{{ "line 1\nline 2" | indent(2, first=true) }}'
title: 缩进包括第一行在内的所有行
type: string
output: "  line 1\n  line 2"
{% endexample %}

## 须知

- 默认情况下第一行不会被缩进。传入 `first=true` 可将其与其余行一起缩进。
- 默认情况下空行也会被跳过。传入 `blank=true` 可同时填充它们。
- 宽度为数字时表示相应数量的空格。若要使用制表符或其他字符缩进，请将它们作为文本传入，例如 `indent("\t")`。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 格式化多行通知正文

在通知消息中缩进一段状态信息。

{% example %}
template: |
  Home status:
  {{ "Temperature: 22°C\nHumidity: 65%\nPressure: 1013 hPa" | indent(4) }}
type: string
output: |
  Home status:
  Temperature: 22°C
      Humidity: 65%
      Pressure: 1013 hPa
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
