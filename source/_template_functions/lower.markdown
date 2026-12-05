---
title: "转换为小写：lower"
function_name: "lower"
description: "将字符串中的所有字符转换为小写。"
available_as:
  - filter
category: strings
return_type: string
limited: true
since: "0.7"
related_functions:
  - upper
  - capitalize
  - title
---

`lower` 过滤器将字符串中的所有字符转换为小写。
当您需要规范化文本以便进行比较或显示时，这非常有用。例如，{% term sensor %}的状态可能是大小写混合的形式，如 `On` 或 `OFF`，转换为小写可以让您一致地对它们进行比较。在将文本用于实体 ID 或其他期望小写值的场景之前，使用它来格式化文本也很方便。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ "Hello WORLD" | lower }}'
type: string
output: hello world
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
lower(
    value: str,
) -> str
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
value:
  description: >
    要转换为小写的字符串。
  required: true
  type: string
{% endfunction_parameters %}

## 背景知识

- Home Assistant 中的实体状态本身已经是小写（例如 `on`、`off`、`heating`），因此该过滤器最适用于属性、用户输入或来自外部来源的文本。
- 数字和标点符号等非字母字符将原样保留。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 规范化状态以便比较

将传感器状态转换为小写，这样无论值的大小写形式如何，比较都能正常进行。

{% example %}
template: |
  {% if states("sensor.status") | lower == "online" %}
    Device is online
  {% else %}
    Device is offline
  {% endif %}
type: string
output: "Device is online"
{% endexample %}

### 格式化显示文本

确保标签始终为小写，以便在仪表盘上呈现整洁的外观。

{% example %}
template: '{{ "MOTION DETECTED" | lower }}'
type: string
output: motion detected
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
