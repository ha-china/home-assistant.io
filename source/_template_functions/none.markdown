---
title: "Test if none: none"
function_name: "none"
description: "测试一个值是否为 None。"
available_as:
  - test
category: type
return_type: boolean
limited: true
since: "0.7"
related_functions:
  - defined
  - undefined
  - default
  - has_value
---

`none` 测试用于检查一个值是否为 `None`。如果该值为 `None`，则返回 `true`，否则返回 `false`。

在 Home Assistant 中，`None` 可能出现在多种情况下：{% term entity %}（实体）上不存在的属性、不返回任何内容的函数，或被显式设置为 `None` 的变量。测试 `None` 与测试 [`undefined`](/home-assistant/template-functions/undefined/) 不同：一个变量可以是已定义的，但其值为 `None`。此测试可帮助您区分"未设置"和"设置为空"。

{% include template_functions/usage.md %}

{% template_function_usage %}
test: |
  {% if value is none %}
    Value is None
  {% endif %}
type: string
output: "Value is None"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
none(
    value: Any,
) -> bool
```

### 函数参数

以下参数可以提供给此测试。

{% function_parameters %}
value:
  description: >
    要测试的值。如果该值为 `None`，则返回 `true`。
  required: true
  type: any
{% endfunction_parameters %}

## 良好实践

- 这与 [`undefined`](/home-assistant/template-functions/undefined/) 不同。一个变量可以是已定义的，但仍然为 `None`。
- 字符串 `"None"` 不会通过此测试，只有实际的 `None` 值才会通过。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 检查缺失的属性

在使用 {% term entity %}（实体）属性之前，先测试该属性是否存在。

{% example %}
template: |
  {% if state_attr("climate.thermostat", "preset_mode") is none %}
    No preset mode available
  {% else %}
    Preset: {{ state_attr("climate.thermostat", "preset_mode") }}
  {% endif %}
type: string
output: "No preset mode available"
{% endexample %}

### 防止计算中出现 None

在执行数学运算之前，确保值不是 `None`。

{% example %}
template: |
  {% set temp = state_attr("weather.home", "temperature") %}
  {% if temp is none %}
    Temperature unavailable
  {% else %}
    {{ temp | round(1) }} degrees
  {% endif %}
type: string
output: "21.5 degrees"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
