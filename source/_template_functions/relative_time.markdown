---
title: "相对时间（已弃用）：relative_time"
function_name: "relative_time"
description: "返回一个人类可读的字符串，描述某个日期时间距今多久。"
available_as:
  - function
  - filter
category: datetime
return_type: string
limited: false
since: "0.7"
deprecated_in_favor_of: "time_since"
related_functions:
  - time_since
  - time_until
  - now
  - as_datetime
---

`relative_time` 模板函数返回一个人类可读的字符串，描述某个 {% term datetime %}（日期时间）距今多久。给它一个过去的日期时间，它会返回类似"2 hours"或"3 days"的结果。

此函数已被弃用，建议改用 [`time_since`](/home-assistant/template-functions/time_since/)，它提供相同的功能，并且额外支持控制精度。对于所有新的 {% term templates %}，你都应该使用 [`time_since`](/home-assistant/template-functions/time_since/)。`relative_time` 仍可用于向后兼容，但可能会在未来版本中移除。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ relative_time(states.binary_sensor.front_door.last_changed) }}'
type: string
output: "2 hours"

---
filter: '{{ states.binary_sensor.front_door.last_changed | relative_time }}'
type: string
output: "2 hours"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
relative_time(
    value: datetime,
) -> str
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
value:
  description: >
    一个表示过去某个时间点的日期时间对象。该函数会计算此日期时间与现在之间经过的时间。
  required: true
  type: datetime
{% endfunction_parameters %}

## 迁移到 time_since

在模板中将 `relative_time` 替换为 [`time_since`](/home-assistant/template-functions/time_since/)。基本用法完全相同：

{% example %}
template: '{{ time_since(states.binary_sensor.front_door.last_changed) }}'
title: Using time_since instead
type: string
output: "2 hours"
{% endexample %}

[`time_since`](/home-assistant/template-functions/time_since/) 的优势在于可选的精度参数，它可以让你控制输出中包含多少个时间组成部分：

{% example %}
template: '{{ time_since(states.binary_sensor.front_door.last_changed, 2) }}'
title: time_since with precision
type: string
output: "2 hours 30 minutes"
{% endexample %}

## 注意事项

- 已弃用。对于新模板，请使用支持精度参数的 [`time_since`](/home-assistant/template-functions/time_since/)。
- 仅返回最大的时间单位，并四舍五入到最接近的整数。例如，2 小时 15 分钟会返回 `"2 hours"`，而 2 小时 45 分钟会返回 `"3 hours"`。
- 由于这种舍入方式，结果不会进位到下一个单位。例如，59 分 40 秒会返回 `"60 minutes"`，而不是 `"1 hour"`。
- 未来的日期时间会原样返回，不会报错。
- 如果输入不是日期时间，则会原样返回。
- 接受没有时区的日期时间，它们会被视为你的本地时间。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 显示某事发生在多久之前

显示自传感器上次更改 {% term state %}（状态）以来经过的时间。

{% example %}
template: |
  {{
    "Last updated "
    ~ relative_time(states.sensor.temperature.last_changed) ~ " ago"
  }}
type: string
output: "Last updated 45 minutes ago"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
