---
title: "生成占位文本：lipsum"
function_name: "lipsum"
description: "生成 lorem ipsum 占位文本。可用于测试和原型设计模板。"
available_as:
  - function
category: functional
return_type: string
limited: true
since: "0.7"
related_functions:
  - random
---

`lipsum` 模板函数用于生成 lorem ipsum 占位文本。默认情况下，它会生成 5 段 HTML 格式的文本，句子长度各不相同。您可以控制段落数量、输出 HTML 还是纯文本，以及每个句子的最小和最大单词数。

这主要用于测试和原型设计。如果您正在开发自定义仪表盘卡片，或者测试通知如何处理长文本，`lipsum` 提供了一种快速生成填充内容的方法，而无需自己编写。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ lipsum(1, html=false, min=5, max=10) }}'
type: string
output: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
lipsum(
    n: int = 5,
    html: bool = true,
    min: int = 20,
    max: int = 100,
) -> str
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
n:
  description: >
    要生成的段落数量。默认为 `5`。
  required: false
  default: "5"
  type: integer
html:
  description: >
    如果为 `true`，则将每个段落包裹在 `<p>` 标签中。如果为 `false`，则使用双换行符分隔段落。默认为 `true`。
  required: false
  default: "true"
  type: boolean
min:
  description: >
    每个句子的最小单词数。默认为 `20`。
  required: false
  default: "20"
  type: integer
max:
  description: >
    每个句子的最大单词数。默认为 `100`。
  required: false
  default: "100"
  type: integer
{% endfunction_parameters %}

## 良好实践

- HTML 输出是默认设置，会将段落包裹在 `<p>` 标签中。如需纯文本，请传入 `html=false`。
- 句子长度范围默认为 20-100 个单词，比典型的句子要长。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 生成纯文本段落

生成两段不带 HTML 标签的纯文本段落。

{% example %}
template: '{{ lipsum(2, html=false, min=5, max=15) }}'
type: string
output: |
  Lorem ipsum dolor sit amet, consectetur adipiscing elit.

  Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
