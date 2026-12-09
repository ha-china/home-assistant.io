---
title: "当前 UTC 日期和时间：utcnow"
function_name: "utcnow"
description: "返回当前的 UTC 日期和时间。"
available_as:
  - function
category: datetime
return_type: datetime
limited: false
since: "0.7"
related_functions:
  - now
  - as_timestamp
  - as_local
  - today_at
---

`utcnow` 模板函数返回当前的 UTC（协调世界时）日期和时间。它会给你一个完整的 {% term datetime %} 对象，表示 UTC 时区的当前时刻，而不受你本地时区设置的影响。

当你需要跨时区比较时间、以通用格式存储时间戳，或进行不应受夏令时变化影响的计算时，`utcnow()` 是正确的选择。在与期望接收 UTC 时间戳的外部服务交互时，它也非常有用。与 [`now`](/home-assistant/template-functions/now/) 一样，在模板中使用 `utcnow()` 会导致模板在每分钟开始时重新求值，从而自动保持与时间相关的值为最新状态。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ utcnow() }}'
type: datetime
output: "2024-03-15 13:30:00.123456+00:00"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
utcnow() -> datetime
```

## 处理结果

`utcnow()` 返回一个 {% term datetime %} 对象。你可以像使用 [`now`](/home-assistant/template-functions/now/) 一样访问其各个组成部分并格式化输出。

{% example %}
template: |
  The UTC time is {{ utcnow().hour }}:{{ utcnow().minute }}
  Today is day {{ utcnow().day }} of month {{ utcnow().month }}
type: string
output: |
  The UTC time is 13:30
  Today is day 15 of month 3
{% endexample %}

### 使用 strftime 进行格式化

你可以使用 Python 的 `strftime` 方法以任意方式格式化日期和时间。

{% example %}
template: '{{ utcnow().strftime("%Y-%m-%dT%H:%M:%SZ") }}'
type: string
output: "2024-03-15T13:30:00Z"
{% endexample %}

## 注意事项

- 引用 `utcnow()` 的模板会在每分钟开始时重新求值，与 [`now`](/home-assistant/template-functions/now/) 相同。
- 返回的 datetime 带有时区信息且始终为 UTC，因此添加 [`timedelta`](/home-assistant/template-functions/timedelta/) 或与本地 datetime 相减无需转换即可正常工作。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### ISO 8601 格式的 UTC 时间戳

创建标准的 ISO 8601 时间戳字符串，适用于日志记录或发送到外部 API。

{% example %}
template: '{{ utcnow().isoformat() }}'
type: string
output: "2024-03-15T13:30:00.123456+00:00"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
