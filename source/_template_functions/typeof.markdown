---
title: "获取值的类型：typeof"
function_name: "typeof"
description: "以字符串形式返回值的类型名称。"
available_as:
  - function
  - filter
category: type
return_type: string
limited: true
since: "2023.4"
related_functions:
  - is_number
  - float
  - int
  - bool
---

`typeof` 模板函数以字符串形式返回值的类型名称。它会告诉你正在处理的数据类型，例如 `str`、`int`、`float`、`list`、`dict` 或 `bool`。这是该值的 Python 类名。

这主要用于调试 {% term templates %}。当模板的行为不符合预期时，通常是因为值的类型与你假设的不同。例如，你可能认为传感器值是数字，但实际上它是字符串。或者你期望是列表的属性实际上是 `None`。使用 `typeof` 可以让你在运行时检查实际的类型，从而弄清楚发生了什么，并编写正确的转换或比较。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ typeof(42) }}'
type: string
output: "int"

---
filter: '{{ states("sensor.temperature") | typeof }}'
type: string
output: "str"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
typeof(
    value: Any,
) -> str
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
value:
  description: >
    要返回其类型名称的值。以字符串形式返回 Python 类名。
  required: true
  type: any
{% endfunction_parameters %}

## 常见类型名称

以下是你最常遇到的类型名称：

- `str` 表示文本（例如，`hello` 或 `states("...")` 的结果）
- `int` 表示整数（例如，`42` 或 `states("...") | int`）
- `float` 表示小数（例如，`21.5` 或 `states("...") | float`）
- `bool` 表示 `true` 或 `false`
- `list` 表示值列表（例如，`[1, 2, 3]`）
- `dict` 表示映射（例如，`{"a": 1}`）
- `NoneType` 表示 `None`

## 注意事项

- 结果是 Python 类名，例如 `str`、`int` 或 `NoneType`。它们不是 Jinja 或 YAML 的类型名称。
- 所有实体（entity）状态都是 `str`，无论它们看起来像什么。返回 `21.5` 的温度传感器在转换之前仍然报告为 `str`。
- 主要用于调试。在生产模板中，建议使用类型测试（如 `is number`）或转换函数（如 [`float`](/home-assistant/template-functions/float/)）。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 调试传感器状态类型

检查状态值的类型。由于所有实体状态都是字符串，这确认了在进行数学运算之前需要进行类型转换。

{% example %}
template: |
  State type: {{ states("sensor.temperature") | typeof }}
  After float: {{ (states("sensor.temperature") | float) | typeof }}
type: string
output: |
  State type: str
  After float: float
{% endexample %}

### 检查属性的类型

{% term Entity %} 属性可以是各种类型。使用 `typeof` 来检查你正在处理的内容。

{% example %}
template: '{{ state_attr("climate.living_room", "hvac_modes") | typeof }}'
type: string
output: "list"
{% endexample %}

### 基于类型的条件逻辑

在 {% term template %} 中以不同方式处理不同的类型。

{% example %}
template: |
  {% set val = state_attr("sensor.data", "reading") %}
  {% if val | typeof == "list" %}
    Got {{ val | length }} items
  {% else %}
    Single value: {{ val }}
  {% endif %}
type: string
output: "Got 3 items"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
