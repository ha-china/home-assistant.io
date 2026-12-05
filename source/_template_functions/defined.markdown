---
title: "测试是否已定义：defined"
function_name: "defined"
description: "测试某个变量是否已定义（而非未定义）。"
available_as:
  - test
category: type
return_type: boolean
limited: true
since: "0.7"
related_functions:
  - undefined
  - none
  - default
  - is_defined
---

`defined` 测试用于检查某个变量是否已在当前模板上下文中定义。如果变量存在则返回 `true`，如果未定义则返回 `false`。

当处理可能存在也可能不存在的变量时，此测试通常用来防止出错。例如，{% term trigger %} 变量仅在 {% term automation %} 上下文中可用，而传递给脚本的可选变量并不总是会被设置。在访问变量之前先用 `defined` 进行测试，可以避免"未定义"错误，并让你据此分支处理逻辑。

{% include template_functions/usage.md %}

{% template_function_usage %}
test: |
  {% if my_variable is defined %}
    Variable exists: {{ my_variable }}
  {% endif %}
type: string
output: "Variable exists: hello"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
defined(
    value: Any,
) -> bool
```

### 函数参数

可以向此测试提供以下参数。

{% function_parameters %}
value:
  description: >
    要测试的变量。如果该变量在当前上下文中已定义，则返回 `true`。
  required: true
  type: any
{% endfunction_parameters %}

## 须知

- 检查变量是否存在于当前上下文中，而不是检查它是否具有非空值。
- 设置为 `None` 的变量会通过此测试。若要同时过滤掉这类变量，请使用 `is not none`。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 防护式访问触发器变量

仅当 {% term trigger %} 数据可用时才访问它。

{% example %}
template: |
  {% if trigger is defined %}
    Triggered by: {{ trigger.entity_id }}
  {% else %}
    No trigger context
  {% endif %}
type: string
output: "No trigger context"
{% endexample %}

### 检查可选脚本变量

优雅地处理 {% term script %} 中的可选变量。

{% example %}
template: |
  {% if message is defined %}
    {{ message }}
  {% else %}
    Default notification text
  {% endif %}
type: string
output: "Default notification text"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
