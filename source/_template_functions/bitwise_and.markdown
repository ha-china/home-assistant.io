---
title: "按位与：bitwise_and"
function_name: "bitwise_and"
description: "对两个值执行按位与运算。"
available_as:
  - function
  - filter
category: math
return_type: int
limited: true
since: "2023.1"
related_functions:
  - bitwise_or
  - bitwise_xor
---

`bitwise_and` 模板函数对两个整数值执行按位与运算。只有当输入值中对应的两个位都为 1 时，结果中的该位才被设置为 1。

当处理使用位掩码（bitmask）通信状态或配置的{% term devices %}时，这非常有用。例如，某些{% term sensors %}会将多个标志打包到一个整数值中上报，你可以使用 `bitwise_and` 检查某个特定标志位是否已设置。它也有助于从寄存器值中屏蔽出特定的位。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ bitwise_and(7, 3) }}'
type: int
output: "3"

---
filter: '{{ 7 | bitwise_and(3) }}'
type: int
output: "3"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
bitwise_and(
    first_value: Any,
    second_value: Any,
) -> int
```

### 函数参数

可以向此函数提供以下参数。

{% function_parameters %}
first_value:
  description: >
    用于 AND 运算的第一个整数值。
  required: true
  type: integer
second_value:
  description: >
    用于 AND 运算的第二个整数值。
  required: true
  type: integer
{% endfunction_parameters %}

## 须知

- 两个输入都必须是整数。请先用 [`int`](/home-assistant/template-functions/int/) 转换状态字符串。
- 要测试某个特定位是否已设置，请将结果与位掩码或零进行比较。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 检查状态位

检查传感器状态寄存器中的第 2 位（值为 4）是否已设置。

{% example %}
template: |
  {% set status = states("sensor.device_status") | int %}
  {{ bitwise_and(status, 4) > 0 }}
type: boolean
output: "True"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
