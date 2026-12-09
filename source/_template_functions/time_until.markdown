---
title: "人类可读的剩余时间：time_until"
function_name: "time_until"
description: "返回一个人类可读的字符串，描述距离某个日期时间还剩多少时间。"
available_as:
  - function
  - filter
category: datetime
return_type: string
limited: false
since: "2024.11"
related_functions:
  - time_since
  - timedelta_string
  - now
  - as_datetime
  - today_at
---

`time_until` 模板函数返回一个人类可读的字符串，描述距离未来某个 {% term datetime %}（日期时间）还剩多少时间。给它一个未来的日期时间，它会返回类似"3 hours"或"2 days 6 hours"的结果，而不是原始的秒数。

当你想以自然的格式显示倒计时或剩余时间时，这非常有用。例如，显示距离下一个闹钟响起还有多久、为快递显示"45 分钟后送达"，或报告计时器上还剩多少时间。该函数只适用于未来的日期时间。对于过去的日期时间，请改用 [`time_since`](/home-assistant/template-functions/time_since/)。你可以使用可选的 precision 参数来控制详细程度，该参数决定包含多少个时间组成部分（年、月、日、小时、分钟、秒）。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ time_until(as_datetime(states("sensor.next_alarm"))) }}'
type: string
output: "6 hours"

---
filter: '{{ as_datetime(states("sensor.next_alarm")) | time_until }}'
type: string
output: "6 hours"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
time_until(
    value: datetime,
    precision: int = 1,
) -> str
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
value:
  description: >
    一个表示未来某个时间点的日期时间对象。该函数计算现在与此日期时间之间的剩余时间。
  required: true
  type: datetime
precision:
  description: >
    输出中包含的时间组成部分的数量。precision 为 1 时可能返回"6 hours"，而 precision 为 2 时可能返回"6 hours 15 minutes"。precision 越高，细节越多。使用 0 可包含所有非零的时间组成部分。
  required: false
  default: "1"
  type: integer
{% endfunction_parameters %}

## 控制精度

默认情况下，`time_until` 只返回最大的时间组成部分。提高 precision 可以包含更多细节。

{% example %}
template: '{{ time_until(as_datetime(states("sensor.next_alarm")), 1) }}'
type: string
output: "6 hours"
{% endexample %}

{% example %}
template: '{{ time_until(as_datetime(states("sensor.next_alarm")), 3) }}'
type: string
output: "6 hours 15 minutes 30 seconds"
{% endexample %}

## 需要了解的事项

- 只适用于未来的日期时间。过去的日期时间会原样返回，不会报错。对于过去的日期时间，请改用 [`time_since`](/home-assistant/template-functions/time_since/)。
- 显示的最后一个单位会四舍五入到最接近的整数。所有其他单位都会被截断。例如，2 小时 45 分钟在 precision 为 1 时会得到 `"3 hours"`。
- 由于这种舍入，结果不会进位到下一个单位。例如，59 分 40 秒会得到 `"60 minutes"`，而不是 `"1 hour"`。
- 为零的单位会被跳过，不计入 precision。例如，2 小时 15 秒在 precision 为 2 时会得到 `"2 hours 15 seconds"`。
- 短于半秒的时长会返回 `"0 seconds"`。
- 如果输入不是日期时间，则会原样返回。这包括 `none`，即 [`as_datetime`](/home-assistant/template-functions/as_datetime/) 对 `unknown` 等状态返回的值。
- 接受没有时区的日期时间。它们会被视为你的本地时间。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 显示距离下一个闹钟的时间

在仪表盘上显示距离下一个闹钟的倒计时。

{% example %}
template: |
  {{ "Alarm in " ~ time_until(as_datetime(states("sensor.next_alarm"))) }}
type: string
output: "Alarm in 6 hours"
{% endexample %}

### 距离计划事件的倒计时

以更多细节显示距离日历事件开始还有多久。

{% example %}
template: |
  {% set event_time = as_datetime(states("sensor.next_appointment")) %}
  Starts in {{ time_until(event_time, 2) }}
type: string
output: "Starts in 2 hours 30 minutes"
{% endexample %}

### 在自动化条件中使用剩余时间

仅当计划事件距离现在不到 1 小时时，才运行 {% term automation %}（自动化）的其余部分。`time_until` 返回文本，因此无法将其结果与时长进行比较。相反，应从事件时间中减去 [`now`](/home-assistant/template-functions/now/)，并将结果与 [`timedelta`](/home-assistant/template-functions/timedelta/) 进行比较。

{% example %}
automation: |
  condition:
    - condition: template
      value_template: >
        {{
          as_datetime(states("sensor.next_event")) - now()
          < timedelta(hours=1)
        }}
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
