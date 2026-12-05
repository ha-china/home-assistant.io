---
title: "在范围之间重新映射数值：remap"
function_name: "remap"
description: "将一个数值从一个数字范围重新映射到另一个范围，支持可选的步进和边界处理。"
available_as:
  - function
  - filter
category: math
return_type: float
limited: true
since: "2025.5"
related_functions:
  - clamp
  - wrap
---

`remap` 模板函数将一个值从一个数字范围映射到另一个范围。给它一个值及其原始范围，再加上目标范围，它就会返回按比例映射的结果。例如，0-100 范围内的值 50 会映射到 0-255 范围内的 127.5。

每当您需要将{% term sensor %}读数从一个刻度转换为另一个刻度时，这都非常有用。例如，您可以将 0-100% 的亮度值重新映射到灯具所期望的 0-255 范围，将温度从一个单位范围转换为另一个单位范围，或者将 0-1023 的模拟传感器读数映射为有意义的百分比。可选的 `steps` 和 `edges` 参数让您可以对量化和越界行为进行细粒度控制。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ remap(50, 0, 100, 0, 255) }}'
type: float
output: "127.5"

---
filter: '{{ 50 | remap(0, 100, 0, 255) }}'
type: float
output: "127.5"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
remap(
    value: Any,
    in_min: Any,
    in_max: Any,
    out_min: Any,
    out_max: Any,
    *,
    steps: int = 0,
    edges: str = "none",
) -> float
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
value:
  description: >
    要重新映射的值。必须是数字。
  required: true
  type: float
in_min:
  description: >
    输入范围的最小值。必须是数字。
  required: true
  type: float
in_max:
  description: >
    输入范围的最大值。必须是数字。
  required: true
  type: float
out_min:
  description: >
    输出范围的最小值。必须是数字。
  required: true
  type: float
out_max:
  description: >
    输出范围的最大值。必须是数字。
  required: true
  type: float
steps:
  description: >
    如果大于 0，则将输出量化为指定数量的离散步数。例如，`steps=4` 将输出范围划分为 4 个相等的区间。默认为 0（连续输出）。
  required: false
  type: integer
edges:
  description: >
    控制如何处理超出输入范围的输入值。接受以下四个选项之一：`none`（默认）不进行特殊处理，允许将超出范围的值线性外推到输出范围。`clamp` 在映射之前将超出范围的输入值限制到最近的边界。`wrap` 将超出范围的输入值在输入范围内循环折返。`mirror` 将超出范围的输入值反射回输入范围。
  required: false
  type: string
{% endfunction_parameters %}

## 边界处理选项

`edges` 参数决定当输入值超出输入范围时会发生什么。

- **`none`**（默认）：超出输入范围的值会被线性外推。0-100 输入范围中的值 120 会按比例映射到超出输出范围的位置。
- **`clamp`**：在映射之前将值限制到输入范围的边界。0-100 输入范围中的值 120 会被视为 100。
- **`wrap`**：值循环折返。0-100 输入范围中的值 120 在映射之前会折返为 20。
- **`mirror`**：值被反射回范围内。0-100 输入范围中的值 120 在映射之前会镜像为 80。

{% example %}
template: |
  {{ remap(120, 0, 100, 0, 255, edges="clamp") }}
type: float
output: "255.0"
{% endexample %}

## 使用 steps 进行量化输出

`steps` 参数将输出划分为离散的区间。当您需要结果对齐到特定级别而不是连续值时，这非常有用。

{% example %}
template: |
  {{ remap(33, 0, 100, 0, 255, steps=4) }}
type: float
output: "63.75"
{% endexample %}

## 需要了解的事项

- 默认情况下，超出范围的输入会被外推到输出范围之外。传入 `edges="clamp"` 可将结果限制在输出范围内。
- 输出范围可以反向设置，这会产生反转的映射。
- 使用 `steps` 时，输出会被量化为离散区间，这对于调光步进或离散的传感器级别非常有用。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 将传感器百分比重新映射为亮度

将 0-100% 的传感器值转换为灯具所期望的 0-255 亮度范围。

{% example %}
template: |
  {{
    remap(
      states("sensor.ambient_light_pct") | float,
      0, 100, 0, 255
    )
  }}
type: float
output: "127.5"
{% endexample %}

### 使用 wrap 边界处理进行重新映射

将超出范围的值循环折返。这可以使输出平滑地循环。

{% example %}
template: |
  {{ remap(450, 0, 360, 0, 100, edges="wrap") }}
type: float
output: "25.0"
{% endexample %}

### 使用 mirror 边界处理进行重新映射

将超出范围的值反射回范围内，产生乒乓效果。

{% example %}
template: |
  {{ remap(120, 0, 100, 0, 255, edges="mirror") }}
type: float
output: "204.0"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
