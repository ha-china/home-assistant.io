---
title: "Test if timedelta: timedelta"
function_name: "timedelta"
description: "测试某个值是否为 timedelta。"
available_as:
  - test
category: type
return_type: boolean
limited: true
since: "2026.12"
related_functions:
  - timedelta
  - as_timedelta
  - timedelta_string
  - typeof
---

`timedelta` 测试用于检查某个值是否为 timedelta 对象，即一段持续时间，例如 1 小时 30 分钟。对于 timedelta 对象，它返回 `true`；对于其他所有内容，包括像 `"PT10M"` 这样的 ISO 8601 持续时间字符串以及秒数，它都返回 `false`。

当某个值可能是一段持续时间，也可能是其他内容时，这个测试就很有用，例如 [`as_timedelta`](/home-assistant/template-functions/as_timedelta/) 的结果——它对无效输入会返回 `None`。先检查类型可以让你在进行持续时间运算或格式化时避免模板错误。

{% include template_functions/usage.md %}

{% template_function_usage %}
test: |
  {% if timedelta(hours=1) is timedelta %}
    It is a timedelta
  {% endif %}
type: string
output: "It is a timedelta"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
timedelta(
    value: Any,
) -> bool
```

### 函数参数

此测试可以接受以下参数。

{% function_parameters %}
value:
  description: >
    要测试的值。如果该值是 timedelta，则返回 `true`。
  required: true
  type: any
{% endfunction_parameters %}

## 良好实践

- 只有真正的 timedelta 对象才能通过测试。像 `"PT10M"` 这样的字符串、数字以及日期时间都不能。
- 要转换 ISO 8601 持续时间字符串，请先使用 [`as_timedelta`](/home-assistant/template-functions/as_timedelta/)。
- 两个日期时间相减会得到一个 timedelta。
- 不带 `is` 的 `timedelta()` 是用于创建持续时间的函数。参见 [`timedelta`](/home-assistant/template-functions/timedelta/)。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 将持续时间与其他值区分开

检查某个值是否为 timedelta。

{% example %}
template: |
  {{ timedelta(hours=1) is timedelta }}
  {{ "PT10M" is timedelta }}
  {{ as_timedelta("PT10M") is timedelta }}
  {{ now() is timedelta }}
type: boolean
output: |
  true
  false
  true
  false
{% endexample %}

### 在格式化持续时间之前进行防护

`as_timedelta` 对无效输入会返回 `None`，因此请先检查类型。

{% example %}
template: |
  {% set duration = as_timedelta("PT90M") %}
  {% if duration is timedelta %}
    {{ duration | timedelta_string(precision=2) }}
  {% endif %}
type: string
output: "1 hour 30 minutes"
{% endexample %}

### 统计混合列表中的持续时间数量

{% example %}
template: |
  {{ [timedelta(hours=1), "PT10M", 5] | select("timedelta") | list | count }}
type: integer
output: 1
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
