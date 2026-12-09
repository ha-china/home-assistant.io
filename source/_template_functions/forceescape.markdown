---
title: "强制转义 HTML 字符：forceescape"
function_name: "forceescape"
description: "转义 HTML 特殊字符，即使字符串已被标记为安全。"
available_as:
  - filter
category: strings
return_type: string
limited: true
since: "0.7"
related_functions:
  - escape
  - safe
  - striptags
---

`forceescape` 过滤器会转义 HTML 特殊字符（`&`、`<`、`>`、`"`、`'`），与 [`escape`](/home-assistant/template-functions/escape/) 过滤器类似，但它会强制进行转义，即使字符串已被标记为安全。通常情况下，一旦字符串通过 [`safe`](/home-assistant/template-functions/safe/) 过滤器被标记为安全，[`escape`](/home-assistant/template-functions/escape/) 就不会再对其进行转义。而 `forceescape` 过滤器会覆盖这一行为。
当你需要确保某个值无论在模板链中之前是如何生成的都会被转义时，这非常有用。例如，如果某个值在上游某处被标记为安全，但你希望将其显示为字面文本而不是渲染后的 HTML，`forceescape` 可以确保它被转义。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ "<b>bold</b>" | safe | forceescape }}'
type: string
output: "&lt;b&gt;bold&lt;/b&gt;"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
forceescape(
    value: str,
) -> str
```

### 函数参数

以下参数可以提供给此函数。

{% function_parameters %}
value:
  description: >
    要转义的字符串。所有 HTML 特殊字符都会被转换为对应的实体，即使该字符串之前已被标记为安全。
  required: true
  type: string
{% endfunction_parameters %}

## 了解更多

- 当上游的 [`safe`](/home-assistant/template-functions/safe/) 调用已经将字符串标记为受信任的 HTML 时，请使用此过滤器代替 [`escape`](/home-assistant/template-functions/escape/)。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 转义预先标记为安全的字符串

显示之前被标记为安全的某个值的原始 HTML 标记。

{% example %}
template: |
  {% set html_content = "<em>Important</em>" | safe %}
  {{ html_content | forceescape }}
type: string
output: "&lt;em&gt;Important&lt;/em&gt;"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
