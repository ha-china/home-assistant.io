---
title: "测试是否为整数：integer"
function_name: "integer"
description: "测试某个值是否为整数类型。"
available_as:
  - test
category: type
return_type: boolean
limited: true
since: "0.7"
related_functions:
  - int
  - float_test
  - number_test
  - typeof
---

`integer` 测试用于检查某个值是否为整数。如果该值为整数类型则返回 `true`，对于任何其他类型则返回 `false`，包括浮点数以及包含数字字符的字符串。

当你需要确认某个值明确为整数而非浮点数或字符串时，此测试非常有用。例如，某些 {% term entity %} 属性对于离散计数（如已连接设备的数量）会返回整数，而其他属性对于测量值则返回浮点数。此测试可让你在继续进行类型特定逻辑之前确认类型。

{% include template_functions/usage.md %}

{% template_function_usage %}
test: |
  {% if 42 is integer %}
    It is an integer
  {% endif %}
type: string
output: "It is an integer"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
integer(
    value: Any,
) -> bool
```

### 函数参数

可以向此测试提供以下参数。

{% function_parameters %}
value:
  description: >
    要测试的值。如果该值为整数类型则返回 `true`。
  required: true
  type: any
{% endfunction_parameters %}

## 须知

- 布尔值无法通过此测试。`true` 和 `false` 均返回 `false`。
- 像 `"42"` 这样的数字字符串无法通过。请先使用 [`int`](/home-assistant/template-functions/int/) 进行转换。如需检查文本是否包含数字，请使用 [`is_number`](/home-assistant/template-functions/is_number/) 测试。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 区分整数与浮点数

检查某个数值是否明确为整数。

{% example %}
template: |
  {{ 42 is integer }}
  {{ 42.0 is integer }}
  {{ "42" is integer }}
type: boolean
output: |
  true
  false
  false
{% endexample %}

### 在整数运算前进行验证

在使用某个值进行需要整数的运算之前，确保该值为整数。

{% example %}
template: |
  {% set count = state_attr("sensor.devices", "count") %}
  {% if count is integer %}
    {{ count }} devices connected
  {% else %}
    Invalid count
  {% endif %}
type: string
output: "5 devices connected"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
