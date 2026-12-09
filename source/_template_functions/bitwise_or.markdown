---
title: "按位 OR：bitwise_or"
function_name: "bitwise_or"
description: "对两个值执行按位 OR 运算。"
available_as:
  - function
  - filter
category: math
return_type: int
limited: true
since: "2023.1"
related_functions:
  - bitwise_and
  - bitwise_xor
---

`bitwise_or` 模板函数对两个整数值执行按位 OR 运算。如果输入值中对应的至少一个位为 1，则结果中的每个位都设置为 1。

当你需要将多个状态标志组合成单个值，或在位掩码中设置特定位时，这很有用。例如，如果不同的 {% term sensors %} 各自报告一个标志位，而你想将它们组合成单个状态寄存器，`bitwise_or` 可以让你将它们合并在一起。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ bitwise_or(5, 3) }}'
type: int
output: "7"

---
filter: '{{ 5 | bitwise_or(3) }}'
type: int
output: "7"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
bitwise_or(
    first_value: Any,
    second_value: Any,
) -> int
```

### 函数参数

可以向此函数提供以下参数。

{% function_parameters %}
first_value:
  description: >
    The first integer value for the OR operation.
  required: true
  type: integer
second_value:
  description: >
    The second integer value for the OR operation.
  required: true
  type: integer
{% endfunction_parameters %}

## 须知

- 两个输入都必须是整数。请先用 [`int`](/home-assistant/template-functions/int/) 转换状态字符串。
- 像 `0b0010` 这样的二进制字面量可用，并且可以让位标志更易读。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 组合状态标志

将两个标志值组合成单个位掩码。

{% example %}
template: |
  {% set flag_a = 0b0010 %}
  {% set flag_b = 0b0100 %}
  {{ bitwise_or(flag_a, flag_b) }}
type: int
output: "6"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
