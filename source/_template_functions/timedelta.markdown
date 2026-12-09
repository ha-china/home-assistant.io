---
title: "创建时间长度：timedelta"
function_name: "timedelta"
description: "根据数值时间组件创建 timedelta 对象。"
available_as:
  - function
category: datetime
return_type: timedelta
limited: true
since: "0.7"
related_functions:
  - as_timedelta
  - timedelta_string
  - now
  - utcnow
  - today_at
  - as_datetime
---

`timedelta` 模板函数根据天数、小时、分钟和秒等数值创建 timedelta 对象。这会生成一个时长，你可以将其与 {% term datetime %} 对象相加或相减，以计算未来或过去的时间。

每当你需要将时间偏移特定数量时，`timedelta` 就是表达该数量的方式。例如，你可能想检查传感器在过去 10 分钟内是否发生了变化、计算 2 小时后是什么时间，或者判断某个事件是否发生在 3 天之前。你可以先创建一个具有所需时长的 timedelta，然后将其与 [`now`](/home-assistant/template-functions/now/) 这样的 datetime 相加或相减。如果你需要从 ISO 8601 字符串而不是数值解析时长，请使用 [`as_timedelta`](/home-assistant/template-functions/as_timedelta/)。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ timedelta(hours=2, minutes=30) }}'
type: timedelta
output: "2:30:00"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
timedelta(
    days: float = 0,
    seconds: float = 0,
    microseconds: float = 0,
    milliseconds: float = 0,
    minutes: float = 0,
    hours: float = 0,
    weeks: float = 0,
) -> timedelta
```

### 函数参数

以下参数可以提供给此函数。所有参数都是可选的，默认值为 0。你可以组合多个参数来创建任意时长。

{% function_parameters %}
days:
  description: 天数。
  required: false
  default: "0"
  type: float
seconds:
  description: 秒数。
  required: false
  default: "0"
  type: float
microseconds:
  description: 微秒数。
  required: false
  default: "0"
  type: float
milliseconds:
  description: 毫秒数。
  required: false
  default: "0"
  type: float
minutes:
  description: 分钟数。
  required: false
  default: "0"
  type: float
hours:
  description: 小时数。
  required: false
  default: "0"
  type: float
weeks:
  description: 周数。
  required: false
  default: "0"
  type: float
{% endfunction_parameters %}

## 值得了解

- 所有参数都仅限关键字参数。应调用为 `timedelta(hours=2)`，而不是 `timedelta(2)`。
- 数值可以为负数，也可以超出其通常的范围。`timedelta(hours=36)` 和 `timedelta(days=1, hours=12)` 产生相同的时长。
- 没有 `months` 或 `years` 参数。可以用 `days=30` 表示大约一个月，或者通过直接调整 `now()` 的组件来计算未来日期。

## 时长的加减

最常见的用法是将 timedelta 与 [`now`](/home-assistant/template-functions/now/) 相加或相减，以计算过去或未来的时间。

{% example %}
template: '{{ now() - timedelta(hours=1) }}'
type: datetime
output: "2024-03-15 13:30:00.123456+01:00"
{% endexample %}

{% example %}
template: '{{ now() + timedelta(days=7) }}'
type: datetime
output: "2024-03-22 14:30:00.123456+01:00"
{% endexample %}

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 检查某物最近是否发生变化

判断传感器在过去 10 分钟内是否改变了 {% term state %}。

{% example %}
template: |
  {{
    now() - states.binary_sensor.motion.last_changed
    < timedelta(minutes=10)
  }}
type: boolean
output: "true"
{% endexample %}

### 检查某事是否已逾期

判断一株植物上次浇水是否已超过 3 天。

{% example %}
template: |
  {{
    now() - states.sensor.plant_last_watered.last_changed
    > timedelta(days=3)
  }}
type: boolean
output: "false"
{% endexample %}

### 计算用于显示的未来时间

显示 45 分钟后是什么时间，并格式化以便用于通知。

{% example %}
template: '{{ (now() + timedelta(minutes=45)).strftime("%H:%M") }}'
type: string
output: "15:15"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
