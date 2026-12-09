---
title: "将时间戳格式化为本地时间：timestamp_local"
function_name: "timestamp_local"
description: "将 UNIX 时间戳格式化为本地日期时间字符串。"
available_as:
  - filter
category: datetime
return_type: string
limited: true
since: "0.7"
related_functions:
  - timestamp_utc
  - timestamp_custom
  - as_timestamp
  - as_local
---

`timestamp_local` 过滤器将 UNIX 时间戳格式化为本地时区的日期时间字符串。它以标准的类 ISO 格式返回日期和时间，并自动从 UTC 转换为 Home Assistant 中配置的时区。

这是一种无需指定格式字符串即可将 UNIX 时间戳转换为可读的本地日期和时间的快捷方式。如果需要自定义格式，请改用 [`timestamp_custom`](/home-assistant/template-functions/timestamp_custom/)。如果需要 UTC 表示形式，请使用 [`timestamp_utc`](/home-assistant/template-functions/timestamp_utc/)。此过滤器对于显示以 UNIX 时间戳形式提供时间的传感器属性或 API 响应特别有用。

{% include template_functions/usage.md %}

示例使用的时区为 UTC+1。

{% template_function_usage %}
filter: '{{ 1710510600 | timestamp_local }}'
type: string
output: "2024-03-15T14:50:00+01:00"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
value | timestamp_local(
    default: Any,
) -> str | Any
```

### 函数参数

以下参数可以提供给此过滤器。

{% function_parameters %}
default:
  description: >
    格式化失败时返回的值，例如 `"unknown"`。如果省略 `default` 且格式化失败，`timestamp_local` 将引发错误，模板也会失败。
  required: false
  type: any
{% endfunction_parameters %}

## 使用默认值

如果输入可能不是有效的时间戳，请提供默认值以避免错误。`float(none)` 会将无效文本转换为 `none`，因此会使用默认值。

{% example %}
template: '{{ "invalid" | float(none) | timestamp_local(default="unknown") }}'
type: string
output: "unknown"
{% endexample %}

## 需要了解的内容

- 输入必须是 UNIX 时间戳（秒数）。请先将日期时间对象通过 [`as_timestamp`](/home-assistant/template-functions/as_timestamp/) 转换。
- 结果是字符串，而不是日期时间对象。要进行日期时间运算，请改用 [`as_local`](/home-assistant/template-functions/as_local/)。
- 输入必须是数字，而不是文本。诸如 `"1700000000"` 之类的数字字符串也会失败。请先使用 [`float`](/home-assistant/template-functions/float/) 或 [`int`](/home-assistant/template-functions/int/) 转换状态。
- 如果没有 `default`，当输入不是数字时，过滤器会引发错误。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 显示传感器的最后变更时间

将实体的最后变更时间戳转换为可读的本地时间字符串。

{% example %}
template: |
  {{ as_timestamp(states.sensor.temperature.last_changed) | timestamp_local }}
type: string
output: "2024-03-15T14:30:00+01:00"
{% endexample %}

### 将当前时间显示为格式化字符串

将当前 UNIX 时间戳转换为本地日期时间字符串。

{% example %}
template: '{{ as_timestamp(now()) | timestamp_local }}'
type: string
output: "2024-03-15T14:30:00+01:00"
{% endexample %}

### 在通知中使用

在 {% term notification %} 消息中包含格式化的本地时间戳。

{% example %}
action: |
  action:
    - action: notify.mobile
      data:
        message: >
          Motion detected at
          {{
            as_timestamp(states.binary_sensor.motion.last_changed)
            | timestamp_local
          }}
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
