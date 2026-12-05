---
title: "对数字进行四舍五入：round"
function_name: "round"
description: "使用多种舍入方法将数值四舍五入到指定的小数位数。"
available_as:
  - filter
category: type
return_type: float
limited: true
since: "0.7"
related_functions:
  - float
  - int
  - multiply
  - add
---

`round` 过滤器将数值四舍五入到指定的小数位数。它是 Home Assistant 对标准 `round` 过滤器的重写版本，增加了对 `default` 参数和 `half` 舍入方法的支持。当舍入到零位小数时，它返回整数而不是浮点数。

在仪表盘或通知中显示 {% term sensor %} 值时，舍入是必不可少的。`21.456789` 的温度在仪表盘上并不实用；`21.5` 要好得多。同样，您可能希望将能源费用四舍五入到两位小数，或者将百分比显示为整数。`round` 过滤器支持四种舍入方法，以覆盖不同的使用场景，从标准舍入到始终向上或向下舍入。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ states("sensor.temperature") | float(0) | round(1) }}'
type: float
output: "21.5"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
round(
    value: Any,
    precision: int = 0,
    method: str = "common",
    default: Any,
) -> float | int | Any
```

### 函数参数

以下参数可以提供给此过滤器。

{% function_parameters %}
value:
  description: >
    要舍入的值。必须是数字或可以转换为浮点数的字符串。
  required: true
  type: any
precision:
  description: >
    要舍入到的小数位数。默认为 `0`，此时返回整数。
  required: false
  default: "0"
  type: integer
method:
  description: >
    要使用的舍入方法。可以是 `common`、`ceil`、`floor` 或 `half` 之一。默认为 `common`。
  required: false
  default: '"common"'
  type: string
default:
  description: >
    转换失败时返回的值，例如 `0`。如果省略 `default` 且转换失败，`round` 会引发错误，模板将失败。
  required: false
  type: any
{% endfunction_parameters %}

## 舍入方法

`round` 过滤器支持四种舍入方法：

### Common（默认）

默认方法使用 Python 内置的舍入方式，遵循"四舍六入五成双"（银行家舍入）策略。恰好位于两个数字中间的值会被舍入到最接近的偶数。

{% example %}
template: '{{ 21.456 | round(1) }}'
title: 舍入到 1 位小数
type: float
output: "21.5"
{% endexample %}

{% example %}
template: '{{ 2.5 | round(0) }}'
title: "银行家舍入：2.5 舍入到偶数"
type: integer
output: "2"
{% endexample %}

{% example %}
template: '{{ 2.7 | round(0) }}'
title: 高于中间点的值向上舍入
type: integer
output: "3"
{% endexample %}

{% example %}
template: '{{ 3.5 | round(0) }}'
title: "银行家舍入：3.5 向上舍入到偶数 4"
type: integer
output: "4"
{% endexample %}

### Ceil（始终向上舍入）

始终向上舍入到给定精度下的下一个值。

{% example %}
template: '{{ 21.1 | round(0, "ceil") }}'
title: 始终向上舍入
type: integer
output: "22"
{% endexample %}

### Floor（始终向下舍入）

始终向下舍入到给定精度下的前一个值。

{% example %}
template: '{{ 21.9 | round(0, "floor") }}'
title: 始终向下舍入
type: integer
output: "21"
{% endexample %}

### Half（舍入到最接近的 0.5）

将值舍入到最接近的 0.5 增量。这对于以半度为步长工作的恒温器和其他 {% term devices %} 非常有用。

{% example %}
template: '{{ 21.3 | round(0, "half") }}'
type: float
output: "21.5"
{% endexample %}

## 值得了解的信息

- 默认的 `common` 方法使用银行家舍入，其中 0.5 会舍入到最接近的偶数。因此 `2.5 | round` 的结果是 `2`，而不是 `3`。
- 当 `precision=0`（默认值）时，结果是整数。当精度非零时，结果是浮点数。
- `half` 方法舍入到最接近的 0.5，而不是最接近的整数。
- 例如，2.7 使用 common 和 ceil 时舍入为 3，使用 floor 时舍入为 2。
- 使用 half 时，将精度设置为 1 或更高以保留 .5：2.7 | round(1, 'half') 的结果是 2.5。当精度为 0 时，结果会被截断为整数，因此 2.7 | round(0, 'half') 的结果是 2

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 显示整洁的温度值

将温度传感器舍入到一位小数，以便在仪表盘上显示。

{% example %}
template: '{{ states("sensor.outdoor_temperature") | float(0) | round(1) }}'
type: float
output: "18.3"
{% endexample %}

### 为资源规划向上舍入

在计算需要多少物品时，始终向上舍入，以免数量不足。

{% example %}
template: |
  {{ (states("sensor.paint_area") | float(0) / 10) | round(0, "ceil") }}
title: 所需油漆罐数（每罐可覆盖 10 平方米）
type: integer
output: "4"
{% endexample %}

### 将费用舍入到两位小数

显示能源费用时保留恰好两位小数。

{% example %}
template: '{{ (states("sensor.energy_today") | float(0) * 0.25) | round(2) }}'
type: float
output: "3.47"
{% endexample %}

### 将恒温器设置到最接近的半度

将计算出的目标温度舍入到最接近的 0.5，以匹配恒温器接受的值。

{% example %}
action: |
  action:
    - action: climate.set_temperature
      target:
        entity_id: climate.living_room
      data:
        temperature: >
          {{
            states("sensor.desired_temperature")
            | float(20) | round(0, "half")
          }}
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
