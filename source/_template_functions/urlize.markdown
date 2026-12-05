---
title: "将 URL 转换为 HTML 链接：urlize"
function_name: "urlize"
description: "将纯文本 URL 转换为 HTML 链接。"
available_as:
  - filter
category: strings
return_type: string
limited: true
since: "0.7"
related_functions:
  - urlencode
  - escape
---

`urlize` 过滤器会在字符串中查找纯文本 URL，并将其转换为 HTML 锚点（`<a>`）标签。它可以识别以 `http://`、`https://` 和 `www.` 开头的 URL。
当您有一段包含 URL 的文本，并希望在 HTML 上下文（例如 Markdown 卡片或 HTML 通知）中将其转换为链接时，这会非常有用。例如，某个{% term sensor %}可能会以纯文本形式报告一个 URL，您可以使用此过滤器将其转换为真正的链接。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ "Visit https://www.home-assistant.io for more info" | urlize }}'
type: string
output: 'Visit <a href="https://www.home-assistant.io" rel="noopener">https://www.home-assistant.io</a> for more info'
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
urlize(
    value: str,
    trim_url_limit: int | None = None,
    nofollow: bool = False,
    target: str | None = None,
    rel: str | None = None,
) -> str
```

### 函数参数

以下参数可以提供给此函数。

{% function_parameters %}
value:
  description: >
    在其中查找 URL 并将其转换为 HTML 链接的字符串。
  required: true
  type: string
trim_url_limit:
  description: >
    如果设置，显示的 URL 文本将被缩短为该数量的字符。链接本身不受影响。
  required: false
  type: integer
nofollow:
  description: >
    如果为 `true`，则会在生成的链接上添加 `rel="nofollow"`。默认为 `false`。
  required: false
  default: "false"
  type: boolean
target:
  description: >
    在生成的链接上设置 `target` 属性（例如，`_blank` 表示在新标签页中打开）。
  required: false
  type: string
rel:
  description: >
    在生成的链接上设置自定义的 `rel` 属性。
  required: false
  type: string
{% endfunction_parameters %}

## 缩短长 URL

使用 `trim_url_limit` 可以缩短显示的 URL 文本，同时保留完整的链接。

{% example %}
template: |
  {{
    "See https://www.example.com/docs/templating/"
    | urlize(trim_url_limit=30)
  }}
title: 缩短显示的 URL 文本
type: string
output: |-
  See <a href="https://www.example.com/docs/templating/"
  rel="noopener">https://www.example.com/docs...</a>
{% endexample %}

## 需要了解的内容

- 只有以 `http://`、`https://` 或 `www.` 开头的 URL 才会被识别。像 `ftp://` 这样的协议或裸域名将保持为纯文本。
- 输出内容包含 HTML。请在能够渲染 HTML 的上下文中使用它，例如 Markdown 卡片或支持 HTML 的通知。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 将传感器报告的 URL 转换为链接

将传感器（sensor）报告的 URL 转换为真正的链接，用于 Markdown 卡片。

{% example %}
template: '{{ states("sensor.update_url") | urlize(target="_blank") }}'
type: string
output: |-
  <a href="https://example.com/update" rel="noopener"
  target="_blank">https://example.com/update</a>
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
