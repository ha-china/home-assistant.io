---
title: "测试是否在序列中：in"
function_name: "in"
description: "测试某个值是否包含在序列中。"
available_as:
  - test
category: type
return_type: boolean
limited: true
since: "0.7"
related_functions:
  - eq
  - contains
  - sequence
  - select
---

`in` 测试检查某个值是否包含在给定序列（列表、元组或字符串）中。如果找到该值则返回 `true`，否则返回 `false`。使用 `value is in(sequence)` 执行检查。

当你想要检查某个 {% term entity %} 的状态是否匹配多个可能值之一，或筛选集合时，此测试很有用。虽然你可以在条件中直接使用 Python 的 `in` 运算符（`if state in ["on", "off"]`），但 `in` 测试可用于期望测试名称的过滤器，例如 [`select`](/home-assistant/template-functions/select/) 和 [`reject`](/home-assistant/template-functions/reject/)。

{% include template_functions/usage.md %}

{% template_function_usage %}
test: |
  {% if "on" is in(["on", "off", "idle"]) %}
    Found in list
  {% endif %}
type: string
output: "Found in list"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
in(
    value: Any,
    seq: Sequence,
) -> bool
```

### 函数参数

以下参数可提供给此测试。

{% function_parameters %}
value:
  description: >
    要在序列中搜索的值。
  required: true
  type: any
seq:
  description: >
    要在其中搜索的序列（列表、元组或字符串）。
  required: true
  type: list
{% endfunction_parameters %}

## 注意事项

- 字符串成员判断区分大小写。`"ON" is in(["on", "off"])` 为 `false`。
- 对于字符串，这会检查子字符串是否存在，而不是进行整词匹配。
- 与 Python 的 `in` 运算符不同，这是一个 Jinja 测试，因此它可作为 [`select`](/home-assistant/template-functions/select/) 和 [`reject`](/home-assistant/template-functions/reject/) 中的过滤器参数使用。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 检查状态是否为多个值之一

验证某个 {% term sensor %} 的状态是否匹配预期的一组值。

{% example %}
template: |
  {% set state = states("climate.thermostat") %}
  {% if state is in(["heat", "cool", "auto"]) %}
    Climate is active: {{ state }}
  {% else %}
    Climate is idle
  {% endif %}
type: string
output: "Climate is active: heat"
{% endexample %}

### 检查字符串中的子字符串

`in` 测试也适用于字符串，会检查子字符串成员关系。

{% example %}
template: '{{ "error" is in("Connection error occurred") }}'
type: boolean
output: "true"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
