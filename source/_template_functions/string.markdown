---
title: "转换为字符串：string"
function_name: "string"
description: "将一个值转换为其字符串表示形式。"
available_as:
  - filter
category: type
return_type: string
limited: true
since: "0.7"
related_functions:
  - int
  - float
  - bool
  - typeof
---

`string` 过滤器将一个值转换为其字符串表示形式。数字、布尔值、列表以及其他类型都会被转换为它们的文本形式。
虽然 Home Assistant 模板中的大多数值已经是字符串（尤其是 {% term entity %} 状态），但你在计算或属性中可能会遇到数字或布尔值，需要在拼接或比较之前显式地转换为字符串。`string` 过滤器使这种转换明确而清晰。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ 42 | string }}'
type: string
output: "42"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
value | string() -> str
```

### 函数参数

以下参数可以提供给此过滤器。

{% function_parameters %}
value:
  description: >
    要转换为字符串的值。接受任何类型。
  required: true
  type: any
{% endfunction_parameters %}

## 良好须知

- 布尔值会变成首字母大写的 `"True"` 和 `"False"`，与 Python 的输出一致。
- 列表和字典使用 Python 的 `repr` 格式渲染，因此列表会显示为 `"[1, 2, 3]"`，字符串周围带有单引号。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 转换数字用于显示

在构建消息时，确保数值结果被当作字符串处理。

{% example %}
template: '{{ "Battery level: " ~ (87 | string) ~ "%" }}'
type: string
output: "Battery level: 87%"
{% endexample %}

### 将布尔值转换为字符串

将布尔值转换为其字符串形式，用于通知或标签。

{% example %}
template: '{{ true | string }}'
type: string
output: "True"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
