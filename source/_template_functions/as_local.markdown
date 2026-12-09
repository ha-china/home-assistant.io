---
title: "转换为本地时区：as_local"
function_name: "as_local"
description: "将 datetime 对象转换到您的本地时区。"
available_as:
  - function
  - filter
category: datetime
return_type: datetime
limited: true
since: "0.7"
related_functions:
  - now
  - utcnow
  - as_datetime
  - as_timestamp
---

`as_local` 模板函数会将 {% term datetime %} 对象转换为您的本地时区，该时区在 Home Assistant 中配置。如果您的 datetime 使用 UTC 或任何其他时区，`as_local` 会将其调整到您的本地时间，以便正确显示给您。

Home Assistant 中的许多 {% term entities %} 以 UTC 存储其时间戳。当您在仪表盘上显示这些值或在 {% term notification %} 中使用它们时，通常希望显示您时钟上的时间，而不是 UTC 时间。`as_local` 会处理此转换。例如，如果某个传感器报告其最后更新时间为 13:30 UTC，而您居住在 CET（UTC+1），`as_local` 会将其转换为 14:30。它还会正确处理夏令时变更。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ as_local(utcnow()) }}'
type: datetime
output: "2024-03-15 14:30:00.123456+01:00"

---
filter: '{{ utcnow() | as_local }}'
type: datetime
output: "2024-03-15 14:30:00.123456+01:00"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
as_local(
    value: datetime,
) -> datetime
```

### 函数参数

可以向此函数提供以下参数。

{% function_parameters %}
value:
  description: >
    要转换为本地时区的 datetime 对象。必须是 datetime 对象，而不是字符串。如果您的值是字符串，请先使用 [`as_datetime`](/home-assistant/template-functions/as_datetime/)。
  required: true
  type: datetime
{% endfunction_parameters %}

## 转换 UTC 实体时间戳

`last_changed` 和 `last_updated` 等实体属性以 UTC 存储。将它们转换为本地时间以便显示。

{% example %}
template: '{{ states.binary_sensor.front_door.last_changed | as_local }}'
type: datetime
output: "2024-03-15 14:30:00.123456+01:00"
{% endexample %}

## 注意事项

- 输入必须是 datetime 对象，而不是字符串。如果您的值是字符串，请先通过 [`as_datetime`](/home-assistant/template-functions/as_datetime/) 处理。
- 朴素 datetime（naive datetime，不含时区信息）会被视为您的 Home Assistant 时区中的本地时间。`as_local` 会添加该时区而不更改时间。
- 夏令时转换会根据 Home Assistant 配置的时区自动处理。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 以本地格式显示最后更改时间

显示传感器上次更改的时间，并按本地时间格式化。

{% example %}
template: |
  {{ (states.sensor.temperature.last_changed | as_local).strftime("%H:%M") }}
type: string
output: "14:30"
{% endexample %}

### 将 UTC datetime 字符串转换为本地时间

首先使用 [`as_datetime`](/home-assistant/template-functions/as_datetime/) 解析字符串，然后转换为本地时间。

{% example %}
template: '{{ as_datetime("2024-03-15T13:30:00+00:00") | as_local }}'
type: datetime
output: "2024-03-15 14:30:00+01:00"
{% endexample %}

### 显示下一个计划事件的本地时间

将来自 {% term sensor %} 的 UTC 事件时间转换到您的本地时区，以便在通知中显示。

{% example %}
action: |
  action:
    - action: notify.mobile
      data:
        message: >
          Next appointment at
          {{
            (as_datetime(states("sensor.next_appointment")) | as_local)
            .strftime("%H:%M")
          }}
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
