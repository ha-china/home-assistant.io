---
title: "转换为日期时间：as_datetime"
function_name: "as_datetime"
description: "将字符串或时间戳转换为日期时间对象。"
available_as:
  - function
  - filter
category: datetime
return_type: datetime
limited: true
since: "2021.12"
related_functions:
  - as_timestamp
  - datetime
  - as_local
  - as_timedelta
  - strptime
  - now
---

`as_datetime` 模板函数将日期/时间字符串或 UNIX 时间戳转换为 {% term datetime %} 对象。给它一个 ISO 8601 格式的字符串（如 "2024-03-15T14:30:00"）或一个数值时间戳，它会返回一个可在模板中使用的正确日期时间。

许多 {% term sensors %} 和 {% term integrations %} 会将日期和时间以纯文本字符串或 UNIX 时间戳的形式提供。要将这些值与 [`now`](/home-assistant/template-functions/now/) 比较、计算时间差或格式化以便显示，你需要先将它们转换为日期时间对象。`as_datetime` 会为你处理此转换。它接受 ISO 8601 格式的字符串（Home Assistant 中最常见的格式）以及数值型 UNIX 时间戳。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ as_datetime("2024-03-15T14:30:00+01:00") }}'
type: datetime
output: "2024-03-15 14:30:00+01:00"

---
filter: '{{ "2024-03-15T14:30:00+01:00" | as_datetime }}'
type: datetime
output: "2024-03-15 14:30:00+01:00"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
as_datetime(
    value: str | int | float,
    default: Any,
) -> datetime | Any
```

### 函数参数

以下参数可提供给此函数。

{% function_parameters %}
value:
  description: >
    要转换为日期时间的值。可以是 ISO 8601 格式的字符串或数值型 UNIX 时间戳。
  required: true
  type: [string, float]
default:
  description: >
    转换失败时要返回的值，例如 `"unknown"`。如果省略 `default` 且输入为无效文本，`as_datetime` 会返回 `None`。对于其他无效输入，`as_datetime` 会引发错误，模板会失败。
  required: false
  type: any
{% endfunction_parameters %}

## 从 UNIX 时间戳转换

你也可以将数值型 UNIX 时间戳（自 1970 年 1 月 1 日以来的秒数）转换为日期时间对象。

{% example %}
template: '{{ as_datetime(1710510600) }}'
type: datetime
output: "2024-03-15 13:50:00+00:00"
{% endexample %}

## 使用默认值

如果输入字符串可能无效，请提供一个默认值以替代 `None`。

{% example %}
template: '{{ as_datetime("not a date", default="unknown") }}'
type: string
output: "unknown"
{% endexample %}

## 须知

- 不带时区的字符串会生成不带时区的日期时间。要将其与 [`now`](/home-assistant/template-functions/now/) 比较，请添加 `| as_local` 将其视为本地时间。带偏移量或 `Z` 后缀的字符串会保留其时区。
- UNIX 时间戳按 UTC 解释，因此如果需要本地时间，请与 [`as_local`](/home-assistant/template-functions/as_local/) 串联。
- 未提供默认值时，无效文本会返回 `None`。其他无效输入（例如列表）会引发错误。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 将传感器值转换为日期时间

许多传感器将日期存储为字符串。将其转换为日期时间对象以进行比较或计算。

{% example %}
template: '{{ as_datetime(states("sensor.next_appointment")) }}'
type: datetime
output: "2024-03-15 14:30:00+01:00"
{% endexample %}

### 计算距离未来事件的时间

转换来自传感器的日期字符串，并计算距离该事件还有多少小时。

{% example %}
template: |
  {% set event = as_datetime(states("sensor.next_appointment")) %}
  {{ ((event - now()).total_seconds() / 3600) | round(1) }}
type: float
output: "3.5"
{% endexample %}

### 与 as_local 串联

通过将 `as_datetime` 与 [`as_local`](/home-assistant/template-functions/as_local/) 串联，将 UTC 日期时间字符串转换为你的本地时区。

{% example %}
template: '{{ as_datetime("2024-03-15T13:30:00+00:00") | as_local }}'
type: datetime
output: "2024-03-15 14:30:00+01:00"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
