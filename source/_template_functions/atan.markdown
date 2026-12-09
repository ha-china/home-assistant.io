---
title: "反正切（逆正切）：atan"
function_name: "atan"
description: "返回一个值的反正切（逆正切），单位为弧度。"
available_as:
  - function
  - filter
category: math
return_type: float
limited: true
since: "0.117"
related_functions:
  - tan
  - asin
  - acos
  - atan2
---

`atan` 模板函数返回一个值的反正切（逆正切）。结果以弧度为单位，范围为 [-pi/2, pi/2]。与 [`atan2`](/home-assistant/template-functions/atan2/) 不同，此函数接受单个值，无法区分象限。

这对于将斜率或比率转换回角度很有用，例如根据上升量除以水平距离的 {% term sensor %} 数据计算倾斜角度。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ atan(1) }}'
type: float
output: "0.7853981633974483"

---
filter: '{{ 1 | atan }}'
type: float
output: "0.7853981633974483"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
atan(
    value: Any,
    default: Any,
) -> float
```

### 函数参数

以下参数可提供给此函数。

{% function_parameters %}
value:
  description: >
    要计算反正切的值。必须为数值。
  required: true
  type: float
default:
  description: >
    计算失败时要返回的值，例如 `0`。例如，如果输入不是数值，计算会失败。如果省略 `default` 且计算失败，`atan` 会引发错误，模板也会失败。
  required: false
  type: any
{% endfunction_parameters %}

## 须知

- 由于符号信息丢失，无法区分象限。当需要四个象限中的正确角度时，请使用 [`atan2`](/home-assistant/template-functions/atan2/)。
- 结果以弧度为单位。乘以 `180 / pi` 可转换为度。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 使用默认值

如果输入可能不是数值，请提供默认值以避免错误。这样当 {% term sensor %} 暂时不可用时，你的 {% term template %} 不会中断。

{% example %}
template: '{{ atan(states("sensor.slope"), default=0) }}'
type: float
output: "0"
{% endexample %}

### 将反正切转换为度

将斜率比率（上升量除以水平距离）转换为以度为单位的角。

{% example %}
template: '{{ (atan(1) * 180 / pi) | round(1) }}'
type: float
output: "45.0"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
