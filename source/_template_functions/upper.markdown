---
title: "转换为大写：upper"
function_name: "upper"
description: "将字符串中的所有字符转换为大写。"
available_as:
  - filter
category: strings
return_type: string
limited: true
since: "0.7"
related_functions:
  - lower
  - capitalize
  - title
---

`upper` 过滤器将字符串中的所有字符转换为大写。
当您需要以全大写形式显示文本以示强调，或者为了比较目的规范化文本时，这非常有用。例如，您可能希望在仪表盘上以大写形式显示状态消息，或者在将某个值与已知常量进行比较之前将其转换为大写。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ "hello world" | upper }}'
type: string
output: HELLO WORLD
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
upper(
    value: str,
) -> str
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
value:
  description: >
    要转换为大写的字符串。
  required: true
  type: string
{% endfunction_parameters %}

## 了解更多

- 数字和标点符号等非字母字符将原样保留。
- 要进行不区分大小写的比较，请对两侧使用相同的过滤器（[`upper`](/home-assistant/template-functions/upper/) 或 [`lower`](/home-assistant/template-functions/lower/)）进行转换，而不要混用。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 以大写形式显示状态标签

以全大写形式显示传感器状态，以获得醒目的展示效果。

{% example %}
template: '{{ states("sensor.alarm_status") | upper }}'
type: string
output: ARMED
{% endexample %}

### 规范化文本以便比较

转换为大写以确保不区分大小写的匹配。

{% example %}
template: |
  {% if states("sensor.mode") | upper == "AUTO" %}
    System is in automatic mode
  {% endif %}
type: string
output: "System is in automatic mode"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
