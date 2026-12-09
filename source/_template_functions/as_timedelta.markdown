---
title: "解析持续时间字符串：as_timedelta"
function_name: "as_timedelta"
description: "将 ISO 8601 持续时间字符串解析为 timedelta 对象。"
available_as:
  - function
  - filter
category: datetime
return_type: timedelta
limited: true
since: "2021.12"
related_functions:
  - timedelta
  - timedelta_string
  - now
  - as_datetime
  - as_timestamp
---

`as_timedelta` 模板函数解析 ISO 8601 持续时间字符串并返回一个 Python timedelta 对象。给它一个类似 "PT1H30M"（1 小时 30 分钟）或 "P2DT6H"（2 天 6 小时）的字符串，它会返回一个可用于时间计算的 timedelta。

某些 {% term integrations %} 和外部服务以 ISO 8601 格式提供持续时间。要在计算中使用这些值，例如将持续时间加到当前时间，或比较某项操作将花费多长时间，你需要先将它们转换为 timedelta 对象。`as_timedelta` 会为你完成此操作。如果你需要从数值（天、小时、分钟）创建 timedelta，而不是解析字符串，请改用 [`timedelta`](/home-assistant/template-functions/timedelta/)。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ as_timedelta("PT1H30M") }}'
type: timedelta
output: "1:30:00"

---
filter: '{{ "PT1H30M" | as_timedelta }}'
type: timedelta
output: "1:30:00"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
as_timedelta(
    value: str,
) -> timedelta | None
```

### 函数参数

以下参数可提供给此函数。

{% function_parameters %}
value:
  description: >
    要解析的 ISO 8601 持续时间字符串。常见格式包括 "PT1H"（1 小时）、"PT30M"（30 分钟）、"P1D"（1 天）和 "P2DT6H30M"（2 天 6 小时 30 分钟）。如果无法解析该字符串，则返回 `None`。
  required: true
  type: string
{% endfunction_parameters %}

## ISO 8601 持续时间格式

ISO 8601 持续时间格式使用 `P` 作为前缀，后跟日期组成部分，并使用 `T` 分隔时间组成部分：

- `P1D` - 1 天
- `PT1H` - 1 小时
- `PT30M` - 30 分钟
- `PT45S` - 45 秒
- `P2DT6H30M` - 2 天 6 小时 30 分钟

{% example %}
template: '{{ as_timedelta("P2DT6H30M") }}'
type: timedelta
output: "2 days, 6:30:00"
{% endexample %}

## 注意事项

- 当字符串无法解析时返回 `None`，因此在执行算术运算前要防范数据缺失。
- 仅接受 ISO 8601 持续时间格式。像 `"1h30m"` 这样的普通字符串将无法使用。对于数值输入，请使用 [`timedelta`](/home-assistant/template-functions/timedelta/)。
- 不支持年和月组成部分（`T` 之前的 `Y`、`M`），因为它们在秒中的长度不固定。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 将持续时间加到当前时间

通过将传感器提供的持续时间加到 [`now`](/home-assistant/template-functions/now/) 来计算事件何时结束。

{% example %}
template: '{{ now() + as_timedelta("PT2H30M") }}'
type: datetime
output: "2024-03-15 17:00:00.123456+01:00"
{% endexample %}

### 从持续时间获取总秒数

将 ISO 8601 持续时间字符串转换为总秒数，以便用于数值比较。

{% example %}
template: '{{ as_timedelta("PT1H30M").total_seconds() | int }}'
type: integer
output: "5400"
{% endexample %}

### 检查剩余持续时间是否较短

通过将持续时间与阈值进行比较，判断计时器或倒计时是否即将结束。

{% example %}
template: |
  {{
    as_timedelta(states("sensor.washer_remaining"))
    < as_timedelta("PT10M")
  }}
type: boolean
output: "true"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
