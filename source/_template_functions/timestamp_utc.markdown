---
title: "将时间戳格式化为 UTC 时间：timestamp_utc"
function_name: "timestamp_utc"
description: "将 UNIX 时间戳格式化为 UTC 日期时间字符串。"
available_as:
  - filter
category: datetime
return_type: string
limited: true
since: "0.7"
related_functions:
  - timestamp_local
  - timestamp_custom
  - as_timestamp
  - utcnow
---

`timestamp_utc` 过滤器将 UNIX 时间戳格式化为 UTC（协调世界时）的日期时间字符串。它以标准的类 ISO 格式返回日期和时间，不进行任何本地时区转换。

当您需要以 UTC 显示或记录时间、与期望 UTC 的外部服务共享时间戳，或者在不同时区之间无歧义地比较时间时，这非常有用。如果您想要本地时间的表示方式，请使用 [`timestamp_local`](/home-assistant/template-functions/timestamp_local/)。如果需要自定义格式，请使用 [`timestamp_custom`](/home-assistant/template-functions/timestamp_custom/) 并将 `local` 参数设置为 `false`。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ 1710510600 | timestamp_utc }}'
type: string
output: "2024-03-15T13:50:00+00:00"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
value | timestamp_utc(
    default: Any,
) -> str | Any
```

### 函数参数

以下参数可以提供给此过滤器。

{% function_parameters %}
default:
  description: >
    当格式化失败时返回的值，例如 `"unknown"`。如果您省略 `default` 且格式化失败，`timestamp_utc` 会引发错误并导致模板失败。
  required: false
  type: any
{% endfunction_parameters %}

## 使用默认值

如果输入可能不是有效的时间戳，请提供默认值以避免错误。`float(none)` 会将无效文本转换为 `none`，因此会使用默认值。

{% example %}
template: '{{ "invalid" | float(none) | timestamp_utc(default="unknown") }}'
type: string
output: "unknown"
{% endexample %}

## 需要知道的事项

- 输入必须是 UNIX 时间戳（秒数）。请先将日期时间对象通过 [`as_timestamp`](/home-assistant/template-functions/as_timestamp/) 转换。
- 结果是字符串，而不是日期时间对象。
- 输入必须是数字，而不是文本。诸如 `"1700000000"` 这样的数字字符串也会失败。请先使用 [`float`](/home-assistant/template-functions/float/) 或 [`int`](/home-assistant/template-functions/int/) 转换状态。
- 如果没有 `default`，当输入不是数字时，过滤器会引发错误。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 以 UTC 显示传感器时间戳

将实体的最后更改时间戳转换为 UTC 日期时间字符串。

{% example %}
template: |
  {{ as_timestamp(states.sensor.temperature.last_changed) | timestamp_utc }}
type: string
output: "2024-03-15T13:30:00+00:00"
{% endexample %}

### 比较本地时间和 UTC 表示

以本地和 UTC 两种格式显示相同的时间戳以查看差异。此示例使用 UTC+1 时区。

{% example %}
template: |
  {% set ts = as_timestamp(now()) %}
  Local: {{ ts | timestamp_local }}
  UTC: {{ ts | timestamp_utc }}
type: string
output: |
  Local: 2024-03-15T14:30:00+01:00
  UTC: 2024-03-15T13:30:00+00:00
{% endexample %}

### 以 UTC 记录事件时间

在 {% term automations %} 中使用 UTC 时间戳，以确保无论时区如何都能进行一致的日志记录。

{% example %}
action: |
  action:
    - action: notify.log
      data:
        message: >
          Event occurred at
          {{ as_timestamp(now()) | timestamp_utc }}
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
