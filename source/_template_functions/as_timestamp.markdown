---
title: "转换为 UNIX 时间戳：as_timestamp"
function_name: "as_timestamp"
description: "将日期时间对象或字符串转换为 UNIX 时间戳。"
available_as:
  - function
  - filter
category: datetime
return_type: float
limited: true
since: "0.7"
related_functions:
  - as_datetime
  - now
  - utcnow
  - timestamp_custom
  - timestamp_local
  - timestamp_utc
---

`as_timestamp` 模板函数会将 {% term datetime %} 对象或日期/时间字符串转换为 UNIX 时间戳。结果是一个浮点数，表示自 1970 年 1 月 1 日（UNIX 纪元）以来经过的秒数。

当你需要对日期和时间进行算术运算时，UNIX 时间戳很有用，因为它们是普通数字，可以相加、相减和比较。例如，你可以将两个时间戳相减，以求出两个事件之间相隔的秒数，或者加上若干秒来求出未来的时间。许多外部服务和 API 也期望使用这种格式的时间戳。你可以使用 [`timestamp_custom`](/home-assistant/template-functions/timestamp_custom/)、[`timestamp_local`](/home-assistant/template-functions/timestamp_local/) 或 [`as_datetime`](/home-assistant/template-functions/as_datetime/) 将结果转换回可读的日期。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ as_timestamp("2024-03-15T14:50:00+01:00") }}'
type: float
output: "1710510600.0"

---
filter: '{{ "2024-03-15T14:50:00+01:00" | as_timestamp }}'
type: float
output: "1710510600.0"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
as_timestamp(
    value: datetime | str,
    default: Any,
) -> float | Any
```

### 函数参数

以下参数可提供给此函数。

{% function_parameters %}
value:
  description: >
    要转换的日期时间对象或日期/时间字符串。字符串必须采用可识别的日期/时间格式（例如 ISO 8601）。
  required: true
  type: [string, datetime]
default:
  description: >
    转换失败时要返回的值，例如 `0`。如果省略 `default` 且转换失败，`as_timestamp` 会引发错误，模板会失败。
  required: false
  type: any
{% endfunction_parameters %}

## 转换当前时间

你可以转换 [`now`](/home-assistant/template-functions/now/) 或 [`utcnow`](/home-assistant/template-functions/utcnow/) 来获取当前 UNIX 时间戳。

{% example %}
template: '{{ as_timestamp(now()) }}'
type: float
output: "1710510600.0"
{% endexample %}

## 使用默认值

如果输入可能无效，请提供默认值以避免错误。

{% example %}
template: '{{ as_timestamp("not a date", default=0) }}'
type: float
output: "0"
{% endexample %}

## 注意事项

- 结果是表示秒数的 UNIX 时间戳（浮点数），而不是毫秒。
- 如果没有默认值，无法解析的字符串会引发错误。
- 两个时间戳相减会得到一个以秒为单位的持续时间，可以直接与数值阈值进行比较。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 实体上次更改后的秒数

计算自传感器的 {% term state %} 上次更改以来已经过去了多少秒。

{% example %}
template: |
  {{
    (as_timestamp(now())
     - as_timestamp(states.binary_sensor.front_door.last_changed))
    | int
  }}
type: integer
output: "3847"
{% endexample %}

### 检查某事是否在过去 5 分钟内发生

判断前门是否在过去 300 秒内打开过。

{% example %}
template: |
  {{
    (as_timestamp(now())
     - as_timestamp(states.binary_sensor.front_door.last_changed))
    < 300
  }}
type: boolean
output: "true"
{% endexample %}

### 格式化时间戳以供显示

将日期时间字符串转换为 UNIX 时间戳，然后使用 [`timestamp_custom`](/home-assistant/template-functions/timestamp_custom/) 对其进行格式化。

{% example %}
template: |
  {{
    as_timestamp("2024-03-15T14:30:00+01:00")
    | timestamp_custom("%H:%M")
  }}
type: string
output: "14:30"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
