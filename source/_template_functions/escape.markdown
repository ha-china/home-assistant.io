---
title: "转义 HTML 字符：escape"
function_name: "escape"
description: "转义字符串中的 HTML 特殊字符，使其以字面文本形式显示。"
available_as:
  - filter
aliases:
  - e
category: strings
return_type: string
limited: true
since: "0.7"
related_functions:
  - forceescape
  - safe
  - striptags
---

`escape` 过滤器将 HTML 特殊字符（`&`、`<`、`>`、`"`、`'`）转换为对应的 HTML 实体，使它们以字面文本形式显示，而不会被解析为 HTML。该过滤器也可以通过别名 `e` 使用。
在 HTML 会被渲染的上下文中显示用户提供或动态生成的文本时（例如 Markdown 卡片或通知消息），这一点非常重要。例如，如果{% term sensor %}（传感器）的状态包含 `<` 或 `&` 等字符，转义可以确保它们正确显示，而不会被当作 HTML 标记处理。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ "<b>Hello</b> & welcome" | escape }}'
type: string
output: "&lt;b&gt;Hello&lt;/b&gt; &amp; welcome"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
escape(
    value: str,
) -> str
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
value:
  description: >
    要转义的字符串。字符 `&`、`<`、`>`、`"` 和 `'` 会被替换为对应的 HTML 实体。
  required: true
  type: string
{% endfunction_parameters %}

## 使用 e 别名

`escape` 过滤器也可以通过其更短的别名 `e` 使用。

{% example %}
template: '{{ "Tom & Jerry" | e }}'
title: 使用 e 别名
type: string
output: "Tom &amp; Jerry"
{% endexample %}

## 需要了解的内容

- 只有五个 HTML 特殊字符会被替换。其他字符（如带重音的字母或表情符号）会原样通过。
- 结果会被标记为安全的 HTML，因此后续的 [`safe`](/home-assistant/template-functions/safe/) 调用或转义调用不会对其进行二次转义。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 安全显示包含特殊字符的传感器值

对传感器状态进行转义，使任何特殊字符在 Markdown 卡片中以字面形式呈现。

{% example %}
template: '{{ states("sensor.device_status") | escape }}'
type: string
output: "Running &lt;OK&gt;"
{% endexample %}

### 转义通知中的动态内容

确保用户提供的文本不会破坏通知消息中的 HTML 格式。

{% example %}
template: |
  The device reported: {{ states("sensor.error_message") | escape }}
type: string
output: "The device reported: Error code &lt;5&gt; &amp; retry"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
