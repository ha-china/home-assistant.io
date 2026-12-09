---
title: "对数：log"
function_name: "log"
description: "返回一个值的对数，可指定底数（默认为自然对数）。"
available_as:
  - function
  - filter
category: math
return_type: float
limited: true
since: "0.117"
related_functions:
  - e
  - sqrt
---

`log` 模板函数返回一个值的对数。默认情况下它计算自然对数（以 e 为底）。你可以指定其他底数，例如 10 表示常用对数，或 2 表示二进制对数。

这对于将跨越很大范围的{% term sensor %}数据缩放到更易于管理的范围非常有用。例如，声级传感器通常受益于对数缩放，或者你可能希望使用对数刻度来可视化数量级差异很大的能耗数据。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ log(10, 10) }}'
type: float
output: "1.0"

---
filter: '{{ 100 | log(10) }}'
type: float
output: "2.0"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
log(
    value: Any,
    base: Any = e,
    default: Any,
) -> float
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
value:
  description: >
    要计算对数的值。必须是正数。
  required: true
  type: float
base:
  description: >
    对数的底数。默认为 [`e`](/home-assistant/template-functions/e/)（欧拉数，约 2.718），即自然对数。使用 10 表示常用对数，或 2 表示二进制对数。
  required: false
  type: float
default:
  description: >
    计算失败时返回的值，例如 `0`。例如，当输入不是正数时计算会失败。如果省略 `default` 且计算失败，`log` 将抛出错误并导致模板失败。
  required: false
  type: any
{% endfunction_parameters %}

## 使用默认值

如果输入值可能不是正数，请提供默认值以避免错误。这样可以在传感器暂时不可用时防止你的{% term template %}出错。

{% example %}
template: |
  {{ log(states("sensor.sound_level") | float(0), 10, default=0) }}
type: float
output: "0"
{% endexample %}

## 需要了解的信息

- 默认底数为 [`e`](/home-assistant/template-functions/e/)，即自然对数。传入 `10` 表示常用对数，或 `2` 表示二进制对数。
- 零或负数输入会抛出错误，除非你提供了默认值。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 自然对数

当未指定底数时，将使用自然对数（以 [`e`](/home-assistant/template-functions/e/) 为底）。

{% example %}
template: |
  {{ log(e) }}
type: float
output: "1.0"
{% endexample %}

### 二进制对数

使用底数 2 进行二进制对数计算。

{% example %}
template: |
  {{ log(256, 2) }}
type: float
output: "8.0"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
