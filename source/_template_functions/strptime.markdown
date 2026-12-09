---
title: "解析时间字符串：strptime"
function_name: "strptime"
description: "按指定格式将时间字符串解析为 datetime 对象。"
available_as:
  - function
category: datetime
return_type: datetime
limited: true
since: "0.7"
related_functions:
  - as_datetime
  - as_timestamp
  - now
  - timestamp_custom
---

`strptime` 模板函数根据你指定的格式解析日期/时间字符串，并返回一个 {% term datetime %} 对象。给它一个类似 "15/03/2024 14:30" 的字符串，以及与之匹配的格式 "%d/%m/%Y %H:%M"，它就会把文本转换成可以使用的 datetime 对象。

虽然 [`as_datetime`](/home-assistant/template-functions/as_datetime/) 可以自动处理 ISO 8601 格式的字符串，但许多 {% term sensors %} 和外部数据源提供的日期格式并不标准。天气服务可能返回 "March 15, 2024"，日历集成（integration）可能给你 "15/03/2024"，或者自定义传感器可能报告 "2024.03.15 14:30"。`strptime` 让你通过准确告知字符串的结构来解析任何日期格式。格式代码遵循 Python 的 strftime/strptime 约定。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ strptime("15/03/2024 14:30", "%d/%m/%Y %H:%M") }}'
type: datetime
output: "2024-03-15 14:30:00"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
strptime(
    string: str,
    fmt: str,
    default: Any,
) -> datetime | Any
```

### 函数参数

以下参数可以提供给此函数。

{% function_parameters %}
string:
  description: 要解析的日期/时间字符串。
  required: true
  type: string
fmt:
  description: >
    描述日期/时间字符串结构的格式字符串。使用 Python 的 strftime 格式代码，例如 `%Y`（年）、`%m`（月）、`%d`（日）、`%H`（小时）、`%M`（分钟）、`%S`（秒）。
  required: true
  type: string
default:
  description: >
    当文本无法用给定格式解析时返回的值，例如 `"unknown"`。如果省略 `default` 且文本无法解析，`strptime` 会抛出错误，模板将失败。
  required: false
  type: any
{% endfunction_parameters %}

## 常用格式代码

以下是最常用的格式代码及其含义：

- `%Y`：四位年份（例如，`2024`）
- `%m`：补零的月份（例如，`03`）
- `%d`：补零的日期（例如，`15`）
- `%H`：24 小时制的小时（例如，`14`）
- `%M`：分钟（例如，`30`）
- `%S`：秒（例如，`00`）
- `%B`：完整的月份名称（例如，`March`）
- `%A`：完整的星期名称（例如，`Friday`）
- `%I`：12 小时制的小时（例如，`02`）
- `%p`：AM 或 PM

## 使用默认值

如果字符串可能不符合预期的格式，请提供默认值以避免错误。

{% example %}
template: '{{ strptime("invalid", "%Y-%m-%d", default="unknown") }}'
type: string
output: "unknown"
{% endexample %}

## 需要知道的事

- 返回的 datetime 不附带时区，除非格式字符串中包含时区（例如，使用 `%z`）。请将其与另一个无时区的 datetime 比较，或在与 [`now`](/home-assistant/template-functions/now/) 比较之前添加时区。
- 缺失的组成部分默认为其最小值。只解析时间的格式会给你一个 `1900-01-01` 的 datetime。
- 格式字符串必须与输入完全匹配。多余的空格、不同的分隔符或月份名称大小写不匹配都会导致解析失败。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 解析包含月份名称的日期

解析使用完整月份名称的日期字符串。

{% example %}
template: '{{ strptime("March 15, 2024", "%B %d, %Y") }}'
type: datetime
output: "2024-03-15 00:00:00"
{% endexample %}

### 解析 12 小时制时间格式

解析使用 AM/PM 表示法的时间。

{% example %}
template: '{{ strptime("2:30 PM", "%I:%M %p") }}'
type: datetime
output: "1900-01-01 14:30:00"
{% endexample %}

### 解析并与 now 比较

解析来自传感器的日期字符串，并检查它是否已过去。

{% example %}
template: |
  {% set event_date = strptime(states("sensor.next_event"), "%Y-%m-%d %H:%M") %}
  {{ event_date < now().replace(tzinfo=none) }}
type: boolean
output: "false"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
