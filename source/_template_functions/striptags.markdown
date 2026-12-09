---
title: "去除 HTML 标签：striptags"
function_name: "striptags"
description: "从字符串中移除所有 HTML/XML 标签，仅保留文本内容。"
available_as:
  - filter
category: strings
return_type: string
limited: true
since: "0.7"
related_functions:
  - escape
  - replace
  - trim
---

`striptags` 过滤器会从字符串中移除所有 HTML 和 XML 标签，仅保留纯文本内容。它还会规范化空白字符，将多个空格合并为一个，并去除结果首尾的空白。
当您从{% term sensor %}或外部来源收到 HTML 格式的内容，而只需要纯文本时，这非常有用。例如，某些天气服务或 RSS 订阅源的{% term sensors %}提供的描述中包含 HTML 标记，您可能希望在通知或仪表盘卡片中显示内容之前先去除这些标签。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ "<p>Hello <b>World</b></p>" | striptags }}'
type: string
output: Hello World
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
striptags(
    value: str,
) -> str
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
value:
  description: >
    需要移除所有 HTML/XML 标签的字符串。结果中的空白字符会被规范化。
  required: true
  type: string
{% endfunction_parameters %}

## 背景知识

- 空白字符会被规范化：连续的空格、制表符和换行符会被合并为单个空格，并去除结果首尾的空白。
- 只移除标签。像 `&amp;` 或 `&nbsp;` 这样的 HTML 实体会保持原样。如果需要解码它们，请结合 [`replace`](/home-assistant/template-functions/replace/) 使用。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 从 HTML 传感器中提取纯文本

从提供格式化内容的传感器中去除 HTML。

{% example %}
template: '{{ states.sensor.news_headline.attributes.description | striptags }}'
type: string
output: "Breaking news: severe weather warning issued for the area."
{% endexample %}

### 清理用于通知的 HTML 内容

在将消息作为纯文本通知发送之前，移除其中的 HTML 标签。

{% example %}
template: |
  {{
    "<h1>Alert</h1><p>Motion detected in the <em>backyard</em>.</p>"
    | striptags
  }}
type: string
output: "Alert Motion detected in the backyard."
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
