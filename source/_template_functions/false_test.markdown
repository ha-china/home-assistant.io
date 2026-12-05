---
title: "测试是否为 false：false"
function_name: "false"
description: "测试某个值是否为 false。"
available_as:
  - test
category: type
return_type: boolean
limited: true
since: "0.7"
related_functions:
  - true_test
  - boolean_test
  - bool
  - sameas
---

`false` 测试检查一个值是否为 `false`。它执行严格同一性检查，这意味着只有布尔值 `false` 会通过。像 `0`、`""`、`none` 以及字符串 `"false"` 这样的值不会匹配。

当你需要验证某个值明确是布尔值 `false` 而不仅仅是假值时，这很有用。在 Home Assistant 中，{% term entity %} 属性可以是真正的布尔值，而此测试可让你检查精确的 `false` 值，而不会意外匹配 `0` 或空字符串等其他假值类型。

{% include template_functions/usage.md %}

{% template_function_usage %}
test: |
  {% if false is false %}
    It is false
  {% endif %}
type: string
output: "It is false"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
false(
    value: Any,
) -> bool
```

### 函数参数

以下参数可提供给此测试。

{% function_parameters %}
value:
  description: >
    要测试的值。仅当该值为布尔值 `false` 时返回 `true`。
  required: true
  type: any
{% endfunction_parameters %}

## 注意事项

- 这是严格同一性测试。只有布尔值 `false` 会通过，而 `0`、空字符串和 `None` 不会。
- 实体状态是字符串，因此 `states("switch.x") is false` 始终为 `false`。请改用 `is_state("switch.x", "off")`。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 严格布尔值检查

只有布尔值 `false` 会通过；像 `0` 或 `` 这样的假值不会。

{% example %}
template: |
  {{ false is false }}
  {{ 0 is false }}
  {{ "" is false }}
type: boolean
output: |
  true
  false
  false
{% endexample %}

### 验证布尔属性

检查 {% term entity %} 属性明确为 `false`。

{% example %}
template: |
  {% set charging = state_attr("sensor.phone", "is_charging") %}
  {% if charging is false %}
    Phone is not charging
  {% endif %}
type: string
output: "Phone is not charging"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
