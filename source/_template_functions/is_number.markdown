---
title: "测试值是否为数字：is_number"
function_name: "is_number"
description: "测试某个值是否可以转换为有限数字。"
available_as:
  - function
  - filter
  - test
category: type
return_type: boolean
limited: true
since: "2021.12"
related_functions:
  - float
  - int
  - has_value
  - typeof
---

`is_number` 模板函数测试某个值是否可以转换为有效的有限浮点数。如果该值是数字则返回 `true`，否则返回 `false`。像 `infinity` 和 `NaN` 这样的值不被视为数字，会返回 `false`。

这是一项安全检查，在对可能不是数字的值进行数学运算之前，你应该使用它。Home Assistant 中的{% term Entity %}状态随时可能为 `unavailable`、`unknown` 或其他非数字字符串。在未先检查的情况下对这些值进行数学运算会导致错误。通过先用 `is_number` 进行测试，你可以让逻辑分支分别处理数字和非数字的情况。它在 {% jinja %}{% if %}{% endjinja %} 块中作为模板测试也同样有用。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ is_number("21.5") }}'
type: boolean
output: "true"

---
filter: '{{ states("sensor.temperature") | is_number }}'
type: boolean
output: "true"

---
test: |
  {% if states("sensor.temperature") is is_number %}
    It is a number!
  {% endif %}
type: string
output: "It is a number!"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
is_number(
    value: Any,
) -> bool
```

### 函数参数

可以将以下参数提供给此函数。

{% function_parameters %}
value:
  description: >
    要测试的值。如果该值可以转换为有限浮点数，则返回 `true`。对于非数字字符串、`None`、`infinity` 和 `NaN`，返回 `false`。
  required: true
  type: any
{% endfunction_parameters %}

## 什么算作数字

该函数会尝试将值转换为浮点数。如果转换成功且结果为有限数字（不是 `infinity` 或 `NaN`），则返回 `true`。

{% example %}
template: |
  {{ is_number(42) }}
  {{ is_number("21.5") }}
  {{ is_number("unavailable") }}
  {{ is_number("inf") }}
title: Various inputs
type: boolean
output: |
  true
  true
  false
  false
{% endexample %}

## 须知

- 对于 `unavailable`、`unknown`、`infinity` 和 `NaN` 返回 `false`，这能捕获数学运算中常见的不安全情况。
- 布尔值会通过此测试，因为 Python 将 `True` 和 `False` 视为 `1` 和 `0`。
- 像 `"21.5"` 这样的数字字符串会通过。此项检查的是可转换性，而非当前类型。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 保护计算

仅在传感器值确实是数字时才进行数学运算。

{% example %}
template: |
  {% if states("sensor.power_usage") | is_number %}
    {{ states("sensor.power_usage") | float * 0.25 }}
  {% else %}
    Sensor is not reporting a number
  {% endif %}
type: string
output: "62.5"
{% endexample %}

### 将列表筛选为仅含数字的值

在处理多个{% term sensors %}时，在计算平均值之前，请过滤掉所有未报告数字的项。

{% example %}
template: |
  {{
    ["21.5", "unavailable", "19.8", "unknown"]
    | select("is_number")
    | map("float")
    | list
    | average
  }}
type: float
output: "20.65"
{% endexample %}

### 在自动化条件中使用

仅在传感器报告有效数字时才继续执行。

{% example %}
automation: |
  condition:
    - condition: template
      value_template: >
        {{ states("sensor.wind_speed") | is_number }}
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
