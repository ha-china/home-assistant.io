---
title: "将文本截断到指定长度：truncate"
function_name: "truncate"
description: "将字符串截断到给定长度，如果字符串被缩短则追加省略号。"
available_as:
  - filter
category: strings
return_type: string
limited: true
since: "0.7"
related_functions:
  - wordwrap
  - trim
---

`truncate` 过滤器将字符串缩短到指定的最大长度，如果字符串被截断，则追加一个结尾标记（默认为 `...`）。默认情况下，它会尽量在单词边界处断开，以免单词被切成两半。
当您需要限制文本长度以便在通知、仪表盘卡片或其他空间有限的场景中显示时，这非常有用。例如，提供长描述或错误信息的 {% term sensor %}（传感器）可以被截断到可管理的长度，以免超出显示范围。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ "This is a very long string that should be truncated" | truncate(20) }}'
type: string
output: "This is a very..."
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
truncate(
    value: str,
    length: int = 255,
    killwords: bool = False,
    end: str = "...",
    leeway: int = 5,
) -> str
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
value:
  description: >
    要截断的字符串。
  required: true
  type: string
length:
  description: >
    输出字符串的最大长度，包括结尾标记。默认为 `255`。
  required: false
  default: "255"
  type: integer
killwords:
  description: >
    如果为 `true`，单词可能会在精确长度处被切成两半。如果为 `false`（默认值），字符串会在长度限制之前的最后一个单词边界处截断。
  required: false
  default: "false"
  type: boolean
end:
  description: >
    文本被截断时追加的字符串。默认为 `...`。
  required: false
  default: '"..."'
  type: string
leeway:
  description: >
    如果字符串仅比长度限制长出这么多字符，则不会被截断。默认为 `5`。
  required: false
  default: "5"
  type: integer
{% endfunction_parameters %}

## 在精确长度处截断

将 `killwords` 设置为 `true`，即可在精确的字符位置截断，即使该位置位于单词中间。

{% example %}
template: '{{ "Hello beautiful world" | truncate(12, true) }}'
title: 在精确长度处截断
type: string
output: "Hello bea..."
{% endexample %}

## 自定义结尾标记

使用不同的结尾标记代替默认的省略号。

{% example %}
template: |
  {{ "A very long status message here" | truncate(20, end=" [more]") }}
title: 自定义结尾标记
type: string
output: "A very long [more]"
{% endexample %}

## 需要知道的事项

- `length` 限制包含结尾标记。使用默认的 `...` 截断到 20 个字符时，您将得到 17 个字符的文本加上三个点的结尾。
- 距离限制在 `leeway` 个字符以内的字符串将原样返回。如果您希望每次都严格截断，请设置 `leeway=0`。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 缩短通知消息

截断较长的传感器消息，使其适合移动通知显示。

{% example %}
template: '{{ states("sensor.error_log") | truncate(80) }}'
type: string
output: |
  Connection timed out while attempting to reach the remote server.
  Please check...
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
