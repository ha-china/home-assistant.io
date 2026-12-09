---
title: "人类可读的时间间隔：time_since"
function_name: "time_since"
description: "返回一个人类可读的字符串，描述自某个日期时间以来经过了多少时间。"
available_as:
  - function
  - filter
category: datetime
return_type: string
limited: false
since: "2024.11"
related_functions:
  - time_until
  - timedelta_string
  - relative_time
  - now
  - as_datetime
  - as_timestamp
---

`time_since` 模板函数返回一个人类可读的字符串，描述自给定的 {% term datetime %}（日期时间）以来经过了多少时间。给它一个过去的日期时间，它会返回类似"2 hours"或"3 days 5 hours"的结果，而不是原始的秒数。

当你想以自然、易读的格式显示经过的时间时，这非常有用。例如，在仪表盘上显示"最后在线于 45 分钟前"、显示一扇门已经开了多久，或者报告传感器上次更新是多久以前。该函数仅适用于过去的日期时间。对于未来的日期时间，请改用 [`time_until`](/home-assistant/template-functions/time_until/)。你可以使用可选的 precision 参数来控制详细程度，该参数决定包含多少个时间组成部分（年、月、日、小时、分钟、秒）。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ time_since(states.binary_sensor.front_door.last_changed) }}'
type: string
output: "2 hours"

---
filter: '{{ states.binary_sensor.front_door.last_changed | time_since }}'
type: string
output: "2 hours"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
time_since(
    value: datetime,
    precision: int = 1,
) -> str
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
value:
  description: >
    一个表示过去某个时间点的日期时间对象。该函数计算此日期时间与现在之间经过的时间。
  required: true
  type: datetime
precision:
  description: >
    输出中包含的时间组成部分的数量。precision 为 1 时可能返回"2 hours"，而 precision 为 2 时可能返回"2 hours 30 minutes"。precision 越高，细节越多。使用 0 可包含所有非零的时间组成部分。
  required: false
  default: "1"
  type: integer
{% endfunction_parameters %}

## 控制精度

默认情况下，`time_since` 仅返回最大的时间组成部分。提高 precision 可以包含更多细节。

{% example %}
template: '{{ time_since(states.binary_sensor.front_door.last_changed, 1) }}'
type: string
output: "2 hours"
{% endexample %}

{% example %}
template: '{{ time_since(states.binary_sensor.front_door.last_changed, 3) }}'
type: string
output: "2 hours 15 minutes 10 seconds"
{% endexample %}

## 需要了解的事项

- 仅适用于过去的日期时间。未来的日期时间会原样返回，不会报错。对于未来的日期时间，请改用 [`time_until`](/home-assistant/template-functions/time_until/)。
- 显示的最后一个单位会四舍五入到最接近的整数，其他单位则被截断。例如，2 小时 45 分钟在 precision 为 1 时会得到 `"3 hours"`。
- 由于这种舍入方式，结果不会进位到下一个单位。例如，59 分 40 秒会得到 `"60 minutes"`，而不是 `"1 hour"`。
- 为零的单位会被跳过，且不计入 precision。例如，2 小时 15 秒在 precision 为 2 时会得到 `"2 hours 15 seconds"`。
- 短于半秒的时长会返回 `"0 seconds"`。
- 如果输入不是日期时间，则原样返回。这包括 `none`，即 [`as_datetime`](/home-assistant/template-functions/as_datetime/) 对 `unknown` 等状态返回的值。
- 接受没有时区的日期时间，它们会被视为你的本地时间。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 显示门已经开了多久

在仪表盘上显示门打开后经过的时间。

{% example %}
template: |
  {{
    "Open for "
    ~ time_since(states.binary_sensor.front_door.last_changed)
  }}
type: string
output: "Open for 2 hours"
{% endexample %}

### 在通知中显示详细的经过时间

发送一条 {% term notification %}（通知），其中包含更详细的经过时间分解。

{% example %}
action: |
  action:
    - action: notify.mobile
      data:
        message: >
          The washing machine has been running for
          {{ time_since(states.sensor.washer_start.last_changed, 2) }}.
{% endexample %}

### 显示某人最后在线的时间

为人员追踪器创建一个"最后在线"显示。

{% example %}
template: |
  {{
    "Last seen "
    ~ time_since(states.person.paulus.last_changed) ~ " ago"
  }}
type: string
output: "Last seen 45 minutes ago"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
