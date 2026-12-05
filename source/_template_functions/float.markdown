---
title: "转换为浮点数：float"
function_name: "float"
description: "将值转换为浮点数，转换失败时可返回可选的默认值。"
available_as:
  - function
  - filter
category: type
return_type: float
limited: true
since: "0.7"
related_functions:
  - int
  - is_number
  - round
  - bool
---

`float` 模板函数将值转换为浮点数。如果值无法转换，它会返回你提供的默认值，而不是抛出错误。这种"宽容"的行为使得它可以安全地用于有时可能为 `unavailable` 或 `unknown` 的 {% term sensor %} 值。

在 Home Assistant 中，所有 {% term entity %} 状态都以字符串形式存储，即使它们表示的是数字。这意味着 `states("sensor.temperature")` 返回的是 `21.5`（字符串），而不是 `21.5`（数字）。在对状态值进行任何数学运算之前，例如将其与阈值比较、将值相加或在计算中使用它，你必须先将其转换为数字。`float` 函数（或过滤器）是执行此操作的标准方法。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ float("21.5") }}'
type: float
output: "21.5"

---
filter: '{{ states("sensor.temperature") | float }}'
type: float
output: "21.5"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
float(
    value: Any,
    default: Any,
) -> float | Any
```

### 函数参数

以下参数可以提供给此函数。

{% function_parameters %}
value:
  description: >
    要转换为浮点数的值。表示数字的字符串（如 `21.5`）会被转换。非数值会抛出错误，除非提供了默认值。
  required: true
  type: any
default:
  description: >
    转换失败时返回的值，例如 `0`。如果省略 `default` 且转换失败，`float` 会抛出错误并导致模板失败。最好始终设置 `default`。
  required: false
  type: any
{% endfunction_parameters %}

## 使用默认值

由于 {% term sensor %} 状态可能是 `unavailable` 或 `unknown`，请始终提供默认值，以防止你的 {% term template %} 失效。

{% example %}
template: '{{ states("sensor.temperature") | float(0) }}'
title: 使用默认值的安全转换
type: float
output: "21.5"
{% endexample %}

如果传感器状态为 `unavailable`，这将返回 `0` 而不是抛出错误。

## 为什么需要转换

Home Assistant 中所有实体状态都是字符串。如果不进行转换，比较和数学运算会产生意外结果或错误：

{% example %}
template: '{{ states("sensor.temperature") | float > 25 }}'
title: 将传感器值与阈值进行比较
type: boolean
output: "false"
{% endexample %}

## 需要知道的事项

- 不提供默认值时，转换失败会抛出错误，可能导致模板失效。从实体状态读取值时，请始终传递默认值。
- 当输入为 `None`、`unavailable`、`unknown` 或任何无法转换的值时，会返回默认值。
- 默认值不必是数字。当你想要一个可读的回退值时，传递像 `"unknown"` 这样的字符串是有效的。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 计算温差

计算室内和室外温度之间的差值。

{% example %}
template: |
  {{
    (states("sensor.indoor_temperature") | float(0))
    - (states("sensor.outdoor_temperature") | float(0))
  }}
type: float
output: "5.3"
{% endexample %}

### 在自动化 {% term trigger %} 中使用

当用电量超过阈值时触发。`float` 过滤器确保字符串状态作为数字进行比较。

{% example %}
automation: |
  trigger:
    - trigger: template
      value_template: >
        {{ states("sensor.power_usage") | float(0) > 3000 }}
{% endexample %}

### 在通知中使用回退值进行转换

发送包含传感器值的 {% term notification %}，如果传感器不可用，则使用可读的回退值。

{% example %}
action: |
  action:
    - action: notify.mobile
      data:
        message: >
          The humidity is
          {{ states("sensor.humidity") | float("unknown") }}%
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
