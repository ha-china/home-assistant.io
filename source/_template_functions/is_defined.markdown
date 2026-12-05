---
title: "要求值已定义：is_defined"
function_name: "is_defined"
description: "如果值未定义则强制产生模板错误，确保变量在使用前已存在。"
available_as:
  - filter
category: type
return_type: any
limited: true
since: "0.7"
related_functions:
  - has_value
  - typeof
  - is_number
---

`is_defined` 过滤器检查一个值是否未定义，如果未定义则强制产生模板错误。如果值已定义，则原样通过。这是一种安全机制，用于尽早发现拼写错误和缺失的变量，而不是让它们静默地产生空字符串。

默认情况下，Home Assistant 对未定义变量的处理比较宽松，这意味着拼写错误的变量名会产生一个空字符串而不是错误。虽然这对较小的 {% term templates %} 很方便，但会使调试变得非常困难。如果你写的是 {% jinja %}{{ sensr.temperature }}{% endjinja %} 而不是 {% jinja %}{{ sensor.temperature }}{% endjinja %}，你会得到一个空白值，却没有任何迹象表明出了问题。`is_defined` 过滤器让你可以针对特定变量选择启用严格检查，从而立即得到指向问题的错误。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ my_variable | is_defined }}'
type: any
output: "the value of my_variable"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
is_defined(
    value: Any,
) -> Any
```

### 函数参数

以下参数可以提供给此过滤器。

{% function_parameters %}
value:
  description: >
    要检查的值。如果该值是一个 `Undefined` 对象，则会引发错误。否则，该值将原样返回。
  required: true
  type: any
{% endfunction_parameters %}

## 工作原理

当你在模板中引用一个不存在的变量时，它会变成一个 `Undefined` 对象。通常，它会静默地渲染为空字符串。`is_defined` 过滤器会检测到这种情况并改为引发错误，使问题显现出来。

{% example %}
template: '{{ my_var | is_defined }}'
title: "如果 my_var 不存在则引发错误"
{% endexample %}

{% tip %}

此过滤器在 {% term scripts %} 和 {% term automations %} 中最为有用，因为在那里变量是从外部传入的。它帮助你发现所需变量未被提供的情况。

{% endtip %}

## 注意事项

- 它会对未定义的输入引发错误，这与大多数过滤器相反。请有意地使用它来强制要求变量必须存在。
- 设置为 `None` 的值被视为已定义，会无错误地通过。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 校验脚本变量

在使用之前，确保所需的变量已传入 {% term script %}。

{% example %}
action: |
  action:
    - action: notify.mobile
      data:
        message: >
          Reminder: {{ message | is_defined }}
{% endexample %}

如果在调用脚本时未提供 `message` 变量，这将引发一个明确的错误，而不是发送一条空通知。

### 保护多个变量

在模板开头对你所依赖的每个变量应用 `is_defined`。

{% example %}
template: |
  {% set name = target_name | is_defined %}
  {% set room = target_room | is_defined %}
  {{ name }} is in the {{ room }}
type: string
output: "Alice is in the Kitchen"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
