---
title: "处理日期和时间"
description: "在模板中读取、格式化、比较和计算日期与时间。"
related:
  - docs: /template-functions/now/
    title: "`now` 函数"
  - docs: /template-functions/strptime/
    title: "`strptime` 函数"
  - docs: /template-functions/timestamp_custom/
    title: "`timestamp_custom` 过滤器"
  - docs: /template-functions/time_since/
    title: "`time_since` 函数"
  - docs: /template-functions/#datetime
    title: 所有日期和时间函数
  - url: https://docs.python.org/3/library/datetime.html#strftime-and-strptime-format-codes
    title: Python strftime 格式代码
---

在 Home Assistant 模板中，日期和时间无处不在。“门是多久前打开的？”“现在过了日落吗？”“距离下一次垃圾收集还有多少天？”本页将你所需的工具和模式汇集在一处。

如果你只需要当前时刻，请从 `now()` 开始。如果你要转换或格式化，请跳转到[格式化部分](#formatting-with-strftime)。如果你在处理来自传感器的 UNIX 时间戳，请前往[类型转换部分](#converting-between-types)。

## 获取当前时间

### now() 和 utcnow()

[`now()`](/home-assistant/template-functions/now/) 返回你配置的时区中的当前日期和时间。[`utcnow()`](/home-assistant/template-functions/utcnow/) 返回 UTC 时间。

{% example %}
template: |
  Local: {{ now() }}
  UTC:   {{ utcnow() }}
output: |
  Local: 2026-04-04 14:30:00.123456+02:00
  UTC:   2026-04-04 12:30:00.123456+00:00
{% endexample %}

{% important %}
使用 `now()`、`utcnow()`、[`today_at`](/home-assistant/template-functions/today_at/)、[`relative_time`](/home-assistant/template-functions/relative_time/)、[`time_since`](/home-assistant/template-functions/time_since/) 或 [`time_until`](/home-assistant/template-functions/time_until/) 的模板会在每分钟开始时更新，即使它们所用的实体没有任何变化。这就是基于时钟的模板保持最新的方式。这适用于 Home Assistant 监视模板变化的场景，例如模板实体、模板触发器和模板编辑器中。动作（action）中的模板只在动作运行时才会运行。如果你需要更频繁地刷新，请改为基于状态变化。
{% endimportant %}

### today_at

[`today_at`](/home-assistant/template-functions/today_at/) 返回当天的一个特定时间，非常适合用于“是否已过就寝时间？”之类的检查。

{% example %}
template: |
  {{ today_at('22:00') }}
output: "2026-04-04 22:00:00+02:00"
{% endexample %}

## 访问日期时间的各个部分

一旦你有了日期时间（datetime），就可以用点号取出其中的各个部分。

{% example %}
template: |
  Year:    {{ now().year }}
  Month:   {{ now().month }}
  Day:     {{ now().day }}
  Hour:    {{ now().hour }}
  Minute:  {{ now().minute }}
  Weekday: {{ now().weekday() }}
output: |
  Year:    2026
  Month:   4
  Day:     4
  Hour:    14
  Minute:  30
  Weekday: 5
{% endexample %}

`weekday()` 中星期一为 `0`，星期日为 `6`。如果你更喜欢另一种约定，`isoweekday()` 中星期一为 `1`，星期日为 `7`。

## 使用 strftime 进行格式化

`strftime` 将日期时间转换为文本，并按照你想要的方式呈现。这是显示日期和时间最有用的方法。

{% example %}
template: |
  24-hour:      {{ now().strftime('%H:%M') }}
  12-hour:      {{ now().strftime('%I:%M %p') }}
  Weekday:      {{ now().strftime('%A') }}
  Short date:   {{ now().strftime('%Y-%m-%d') }}
  Long date:    {{ now().strftime('%A, %B %-d, %Y') }}
  Sentence:     {{ now().strftime('It is %A at %H:%M') }}
output: |
  24-hour:      14:30
  12-hour:      02:30 PM
  Weekday:      Saturday
  Short date:   2026-04-04
  Long date:    Saturday, April 4, 2026
  Sentence:     It is Saturday at 14:30
{% endexample %}

### 常用格式代码

以下是你最常用到的格式代码：

- `%Y`：四位年份（例如，`2026`）
- `%m`：补零的月份（例如，`04`）
- `%d`：补零的日期（例如，`04`）
- `%-d`：不带前导零的日期（例如，`4`）
- `%H`：24 小时制的小时（例如，`14`）
- `%M`：分钟（例如，`30`）
- `%S`：秒（例如，`00`）
- `%I`：12 小时制的小时（例如，`02`）
- `%p`：`AM` 或 `PM`
- `%A`：完整的星期名称（例如，`Saturday`）
- `%a`：简写的星期名称（例如，`Sat`）
- `%B`：完整的月份名称（例如，`April`）
- `%b`：简写的月份名称（例如，`Apr`）

如果你需要不常见的格式，Python 文档中有[格式代码的完整列表](https://docs.python.org/3/library/datetime.html#strftime-and-strptime-format-codes)。

{% note %}
`strftime` 生成的星期和月份名称（例如 `%A` 和 `%B` 产生的名称）始终是英文，与你在 Home Assistant 个人资料中设置的语言无关。目前没有内置方法可以用其他语言渲染它们。
{% endnote %}

## 使用 strptime 将文本解析为日期时间

[`strptime`](/home-assistant/template-functions/strptime/) 是 `strftime` 的逆操作。它接收一段文本和一个格式字符串，并返回一个日期时间。

{% example %}
template: |
  {% set event = strptime('2026-12-25 10:30', '%Y-%m-%d %H:%M') %}
  {{ event }}
output: "2026-12-25 10:30:00"
{% endexample %}

完整签名请参阅 [`strptime`](/home-assistant/template-functions/strptime/) 参考文档。

## 在类型之间转换

传感器、API 和 MQTT 消息会以各种不同的形式提供时间戳。这些函数可以在它们之间进行转换。

### UNIX 时间戳转换为日期时间

**UNIX 时间戳**是自 1970 年 1 月 1 日以来的秒数。许多 API 都使用它。

{% example %}
template: |
  {% set ts = 1710510600 %}
  Local: {{ ts | timestamp_local }}
  UTC:   {{ ts | timestamp_utc }}
  Custom: {{ ts | timestamp_custom('%H:%M on %B %d') }}
output: |
  Local: 2024-03-15T14:50:00+01:00
  UTC:   2024-03-15T13:50:00+00:00
  Custom: 14:50 on March 15
{% endexample %}

请参阅 [`timestamp_local`](/home-assistant/template-functions/timestamp_local/)、[`timestamp_utc`](/home-assistant/template-functions/timestamp_utc/) 和 [`timestamp_custom`](/home-assistant/template-functions/timestamp_custom/)。

### 日期时间转换为 UNIX 时间戳

使用 [`as_timestamp`](/home-assistant/template-functions/as_timestamp/)：

{% example %}
template: "{{ as_timestamp(now()) | int }}"
output: "1743768600"
{% endexample %}

### 文本转换为日期时间

[`as_datetime`](/home-assistant/template-functions/as_datetime/) 是 [`strptime`](/home-assistant/template-functions/strptime/) 的宽容版本，它会自行尝试识别常见格式。

{% example %}
template: |
  {{ as_datetime('2026-04-04 14:30:00') }}
output: "2026-04-04 14:30:00"
{% endexample %}

## 时间差

当两个日期时间相减时，你会得到一个表示两者之间时长的 **timedelta**。Timedelta 支持其自身的计算和方法。

### 某件事是多久前发生的？

每个状态都有一个 `last_changed` 时间戳。用 `now()` 减去它即可得到一个 timedelta。

{% example %}
template: |
  {% set since = now() - states.binary_sensor.front_door.last_changed %}
  Total seconds: {{ since.total_seconds() | int }}
  Total minutes: {{ (since.total_seconds() / 60) | int }}
output: |
  Total seconds: 900
  Total minutes: 15
{% endexample %}

如果需要人类可读的版本，请改用 [`time_since`](/home-assistant/template-functions/time_since/)：

{% example %}
template: |
  {{ time_since(states.binary_sensor.front_door.last_changed) }} ago
output: "15 minutes ago"
{% endexample %}

如果你已经有一个 timedelta 对象，并想以可读的格式显示它，请使用 [`timedelta_string`](/home-assistant/template-functions/timedelta_string/)：

{% example %}
template: |
  {% set open_for = trigger.to_state.last_changed - trigger.from_state.last_changed %}
  Open for {{ timedelta_string(open_for, 2) }}
output: "Open for 15 minutes 30 seconds"
{% endexample %}

### 是否已超过 X 分钟？

一个常见的模式：当某物处于某个状态的时间过长时触发警报。

{% example %}
template: |
  {{
    (now() - states.binary_sensor.front_door.last_changed)
    .total_seconds() > 600
  }}
output: "True (when the door has been in its state for more than 10 minutes)"
{% endexample %}

### 倒计时到未来的日期

[`time_until`](/home-assistant/template-functions/time_until/) 将未来的日期时间转换为人类可读的时长。

{% example %}
template: |
  {% set birthday = strptime('2026-12-25', '%Y-%m-%d') %}
  Christmas: {{ time_until(birthday) }}
output: "Christmas: 8 months"
{% endexample %}

## 时区

Home Assistant 以 UTC 存储状态时间戳（`last_changed`、`last_updated`）。`now()` 返回你配置的时区中的当前时间，而 `utcnow()` 返回 UTC 时间。

如果你需要比较日期时间，要么两者都带时区，要么都不带。带不同时区的日期时间可以直接比较，但将带时区的日期时间与不带时区的日期时间进行比较会导致错误。当文本中不包含时区时，[`as_datetime`](/home-assistant/template-functions/as_datetime/) 返回不带时区的日期时间，[`strptime`](/home-assistant/template-functions/strptime/) 也是如此，除非格式中包含 `%z`。要添加你的时区，请使用 [`as_local`](/home-assistant/template-functions/as_local/)，或者用 [`as_timestamp`](/home-assistant/template-functions/as_timestamp/) 将两侧都转换后比较数值。[`timestamp_local`](/home-assistant/template-functions/timestamp_local/) 和 [`timestamp_utc`](/home-assistant/template-functions/timestamp_utc/) 返回的是文本而非日期时间，因此不适合用于比较。

## 常见陷阱

- **文本比较与时间比较。** 用 `<` 或 `>` 比较看起来像日期的文本时，是按字母顺序而非时间顺序比较的。请先将两侧转换为日期时间。
- **[`timestamp_custom`](/home-assistant/template-functions/timestamp_custom/) 不是唯一选择。** 对于日期时间值（如 `now()`），请直接使用 `.strftime(...)`。[`timestamp_custom`](/home-assistant/template-functions/timestamp_custom/) 专门用于 UNIX 时间戳。
- **六个函数会使模板每分钟更新一次。** 它们是 `now()`、`utcnow()`、`today_at`、`relative_time`、`time_since` 和 `time_until`。例如，`{{ time_since(states.binary_sensor.door.last_changed) }}` 每分钟都会更新，而不仅仅是在门的状态变化时更新。不要将它们用于需要更频繁更新的场景。
- **相减得到的是 timedelta，而不是秒数。** 当你需要一个数字时，请对结果调用 `.total_seconds()`。
- **日期运算使用的是时钟时间。** `now() + timedelta(days=1)` 会得到第二天相同的时钟时间，即使夏令时在夜间开始或结束也是如此。那一天有 23 或 25 个小时，而 `timedelta(hours=24)` 会给出相同的结果。要加上精确的小时数，请从 `utcnow()` 开始。两个都来自 `now()` 的日期时间相减同样会忽略这一变化。要获得它们之间的精确时间，请将它们的 [`as_timestamp`](/home-assistant/template-functions/as_timestamp/) 值相减，这样得到的是秒数。

## 后续步骤

- 在参考文档中查看[日期和时间函数的完整列表](/home-assistant/template-functions/#datetime)。
- 有关常见的日期/时间配方，请参阅[常见模板模式](/home-assistant/docs/templating/patterns/)。
- [Python 方法](/home-assistant/docs/templating/python-methods/)页面介绍了 `.strftime()`、`.weekday()` 及类似的日期时间方法。
