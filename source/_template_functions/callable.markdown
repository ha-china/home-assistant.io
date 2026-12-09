---
title: "测试是否可调用：callable"
function_name: "callable"
description: "测试一个值是否可调用（即函数或方法）。"
available_as:
  - test
category: type
return_type: boolean
limited: true
since: "0.7"
related_functions:
  - defined
  - typeof
---

`callable` 测试用于检查一个值是否可调用，也就是能否作为函数被调用。对于函数、方法以及其他可调用对象，它返回 `true`；对于字符串、数字和列表等普通值，它返回 `false`。

在典型的 Home Assistant 模板用法中，你很少需要检查某个东西是否可调用。不过，当你使用模板宏，或者需要在尝试调用某个值之前确认它是一个函数时，这个测试会很有用。

{% include template_functions/usage.md %}

{% template_function_usage %}
test: |
  {% if range is callable %}
    range is callable
  {% endif %}
type: string
output: "range is callable"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
callable(
    value: Any,
) -> bool
```

### 函数参数

可以向此测试提供以下参数。

{% function_parameters %}
value:
  description: >
    要测试的值。如果该值能作为函数调用，则返回 `true`。
  required: true
  type: any
{% endfunction_parameters %}

## 须知

- 大多数模板值都不是可调用的。这个测试主要在处理通过 [`as_function`](/home-assistant/template-functions/as_function/) 包装的宏时有用。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 检查各种值

函数是可调用的，但普通值不是。

{% example %}
template: |
  {{ range is callable }}
  {{ "hello" is callable }}
  {{ 42 is callable }}
type: boolean
output: |
  true
  false
  false
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
