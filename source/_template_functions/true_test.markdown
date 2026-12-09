---
title: "测试是否为真：true"
function_name: "true"
description: "测试一个值是否为 true。"
available_as:
  - test
category: type
return_type: boolean
limited: true
since: "0.7"
related_functions:
  - false_test
  - boolean_test
  - bool
  - sameas
---

`true` 测试用于检查一个值是否为 `true`。它执行严格的同一性检查，也就是说只有布尔值 `true` 才能通过。像 `1`、`true` 或非空字符串这样的值都无法匹配。

当你需要验证一个值是否严格为布尔值 `true`，而不仅仅是一个真值（truthy value）时，这个测试非常有用。在 Home Assistant 中，{% term entity %} 属性可以是真正的布尔值，而这个测试让你能够精确检查 `true` 值，而不会意外匹配其他真值类型。

{% include template_functions/usage.md %}

{% template_function_usage %}
test: |
  {% if true is true %}
    It is true
  {% endif %}
type: string
output: "It is true"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
true(
    value: Any,
) -> bool
```

### 函数参数

以下参数可以提供给此测试。

{% function_parameters %}
value:
  description: >
    要测试的值。仅当该值为布尔值 `true` 时才返回 `true`。
  required: true
  type: any
{% endfunction_parameters %}

## 良好实践

- 这是一个严格的同一性检查。像 `1`、`"yes"` 或非空列表这样的真值无法通过。如果你想要更宽松的匹配，请使用 [`boolean`](/home-assistant/template-functions/boolean_test/)。
- 字符串 `"true"` 不是布尔值 `true`。实体状态始终是字符串，因此将状态与此测试进行比较总是返回 `false`。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 严格的布尔值检查

只有布尔值 `true` 能通过；像 `1` 或 `true` 这样的真值无法通过。

{% example %}
template: |
  {{ true is true }}
  {{ 1 is true }}
  {{ "true" is true }}
type: boolean
output: |
  true
  false
  false
{% endexample %}

### 验证布尔值属性

检查某个 {% term entity %} 属性是否严格为 `true`。

{% example %}
template: |
  {% set locked = state_attr("lock.front_door", "is_jammed") %}
  {% if locked is true %}
    Door is jammed!
  {% endif %}
type: string
output: "Door is jammed!"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
