---
title: "Printf 风格的字符串格式化：format"
function_name: "format"
description: "使用 %s、%d、%f 等 printf 风格的占位符格式化字符串。"
available_as:
  - filter
category: strings
return_type: string
limited: true
since: "0.7"
related_functions:
  - replace
  - truncate
---

`format` 过滤器对模板字符串应用 printf 风格的字符串格式化，将 `%s`（字符串）、`%d`（整数）和 `%f`（浮点数）等占位符替换为提供的值。这与许多编程语言中使用的格式化风格相同。
当你想构建一个在特定位置插入多个动态值的格式化字符串时，这非常有用。例如，你可能希望用传感器名称及其值来格式化通知消息，或者创建一个将数字格式化为特定小数位数的显示字符串。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ "Hello %s, you have %d messages" | format("Alice", 5) }}'
type: string
output: "Hello Alice, you have 5 messages"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
format(
    value: str,
    *args: Any,
    **kwargs: Any,
) -> str
```

### 函数参数

以下参数可以提供给此函数。

{% function_parameters %}
value:
  description: >
    包含 printf 风格占位符的格式化字符串，例如 `%s`（字符串）、`%d`（整数）或 `%f`（浮点数）。
  required: true
  type: string
args:
  description: >
    按顺序插入到占位符中的值。
  required: true
  type: any
{% endfunction_parameters %}

## 格式化数字

整数使用 `%d`，浮点数使用 `%f`。你可以使用 `%.Nf` 控制小数位数。

{% example %}
template: '{{ "Temperature: %.1f degrees" | format(22.456) }}'
title: 将浮点数格式化为一位小数
type: string
output: "Temperature: 22.5 degrees"
{% endexample %}

## 注意事项

- 使用的是 printf 风格的说明符，而不是 Python f-string 或 `{0}` 位置占位符。
- 类型必须匹配：`%d` 与非整数一起使用会引发错误。请先使用 [`int`](/home-assistant/template-functions/int/) 或 [`float`](/home-assistant/template-functions/float/) 进行转换。
- 输出中的字面百分号需要在格式化字符串中使用 `%%`。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 使用传感器数据构建通知消息

创建一个组合多个传感器值的格式化通知消息。

{% example %}
template: |
  {{
    "The %s is %.1f°C with %d%% humidity"
    | format("living room", 22.5, 65)
  }}
type: string
output: "The living room is 22.5°C with 65% humidity"
{% endexample %}

### 格式化带前导零的数字

使用 `%03d` 为数字填充前导零。

{% example %}
template: '{{ "Sensor ID: S-%03d" | format(7) }}'
type: string
output: "Sensor ID: S-007"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
