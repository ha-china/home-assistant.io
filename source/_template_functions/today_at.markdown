---
title: "在指定时间：today_at"
function_name: "today_at"
description: "返回今天的日期与指定时间的组合。"
available_as:
  - function
category: datetime
return_type: datetime
limited: false
since: "2021.12"
related_functions:
  - now
  - as_datetime
  - as_timestamp
  - timedelta
---

`today_at` 模板函数返回一个 {% term datetime %} 对象，表示今天的日期加上您提供的指定时间。给它一个类似 "08:00" 或 "14:30:00" 的时间字符串，它会返回一个完整的日期时间（datetime），表示今天该时刻，使用您的本地时区。

这在 {% term automations %} 中特别有用，当您需要检查当前时间是在一天中某个特定时间点之前还是之后时。例如，您可能只想在 18:00 之后开灯，在 07:00 发送晨间摘要，或者检查是否还未到就寝时间。`today_at` 无需手动从当前日期和目标时间构建日期时间，只需一次调用即可完成。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ today_at("08:00") }}'
type: datetime
output: "2024-03-15 08:00:00+01:00"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
today_at(time_str: str = "00:00") -> datetime
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
time_str:
  description: >
    "HH:MM" 或 "HH:MM:SS" 格式的时间字符串。如果未提供，默认为午夜（"00:00"）。
  required: false
  default: '"00:00"'
  type: string
{% endfunction_parameters %}

## 与当前时间比较

一个常见用法是使用 [`now`](/home-assistant/template-functions/now/) 进行比较，检查当前时间是在一天中某个特定时间点之前还是之后。

{% example %}
template: '{{ now() > today_at("18:00") }}'
type: boolean
output: "false"
{% endexample %}

## 需要了解的信息

- 返回的日期时间使用您的 Home Assistant 时区，因此可以安全地与 [`now`](/home-assistant/template-functions/now/) 直接比较。
- "今天"是在模板运行时确定的，因此在 23:59 调度、在 00:01 比较的模板将使用两个不同的日期。
- 接受 `"HH:MM"` 或 `"HH:MM:SS"` 格式的字符串。其他格式会引发错误。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 仅在晚间运行自动化

在 {% term condition %} 中使用 `today_at`，将 {% term automation %} 限制为仅在 18:00 到 23:00 之间运行。

{% example %}
automation: |
  condition:
    - condition: template
      value_template: >
        {{ today_at("18:00") <= now() < today_at("23:00") }}
{% endexample %}

### 计算距离某个时间的分钟数

查询距离今天某个特定时间还剩多少分钟。

{% example %}
template: '{{ ((today_at("17:00") - now()).total_seconds() / 60) | int }}'
type: integer
output: "150"
{% endexample %}

### 设置基于时间的亮度

根据距离就寝时间的远近调整灯光亮度。

{% example %}
template: |
  {% set bedtime = today_at("22:00") %}
  {% set hours_left = ((bedtime - now()).total_seconds() / 3600)
     | float | round(1) %}
  {{ [((hours_left / 4) * 100) | int, 10] | max }}
type: integer
output: "75"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
