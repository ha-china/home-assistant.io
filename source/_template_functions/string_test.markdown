---
title: "测试是否为字符串：string"
function_name: "string"
description: "测试一个值是否为字符串类型。"
available_as:
  - test
category: type
return_type: boolean
limited: true
since: "0.7"
related_functions:
  - string
  - typeof
  - string_like
  - integer_test
  - float_test
---

[`string`](/home-assistant/template-functions/string/) 测试用于检查一个值是否为字符串。如果该值是字符串类型，则返回 `true`；对于任何其他类型（包括数字和布尔值），则返回 `false`。

在 Home Assistant 中，{% term entity %} 的状态始终是字符串，但属性可以是多种类型，包括数字、布尔值和列表。当你需要在执行拆分、替换或模式匹配等字符串操作之前验证某个值是否为字符串时，此测试非常有用。

{% include template_functions/usage.md %}

{% template_function_usage %}
test: |
  {% if "hello" is string %}
    It is a string
  {% endif %}
type: string
output: "It is a string"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
string(
    value: Any,
) -> bool
```

### 函数参数

此测试可以接受以下参数。

{% function_parameters %}
value:
  description: >
    要测试的值。如果该值是字符串类型，则返回 `true`。
  required: true
  type: any
{% endfunction_parameters %}

## 良好实践

- 形似数字的字符串（例如 `"42"`）仍然会通过此测试。此测试检查的是类型，而不是内容。
- 在 Home Assistant 中，所有实体状态都是字符串，因此此测试最适用于属性或在模板中构建的值。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 区分字符串和数字

检查一个值是字符串还是数字类型。

{% example %}
template: |
  {{ "hello" is string }}
  {{ 42 is string }}
  {{ "42" is string }}
type: boolean
output: |
  true
  false
  true
{% endexample %}

### 根据类型进行条件处理

根据属性是字符串还是其他类型，以不同的方式处理它。

{% example %}
template: |
  {% set val = state_attr("sensor.device", "info") %}
  {% if val is string %}
    Info: {{ val }}
  {% else %}
    Info: {{ val | tojson }}
  {% endif %}
type: string
output: "Info: Ready"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
