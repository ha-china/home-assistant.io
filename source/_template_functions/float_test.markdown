---
title: "测试是否为 float：float"
function_name: "float"
description: "测试某个值是否为浮点数类型。"
available_as:
  - test
category: type
return_type: boolean
limited: true
since: "0.7"
related_functions:
  - float
  - integer_test
  - number_test
  - typeof
---

[`float`](/home-assistant/template-functions/float/) 测试用于检查某个值是否为浮点数。如果该值是 float 类型，则返回 `true`；对于其他任何类型（包括整数和数字字符串）则返回 `false`。

当需要验证数值的确切类型时，这很有用。在 Home Assistant 中，计算通常会产生浮点数，并且某些 {% term entity %} 属性专门是浮点值。当差异对模板逻辑很重要时，此测试可让你区分整数与浮点数。

{% include template_functions/usage.md %}

{% template_function_usage %}
test: |
  {% if 21.5 is float %}
    It is a float
  {% endif %}
type: string
output: "It is a float"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
float(
    value: Any,
) -> bool
```

### 函数参数

以下参数可提供给此测试。

{% function_parameters %}
value:
  description: >
    要测试的值。如果该值是 float 类型，则返回 `true`。
  required: true
  type: any
{% endfunction_parameters %}

## 注意事项

- 只有真正的 float 值才能通过。整数、数字字符串和布尔值均不能通过。
- 要接受任何数值输入，请改用 [`number`](/home-assistant/template-functions/number_test/) 测试。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 区分 float 与整数

检查某个数值是 float 而不是整数。

{% example %}
template: |
  {{ 21.5 is float }}
  {{ 42 is float }}
  {{ "21.5" is float }}
type: boolean
output: |
  true
  false
  false
{% endexample %}

### 检查计算结果类型

在格式化计算结果之前，先验证其类型。

{% example %}
template: |
  {% set result = 10 / 3 %}
  {% if result is float %}
    Result: {{ result | round(2) }}
  {% endif %}
type: string
output: "Result: 3.33"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
