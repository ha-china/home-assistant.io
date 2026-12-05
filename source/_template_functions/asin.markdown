---
title: "反正弦（逆正弦）：asin"
function_name: "asin"
description: "返回某个值的反正弦（逆正弦），单位为弧度。"
available_as:
  - function
  - filter
category: math
return_type: float
limited: true
since: "0.117"
related_functions:
  - sin
  - acos
  - atan
  - atan2
---

`asin` 模板函数返回某个值的反正弦（逆正弦）。结果以弧度为单位，范围为 [-pi/2, pi/2]。输入必须介于 -1 和 1 之间。

当你需要将比值转换回角度时，这很有用。例如，给定一个归一化的 {% term sensor %} 读数，你可以还原出生成该读数所用的原始角度。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ asin(1) }}'
type: float
output: "1.5707963267948966"

---
filter: '{{ 1 | asin }}'
type: float
output: "1.5707963267948966"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
asin(
    value: Any,
    default: Any,
) -> float
```

### 函数参数

以下参数可以提供给此函数。

{% function_parameters %}
value:
  description: >
    要计算反正弦的值。必须是数值，且介于 -1 和 1 之间。
  required: true
  type: float
default:
  description: >
    如果计算失败时要返回的值，例如 `0`。例如，当输入超出范围或不是数值时，计算会失败。如果省略 `default` 且计算失败，`asin` 会引发错误，模板也会失败。
  required: false
  type: any
{% endfunction_parameters %}

## 注意事项

- 超出 -1 到 1 范围的输入会引发错误，除非提供默认值。
- 结果是弧度。乘以 `180 / pi` 可转换为度。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 使用默认值

如果输入可能超出范围或不是数值，请提供默认值以避免错误。这样当 {% term sensor %} 暂时不可用时，可以避免你的 {% term template %} 出错。

{% example %}
template: '{{ asin(states("sensor.ratio"), default=0) }}'
type: float
output: "0"
{% endexample %}

### 将反正弦转换为度

将结果从弧度转换为度，使其更易读。

{% example %}
template: '{{ (asin(0.5) * 180 / pi) | round(1) }}'
type: float
output: "30.0"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
