---
title: "转换为布尔值：bool"
function_name: "bool"
description: "将值转换为布尔值（true/false），并可在转换失败时提供可选的默认值。"
available_as:
  - function
  - filter
category: type
return_type: boolean
limited: true
since: "2022.10"
related_functions:
  - iif
  - is_number
  - int
  - float
---

`bool` 模板函数将值转换为布尔值（`true` 或 `false`）。它能识别常见的真值，例如 `true`、`yes`、`on`、`enable` 和 `1`，以及假值，例如 `false`、`no`、`off`、`disable` 和 `0`。如果该值无法被识别为其中任何一种，`bool` 会引发错误。如果你提供了默认值，它会返回该默认值。

当你处理以字符串形式表示开/关或是/否值的 {% term entity %} 状态或属性时，这很有用。例如，某些 {% term sensors %} 将其状态报告为 `on` 或 `off`，你可能需要将其转换为真正的布尔值，以便在条件或计算中使用。`bool` 函数能理解 Home Assistant 中出现的所有常见 true 和 false 表示形式。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ bool("yes") }}'
type: boolean
output: "true"

---
filter: '{{ "off" | bool }}'
type: boolean
output: "false"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
bool(
    value: Any,
    default: Any,
) -> bool | Any
```

### 函数参数

可以向此函数提供以下参数。

{% function_parameters %}
value:
  description: >
    要转换为布尔值的值。可识别 `true`/`false`、`yes`/`no`、`on`/`off`、`enable`/`disable`、`1`/`0`。数字和布尔值也可以使用。其他值会引发错误，除非提供了默认值。
  required: true
  type: any
default:
  description: >
    转换失败时要返回的值，例如 `false`。如果你省略 `default` 且转换失败，`bool` 会引发错误，模板也会失败。
  required: false
  type: any
{% endfunction_parameters %}

## 可识别的值

该函数和过滤器会将以下值转换为 `true`：`true`、`yes`、`on`、`enable`、`1`。

它会将以下值转换为 `false`：`false`、`no`、`off`、`disable`、`0`。

所有文本比较都不区分大小写，因此 `True`、`TRUE` 和 `true` 都可以使用。文本开头或结尾的空格会被忽略。

## 使用默认值

如果输入可能是意外的值，请提供默认值以防止错误。

{% example %}
template: '{{ bool("maybe", default=false) }}'
title: 使用默认值的未识别值
type: boolean
output: "false"
{% endexample %}

## 须知

- 只有特定的词会被识别为布尔值。`"unavailable"` 或 `"unknown"` 不会被识别，因此在读取传感器状态时请传入默认值。
- 比较不区分大小写，因此 `"YES"`、`"Yes"` 和 `"yes"` 都会转换为 `true`。
- 除 `0` 以外的任何数字都会转换为 `true`，包括像 `0.5` 这样的小数。数字 `0` 会转换为 `false`。
- 布尔值 `true` 和 `false` 会原样返回。
- 其他值（例如 `none`）会引发错误，除非你传入默认值。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 转换状态以便在条件中使用

检查类似开关的传感器是否报告真值。

{% example %}
template: |
  {% if states("sensor.night_mode") | bool(false) %}
    Night mode is active
  {% else %}
    Normal mode
  {% endif %}
type: string
output: "Night mode is active"
{% endexample %}

### 与 iif 一起用于显示文本

将 `bool` 与 [`iif`](/home-assistant/template-functions/iif/) 结合使用，将状态转换为便于阅读的标签。

{% example %}
template: |
  {{
    states("input_boolean.guest_mode") | bool(false)
    | iif("Guests expected", "No guests")
  }}
type: string
output: "Guests expected"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
