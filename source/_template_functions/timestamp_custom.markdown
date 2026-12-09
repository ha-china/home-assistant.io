---
title: "使用自定义格式格式化时间戳：timestamp_custom"
function_name: "timestamp_custom"
description: "使用自定义格式将 UNIX 时间戳格式化为字符串。"
available_as:
  - filter
category: datetime
return_type: string
limited: true
since: "0.7"
related_functions:
  - timestamp_local
  - timestamp_utc
  - as_timestamp
  - strptime
---

`timestamp_custom` 过滤器使用您指定的格式模式，将 UNIX 时间戳格式化为人类可读的字符串。给它一个时间戳和一个格式字符串（如 "%H:%M" 或 "%Y-%m-%d"），它就会返回格式化后的日期和时间。

每当您有一个 UNIX 时间戳（自 1970 年 1 月 1 日以来的秒数）并希望以特定格式显示时，这都非常有用。许多{% term sensors %}以属性的形式公开时间戳，外部 API 也经常以 UNIX 时间戳的形式返回时间。使用 `timestamp_custom`，您可以将这些数字转换为您所需格式的可读日期和时间。默认情况下，时间戳会被转换为您所在的本地时区，但您可以将第二个参数设置为 `false` 以保持其为 UTC 时间。

{% include template_functions/usage.md %}

示例使用的时区为 UTC+1。

{% template_function_usage %}
filter: '{{ 1710510600 | timestamp_custom("%H:%M") }}'
type: string
output: "14:50"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
value | timestamp_custom(
    date_format: str = "%Y-%m-%d %H:%M:%S",
    local: bool = True,
    default: Any,
) -> str | Any
```

### 函数参数

以下参数可以提供给此过滤器。

{% function_parameters %}
date_format:
  description: >
    描述所需输出格式的格式字符串。使用 Python 的 strftime 格式代码，例如 `%Y`（年）、`%m`（月）、`%d`（日）、`%H`（小时）、`%M`（分钟）、`%S`（秒）。
  required: false
  default: '"%Y-%m-%d %H:%M:%S"'
  type: string
local:
  description: >
    是否在格式化之前将时间戳转换为本地时区。设置为 `false` 则以 UTC 格式化。
  required: false
  default: "true"
  type: boolean
default:
  description: >
    格式化失败时返回的值，例如 `"unknown"`。如果省略 `default` 且格式化失败，`timestamp_custom` 会引发错误，模板将失败。
  required: false
  type: any
{% endfunction_parameters %}

## 以 UTC 格式化

默认情况下，`timestamp_custom` 会将时间戳转换为您所在的本地时区。将 `false` 作为第二个参数传入，则以 UTC 格式化。

{% example %}
template: '{{ 1710510600 | timestamp_custom("%H:%M", false) }}'
type: string
output: "13:50"
{% endexample %}

## 常用格式模式

以下是一些涵盖您最常用格式的模式：

- `%Y-%m-%d` 生成 `2024-03-15`
- `%H:%M` 生成 `14:30`
- `%H:%M:%S` 生成 `14:30:00`
- `%d/%m/%Y` 生成 `15/03/2024`
- `%A, %B %d` 生成 `Friday, March 15`
- `%I:%M %p` 生成 `02:30 PM`

## 需要了解的事项

- 输入必须是 UNIX 时间戳（秒数）。请先通过 [`as_timestamp`](/home-assistant/template-functions/as_timestamp/) 转换 datetime 对象。
- 默认情况下，时间戳会转换为您 Home Assistant 的时区。将 `false` 作为第二个参数传入，则以 UTC 格式化。
- 输入必须是数字，而不是文本。数字字符串（如 `"1700000000"`) 也会失败。请先使用 [`float`](/home-assistant/template-functions/float/) 或 [`int`](/home-assistant/template-functions/int/) 转换状态。
- 如果没有 `default`，当输入不是数字时，过滤器会引发错误。提供一个默认值可以避免模板在传感器不可用时出错。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 格式化最后更改时间

使用 [`as_timestamp`](/home-assistant/template-functions/as_timestamp/) 将实体的最后更改时间转换为 UNIX 时间戳，然后进行格式化。

{% example %}
template: |
  {{
    as_timestamp(states.sensor.temperature.last_changed)
    | timestamp_custom("%H:%M")
  }}
type: string
output: "14:30"
{% endexample %}

### 显示完整的日期和时间

将时间戳格式化为完整的、人类可读的日期和时间字符串。

{% example %}
template: '{{ as_timestamp(now()) | timestamp_custom("%A, %B %d at %H:%M") }}'
type: string
output: "Friday, March 15 at 14:30"
{% endexample %}

### 使用默认值

如果传感器可能提供无效的时间戳，请使用默认值以避免错误。`float(none)` 会将无效状态转换为 `none`，从而使用默认值。

{% example %}
template: |
  {{
    states("sensor.last_event") | float(none)
    | timestamp_custom("%Y-%m-%d", default="unknown")
  }}
type: string
output: "unknown"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
