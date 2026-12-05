---
title: "转换为标题格式：title"
function_name: "title"
description: "将字符串转换为标题格式，将每个单词的首字母大写。"
available_as:
  - filter
category: strings
return_type: string
limited: true
since: "0.7"
related_functions:
  - capitalize
  - lower
  - upper
---

`title` 过滤器将字符串转换为标题格式，即每个单词的首字母大写，其余字母小写。
当您希望以精致、类似标题的格式呈现文本时，这非常有用。例如，您可能希望为通知或仪表盘显示将房间名称或{% term device %}名称格式化得更美观，把 `living room light` 这样的值转换为 `Living Room Light`。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ "living room light" | title }}'
type: string
output: Living Room Light
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
title(
    value: str,
) -> str
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
value:
  description: >
    要转换为标题格式的字符串。每个单词的首字母将被大写。
  required: true
  type: string
{% endfunction_parameters %}

## 注意事项

- 单词按任意非字母字符拆分，因此像 `"o'brien"` 这样的名称会变成 `"O'Brien"`，而包含数字的值可能会出现意外的大写。
- 每个单词都会被大写，包括像 "of"、"the" 和 "in" 这样的短单词。这与英文标题大小写规范不同。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 格式化实体（entity）名称以便显示

将原始实体名称转换为格式美观的标题，用于通知。

{% example %}
template: '{{ "front door sensor" | title ~ " is active" }}'
type: string
output: "Front Door Sensor is active"
{% endexample %}

### 创建友好的房间名称

格式化房间名称，用于仪表盘卡片标题。

{% example %}
template: '{{ "guest bedroom" | title }}'
type: string
output: Guest Bedroom
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
