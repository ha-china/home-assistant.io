---
title: "测试是否为 datetime：datetime"
function_name: "datetime"
description: "测试一个值是否为 datetime。"
available_as:
  - test
category: datetime
return_type: boolean
limited: true
since: "2023.11"
related_functions:
  - as_datetime
  - as_local
  - now
  - typeof
---

`datetime` 测试用于检查一个值是否为 datetime 对象，即包含日期和时间的具体时间点。对于 datetime 对象，它返回 `true`；对于其他所有内容，包括日期时间字符串、UNIX 时间戳和仅含日期的值，它返回 `false`。

许多传感器和属性以纯文本或数字形式提供日期和时间。此测试可让你在比较、计算或使用 [`as_datetime`](https://www.home-assistant.io/template-functions/as_datetime/) 转换某个值之前，检查该值是否已经是 datetime。

{% include template_functions/usage.md %}

{% template_function_usage %}
test: |
  {% if now() is datetime %}
    It is a datetime
  {% endif %}
type: string
output: "It is a datetime"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
datetime(
    value: Any,
) -> bool
```

### 函数参数

以下参数可提供给此测试。

{% function_parameters %}
value:
  description: >
    要测试的值。如果该值是 datetime，则返回 `true`。
  required: true
  type: any
{% endfunction_parameters %}

## 注意事项

- 只有真正的 datetime 对象才能通过。像 `"2024-03-15T14:30:00+01:00"` 这样的字符串、UNIX 时间戳和仅含日期的值都不能通过。
- 带时区和不带时区的 datetime 都能通过。
- 要转换字符串或 UNIX 时间戳，请使用 [`as_datetime`](https://www.home-assistant.io/template-functions/as_datetime/)。对于无效文本，它返回 `None`，而 `None` 无法通过此测试。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 区分 datetime 与其他值

检查一个值是 datetime，而不是字符串或数字。

{% example %}
template: |
  {{ now() is datetime }}
  {{ "2024-03-15T14:30:00+01:00" is datetime }}
  {{ as_datetime("2024-03-15T14:30:00+01:00") is datetime }}
  {{ 1710510600 is datetime }}
type: boolean
output: |
  true
  false
  true
  false
{% endexample %}

### 仅在需要时转换为 datetime

仅当值还不是 datetime 时，才使用 `as_datetime` 转换它。

{% example %}
template: |
  {% set value = "2024-03-15T14:30:00+01:00" %}
  {% set moment = value if value is datetime else as_datetime(value) %}
  {{ moment }}
type: datetime
output: "2024-03-15 14:30:00+01:00"
{% endexample %}

### 检查转换是否成功

`as_datetime` 对无法解析的文本返回 `None`，因此请在使用结果之前先测试它。

{% example %}
template: |
  {% set moment = as_datetime("not a date") %}
  {% if moment is datetime %}
    Year: {{ moment.year }}
  {% else %}
    Not a valid date
  {% endif %}
type: string
output: "Not a valid date"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
