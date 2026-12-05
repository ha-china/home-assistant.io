---
title: "反余弦：acos"
function_name: "acos"
description: "返回一个值的反余弦（arc cosine），单位为弧度。"
available_as:
  - function
  - filter
category: math
return_type: float
limited: true
since: "0.117"
related_functions:
  - cos
  - asin
  - atan
  - atan2
---

`acos` 模板函数返回一个值的反余弦（arc cosine）。结果以弧度表示，范围为 [0, pi]。输入值必须介于 -1 和 1 之间。

当你需要将比值转换回角度时，这个函数非常有用。例如，你可以根据 {% term sensor %} 数据得出的两个方向向量来确定它们之间的角度。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ acos(0.5) }}'
type: float
output: "1.0471975511965979"

---
filter: '{{ 0.5 | acos }}'
type: float
output: "1.0471975511965979"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
acos(
    value: Any,
    default: Any,
) -> float
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
value:
  description: >
    要计算反余弦的值。必须为数值，且介于 -1 和 1 之间。
  required: true
  type: float
default:
  description: >
    计算失败时返回的值，例如 `0`。例如，当输入超出范围或不是数值时，计算会失败。如果省略 `default` 且计算失败，`acos` 将抛出错误并导致模板失败。
  required: false
  type: any
{% endfunction_parameters %}

## 注意事项

- 输入超出 -1 到 1 的范围会抛出错误，除非你提供了默认值。
- 结果以弧度表示。乘以 `180 / pi` 可转换为角度。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 使用默认值

如果输入可能超出范围或不是数值，请提供默认值以避免错误。这样即使 {% term sensor %} 暂时不可用，你的 {% term template %} 也不会出错。

{% example %}
template: '{{ acos(states("sensor.ratio"), default=0) }}'
type: float
output: "0"
{% endexample %}

### 将反余弦转换为角度

将结果从弧度转换为角度，使其更易于阅读。

{% example %}
template: '{{ (acos(0.5) * 180 / pi) | round(1) }}'
type: float
output: "60.0"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
