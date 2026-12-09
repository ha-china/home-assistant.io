---
title: "测试是否未定义：undefined"
function_name: "undefined"
description: "测试变量是否未定义。"
available_as:
  - test
category: type
return_type: boolean
limited: true
since: "0.7"
related_functions:
  - defined
  - none
  - default
---

`undefined` 测试用于检查某个变量是否未在当前模板上下文中定义。如果该变量不存在，则返回 `true`；如果已被赋值，则返回 `false`。它是 [`defined`](/home-assistant/template-functions/defined/) 的反义测试。

当你想显式检测缺失的变量并处理缺失的情况时，这非常有用。例如，当某个特定变量未被提供时，你可能希望设置一个默认值，或者跳过模板中的某一部分。虽然 [`default`](/home-assistant/template-functions/default/) 在处理回退值时通常更简洁，但 `undefined` 让你可以通过 {% jinja %}{% if %}{% endjinja %} 块获得完全的控制。

{% include template_functions/usage.md %}

{% template_function_usage %}
test: |
  {% if my_variable is undefined %}
    Variable is missing
  {% endif %}
type: string
output: "Variable is missing"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
undefined(
    value: Any,
) -> bool
```

### 函数参数

以下参数可以提供给此测试。

{% function_parameters %}
value:
  description: >
    要测试的变量。如果该变量在当前上下文中未定义，则返回 `true`。
  required: true
  type: any
{% endfunction_parameters %}

## 背景知识

- 被显式设置为 `none` 的变量仍然算是已定义，因此此测试对其返回 `false`。要检查这种情况，请使用 `is none`。
- 适用于模板宏或脚本中调用者可能传入也可能不传入参数的场景。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 为缺失的数据提供回退逻辑

当可选变量未被提供时，提供替代内容。

{% example %}
template: |
  {% if custom_greeting is undefined %}
    Welcome home!
  {% else %}
    {{ custom_greeting }}
  {% endif %}
type: string
output: "Welcome home!"
{% endexample %}

### 跳过可选部分

仅在所需数据可用时才渲染某个部分。

{% example %}
template: |
  Status report:
  {% if details is undefined %}
    No additional details available.
  {% else %}
    {{ details }}
  {% endif %}
type: string
output: |
  Status report:
    No additional details available.
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
