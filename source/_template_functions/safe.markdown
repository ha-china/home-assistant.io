---
title: "标记为安全 HTML：safe"
function_name: "safe"
description: "将字符串标记为安全 HTML，使后续的 escape 过滤器对其不做更改。"
available_as:
  - filter
category: strings
return_type: string
limited: true
since: "0.7"
related_functions:
  - escape
  - forceescape
  - striptags
---

`safe` 过滤器将字符串标记为安全 HTML。一些模板引擎会自动转义 HTML 字符，而标记为安全的文本会被跳过。

Home Assistant 不会转义模板输出。像 `<` 和 `>` 这样的字符会保持原样，无论是否使用 `safe`。因此，当你直接输出文本时，`safe` 不会改变它。即使不使用它，你也可以包含 HTML 标记，例如粗体文本或换行符。

当模板中稍后的某些内容对安全文本进行不同处理时，`safe` 才会发挥作用。以下是最常见的情况：

- [`escape`](/home-assistant/template-functions/escape/) 过滤器不会更改安全文本。例如，`{{ '<b>x</b>' | escape }}` 会转义标签，但 `{{ '<b>x</b>' | safe | escape }}` 会保留它们。
- 当你使用 `+` 将安全文本与其他文本拼接时，其他文本会被转义。例如，`{{ ('<b>' | safe) + '<i>' }}` 的结果是 `<b>&lt;i&gt;`。
- [`xmlattr`](/home-assistant/template-functions/xmlattr/) 过滤器不会转义属性值中的安全文本。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ "<b>Important</b> message" | safe }}'
type: string
output: "<b>Important</b> message"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
safe(
    value: str,
) -> str
```

### 函数参数

以下参数可以提供给此函数。

{% function_parameters %}
value:
  description: >
    要标记为安全的字符串。
  required: true
  type: string
{% endfunction_parameters %}

## 了解更多

- Home Assistant 不会转义模板输出。当你直接输出文本时，无论是否使用 `safe`，结果都相同。后续的过滤器和操作，例如 `escape`、`xmlattr` 或使用 `+` 拼接文本，可能会对安全文本进行不同处理。
- 在下游使用 [`forceescape`](/home-assistant/template-functions/forceescape/) 可以重新转义被标记为安全的值。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 在通知中包含 HTML 格式

将字符串标记为安全，以便在 HTML 通知中包含粗体文本。不使用 `safe` 时输出结果相同。

{% example %}
template: |
  {{
    ("<b>Alert:</b> Motion detected in the "
    ~ states("sensor.last_motion_room")) | safe
  }}
type: string
output: "<b>Alert:</b> Motion detected in the living room"
{% endexample %}

### 在输出中添加换行符

在模板输出中包含 HTML 换行符。不使用 `safe` 时输出结果相同。

{% example %}
template: '{{ ("Temperature: 22°C<br>Humidity: 65%") | safe }}'
type: string
output: "Temperature: 22°C<br>Humidity: 65%"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
