---
title: "按位异或：bitwise_xor"
function_name: "bitwise_xor"
description: "对两个值执行按位异或（XOR，exclusive OR）运算。"
available_as:
  - function
  - filter
category: math
return_type: int
limited: true
since: "2023.1"
related_functions:
  - bitwise_and
  - bitwise_or
---

`bitwise_xor` 模板函数对两个整数值执行按位异或（XOR，exclusive OR）运算。结果中的每一位仅当输入值中对应的两位恰好有一位为 1 时才置为 1。

这对于翻转位掩码中的特定位，或比较两个状态值以找出哪些位不同很有用。例如，你可以比较某个 {% term device %} 的当前状态寄存器与先前状态寄存器，以检测哪些标志发生了变化。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ bitwise_xor(5, 3) }}'
type: int
output: "6"

---
filter: '{{ 5 | bitwise_xor(3) }}'
type: int
output: "6"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
bitwise_xor(
    first_value: Any,
    second_value: Any,
) -> int
```

### 函数参数

以下参数可以提供给此函数。

{% function_parameters %}
first_value:
  description: >
    用于 XOR 运算的第一个整数值。
  required: true
  type: integer
second_value:
  description: >
    用于 XOR 运算的第二个整数值。
  required: true
  type: integer
{% endfunction_parameters %}

## 注意事项

- 两个输入都必须是整数。请先用 [`int`](/home-assistant/template-functions/int/) 转换状态字符串。
- 将一个值与自身进行异或运算会得到零，这是检测两个值是否相同的快捷方法。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 检测变化的位

比较两个状态值以找出哪些位发生了变化。

{% example %}
template: |
  {% set old_status = 0b1010 %}
  {% set new_status = 0b1100 %}
  {{ bitwise_xor(old_status, new_status) }}
type: int
output: "6"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
