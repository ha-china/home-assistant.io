---
title: "测试是否为布尔值：boolean"
function_name: "boolean"
description: "测试某个值是否为布尔类型。"
available_as:
  - test
category: type
return_type: boolean
limited: true
since: "0.7"
related_functions:
  - bool
  - true_test
  - false_test
  - typeof
---

`boolean` 测试用于检查某个值是否为布尔值（`true` 或 `false`）。如果该值是布尔类型，则返回 `true`；对于任何其他类型（包括像 `true` 这样的字符串或像 `1` 这样的整数），则返回 `false`。

当你需要在处理某个值之前验证其类型时，这很有用。在 Home Assistant 中，{% term entity %} 状态始终是字符串，但属性可以是真正的布尔值。如果你需要区分真正的布尔值和看起来像布尔值的字符串，此测试可以让你检查实际类型。

{% include template_functions/usage.md %}

{% template_function_usage %}
test: |
  {% if true is boolean %}
    It is a boolean
  {% endif %}
type: string
output: "It is a boolean"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
boolean(
    value: Any,
) -> bool
```

### 函数参数

可以向此测试提供以下参数。

{% function_parameters %}
value:
  description: >
    要测试的值。如果该值是布尔类型（`true` 或 `false`），则返回 `true`。
  required: true
  type: any
{% endfunction_parameters %}

## 须知

- 只有真正的布尔值 `true` 和 `false` 才能通过此测试。像 `"true"` 这样的字符串和像 `1` 这样的整数不能通过。
- 实体状态始终是字符串，因此此测试永远不会在原始的 `states(...)` 结果上成功。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 区分布尔值与字符串

检查某个值是否实际上是布尔值，而不是字符串表示形式。

{% example %}
template: |
  {{ true is boolean }}
  {{ "true" is boolean }}
type: boolean
output: |
  true
  false
{% endexample %}

### 验证属性类型

在直接使用某个 {% term entity %} 属性之前，验证它是真正的布尔值。

{% example %}
template: |
  {% set val = state_attr("switch.device", "is_locked") %}
  {% if val is boolean %}
    Lock state: {{ val }}
  {% else %}
    Unexpected type
  {% endif %}
type: string
output: "Lock state: True"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
