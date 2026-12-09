---
title: "当前本地日期和时间：now"
function_name: "now"
description: "返回您所在本地时区的当前日期和时间。"
available_as:
  - function
category: datetime
return_type: datetime
limited: false
since: "0.7"
related_functions:
  - utcnow
  - today_at
  - as_timestamp
  - time_since
---

`now` 模板函数返回您所在本地时区的当前日期和时间。它为您提供一个完整的日期和时间对象，可用于做出决策、格式化显示或计算时间差。

许多 {% term automations %} 和 {% term templates %} 需要知道现在是什么时间。您可能想在早上和晚上发送不同的问候语，只在日落后打开灯光，在触发工作例程前检查是否为工作日，或者显示某件事发生在多久之前。`now()` 是实现所有这些功能的起点。通过返回结果，您可以获取当前的小时、分钟、日、月、星期几等信息。在模板中使用 `now()` 还会使模板在每分钟开始时重新求值，因此与时间相关的值会自动保持最新。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ now() }}'
type: datetime
output: "2024-03-15 14:30:00.123456+01:00"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
now() -> datetime
```

## 处理返回结果

`now()` 返回一个 {% term datetime %} 对象。您可以访问各个组成部分并格式化输出：

{% example %}
template: |
  The time is {{ now().hour }}:{{ now().minute }}
  Today is day {{ now().day }} of month {{ now().month }}
type: string
output: |
  The time is 14:30
  Today is day 15 of month 3
{% endexample %}

### 使用 strftime 进行格式化

您可以使用 Python 的 `strftime` 方法以任意方式格式化日期和时间。

{% example %}
template: '{{ now().strftime("%H:%M") }}'
type: string
output: "14:30"
{% endexample %}

{% example %}
template: '{{ now().strftime("%A, %B %d") }}'
type: string
output: "Friday, March 15"
{% endexample %}

## 需要了解的事项

- 使用 `now()` 的模板每分钟重新求值一次，而不是持续进行。条件中的秒级精度不会立即响应。
- 返回的 datetime 带有时区信息，并使用 Home Assistant 中配置的时区。当您需要 UTC 时，请使用 [`utcnow()`](/home-assistant/template-functions/utcnow/)。
- `weekday()` 返回 0 表示周一，到 6 表示周日，而不是从 1 开始。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 检查是否为工作日

在 {% term condition %} 中使用此功能，使 {% term automations %} 仅在工作日运行。`weekday()` 方法返回 0 表示周一，到 6 表示周日。

{% example %}
template: '{{ now().weekday() < 5 }}'
type: boolean
output: "true"
{% endexample %}

### 仅在特定时间段内运行

将 {% term automation %} 限制为仅在白天时段运行。

{% example %}
automation: |
  condition:
    - condition: template
      value_template: >
        {{ 8 <= now().hour < 22 }}
{% endexample %}

### 计算自某个事件以来经过的秒数

了解自前门 {% term state %} 上次变化以来已经过去了多少秒。可用于检查某件事是否最近发生过。

{% example %}
template: |
  {{
    (now() - states.binary_sensor.front_door.last_changed)
    .total_seconds() | int
  }}
type: integer
output: "3847"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
