---
title: "人类可读的时长：timedelta_string"
function_name: "timedelta_string"
description: "返回 timedelta 时长的人类可读字符串表示。"
available_as:
  - function
  - filter
category: datetime
return_type: string
limited: false
since: "2026.10"
related_functions:
  - timedelta
  - as_timedelta
  - time_since
  - time_until
  - relative_time  
---

`timedelta_string` 模板函数将 timedelta 对象转换为人类可读的字符串，例如 "2 hours" 或 "1 day 30 minutes"。与 [`time_since`](/home-assistant/template-functions/time_since/) 和 [`time_until`](/home-assistant/template-functions/time_until/)（它们计算从当前时间到给定日期时间之间的时长）不同，`timedelta_string` 直接作用于已经计算好的 timedelta。当您已经通过减法运算或从传感器获得了时长，只想将其美观地显示出来时，这个函数就非常有用。

负的 timedelta 会使用其绝对值进行格式化。

您可以使用可选的 `precision` 参数控制详细程度，该参数决定包含多少个时间组成部分（年、月、天、小时、分钟、秒）。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ timedelta_string(trigger.to_state.last_changed - trigger.from_state.last_changed) }}'
type: string
output: "15 minutes"

---
filter: '{{ (trigger.to_state.last_changed - trigger.from_state.last_changed) | timedelta_string }}'
type: string
output: "15 minutes"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
timedelta_string(
    value: timedelta,
    precision: int = 1,
) -> str
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
value:
  description: >
    要格式化为人类可读字符串的 timedelta 对象。如果该值不是 timedelta，则原样返回。
  required: true
  type: timedelta
precision:
  description: >
    输出中包含的时间组成部分的数量，取值范围为 1 到 6。精度为 1 时可能返回 "2 hours"，而精度为 2 时可能返回 "2 hours 30 minutes"。使用 0 可包含所有组成部分。精度越高，细节越多。
  required: false
  default: "1"
  type: integer
{% endfunction_parameters %}

## 控制精度

默认情况下，`timedelta_string` 仅返回最大的时间组成部分。提高精度可以包含更多细节。

{% example %}
template: '{{ timedelta_string(timedelta(hours=2, minutes=30), 1) }}'
type: string
output: "3 hours"
{% endexample %}

{% example %}
template: '{{ timedelta_string(timedelta(hours=2, minutes=30), 2) }}'
type: string
output: "2 hours 30 minutes"
{% endexample %}

{% example %}
template: '{{ timedelta_string(timedelta(hours=1, minutes=54, seconds=33), 0) }}'
type: string
output: "1 hour 54 minutes 33 seconds"
{% endexample %}

## 需要了解的信息

- 如果输入不是 timedelta，则原样返回。
- 负的 timedelta 会使用其绝对值进行格式化。
- 短于一秒的时长返回 `"0 seconds"`。
- 如果您想进行相反的操作——显示某个日期时间距今多久，或距离未来某个日期时间还有多久——请改用 [`time_since`](/home-assistant/template-functions/time_since/) 或 [`time_until`](/home-assistant/template-functions/time_until/)。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 显示门已打开多久

在自动化中显示两次状态变化之间经过的时间。

{% example %}
template: |
  {% set open_for = trigger.to_state.last_changed - trigger.from_state.last_changed %}
  Open for {{ timedelta_string(open_for, 2) }}
type: string
output: "Open for 15 minutes 30 seconds"
{% endexample %}

### 格式化来自传感器的时长

一些集成以 ISO 8601 字符串的形式提供时长。解析并显示它们。

{% example %}
template: |
  {% set duration = as_timedelta(states("sensor.runtime")) %}
  Running for {{ timedelta_string(duration) }}
type: string
output: "Running for 3 hours"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
