---
title: "统计文本中的单词数：wordcount"
function_name: "wordcount"
description: "统计字符串中的单词数量。"
available_as:
  - filter
category: strings
return_type: integer
limited: true
since: "0.7"
related_functions:
  - wordwrap
  - truncate
---

`wordcount` 过滤器以空白字符为分隔，统计字符串中的单词数量。
当您需要测量文本内容的长度时，这非常有用。例如，您可能想在发送通知前检查传感器消息是否过长，或者显示通过输入辅助元素（input helper）输入的文本的单词数。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ "The quick brown fox jumps" | wordcount }}'
type: integer
output: "5"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
wordcount(
    value: str,
) -> int
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
value:
  description: >
    要统计单词数的字符串。单词以空白字符分隔。
  required: true
  type: string
{% endfunction_parameters %}

## 背景知识

- 单词是指由空白字符分隔的任意内容。标点符号会保留在其相邻单词上，不会增加计数。
- 空字符串返回 `0`。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 发送前检查消息长度

仅在消息不太长时才发送通知。

{% example %}
template: |
  {% set msg = states("sensor.latest_message") %}
  {% if msg | wordcount <= 50 %}
    {{ msg }}
  {% else %}
    Message too long to display
  {% endif %}
type: string
output: "Front door was opened at 14:30"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
