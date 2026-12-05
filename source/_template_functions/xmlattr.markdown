---
title: "将字典转换为 HTML 属性：xmlattr"
function_name: "xmlattr"
description: "将字典转换为 XML/HTML 属性字符串。"
available_as:
  - filter
category: strings
return_type: string
limited: true
since: "0.7"
related_functions:
  - to_json
  - escape
  - safe
---

`xmlattr` 过滤器将字典转换为 XML/HTML 属性字符串。每个键值对都会变成 `key="value"` 格式的一个属性，值会自动转义。值为 `None` 或 undefined 的键会被省略。
这在动态构建带有可变属性的 HTML 元素时非常有用。例如，你可能希望生成一个 HTML 标签，其属性来自 {% term sensor %} 数据或模板变量。默认情况下，会在属性前添加一个前导空格，因此你可以将结果直接放在标签名之后。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ {"class": "alert", "id": "msg1"} | xmlattr }}'
type: string
output: ' class="alert" id="msg1"'
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
xmlattr(
    value: dict,
    autospace: bool = True,
) -> str
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
value:
  description: >
    一个包含属性名和值的字典，用于转换为 HTML/XML 属性字符串。值为 `None` 的键会被省略。
  required: true
  type: map
autospace:
  description: >
    如果为 `true`，则在第一个属性前添加一个前导空格。这样你就可以将结果直接附加在标签名之后，而无需担心空格问题。默认为 `true`。
  required: false
  default: "true"
  type: boolean
{% endfunction_parameters %}

## 背景知识

- 值为 `None` 或 undefined 的键会被跳过，因此你可以有条件地构建属性字典，而无需额外的模板逻辑。
- 值会自动进行 HTML 转义，使结果可以安全地直接放入标签中。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 构建带有动态属性的 HTML 元素

生成一个 HTML 标签，其属性由模板变量设置。

{% example %}
template: |
  {% set attrs = {"style": "color: red", "title": "Warning"} %}
  <span{{ attrs | xmlattr }}>Alert</span>
type: string
output: '<span style="color: red" title="Warning">Alert</span>'
{% endexample %}

### 创建带有动态属性的链接

使用字典中的属性构建一个锚点标签。

{% example %}
template: |
  {% set link_attrs = {"href": "https://www.home-assistant.io",
                       "target": "_blank"} %}
  <a{{ link_attrs | xmlattr }}>Home Assistant</a>
type: string
output: |-
  <a href="https://www.home-assistant.io" target="_blank">Home Assistant</a>
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
