---
title: "动态调用函数：apply"
function_name: "apply"
description: "以某个值作为参数调用函数，让你可以把任意函数传入需要过滤器（filter）的地方。"
available_as:
  - function
  - filter
  - test
category: functional
return_type: any
limited: true
since: "2024.11"
related_functions:
  - as_function
  - iif
---

`apply` 模板函数以某个值作为第一个参数调用另一个函数，并可以传入你提供的额外参数。它让你可以把函数交给通常需要过滤器（filter）或测试（test）的地方，例如 [`map`](/home-assistant/template-functions/map/)、[`select`](/home-assistant/template-functions/select/) 或 [`reject`](/home-assistant/template-functions/reject/)。

当你想对列表中的每一项运行自定义函数（用 [`as_function`](/home-assistant/template-functions/as_function/) 构建的函数）或内置函数时，就可以使用 `apply`。大多数模板并不需要它。当你有一些可复用的逻辑，想应用到多个值上而不必编写完整的 `for` 循环时，它就派上用场了。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ apply(5, float) }}'
type: float
output: "5.0"

---
filter: '{{ 5 | apply(float) }}'
type: float
output: "5.0"

---
test: |
  {% if "5" is apply(is_number) %}
    It's a number
  {% endif %}
type: string
output: "It's a number"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
apply(
    value: Any,
    fn: Callable,
    *args: Any,
    **kwargs: Any,
) -> Any
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
value:
  description: >
    作为第一个参数传递给函数的值（例如，来自传感器的数字，或列表中的一项）。
  required: true
  type: any
fn:
  description: >
    要调用的函数。可以是任意内置模板函数、过滤器，或用 [`as_function`](/home-assistant/template-functions/as_function/) 包装的宏（macro）。
  required: true
  type: any
args:
  description: >
    在值之后传递给函数的额外位置参数。例如，`apply(5, float, 0)` 会调用 `float(5, 0)`。
  required: false
  type: any
kwargs:
  description: >
    传递给函数的额外关键字参数，以 `name=value` 对的形式书写。
  required: false
  type: any
{% endfunction_parameters %}

## 将 apply 与 map 结合使用

`apply` 与 [`map`](/home-assistant/template-functions/map/) 结合使用时最为有用，可用于转换值列表。你可以把任意函数传给 `map("apply", fn)`，它会对列表中的每一项运行该函数。

{% example %}
template: '{{ [1, 2, 3] | map("apply", float) | list }}'
title: 将列表项转换为浮点数
type: list
output: "[1.0, 2.0, 3.0]"
{% endexample %}

## 将 apply 作为测试与 select 结合使用

当作为测试（test）使用时，`apply` 让你可以用任意函数作为谓词来筛选条目。

{% example %}
template: '{{ ["3", "abc", "7"] | select("apply", is_number) | list }}'
title: 筛选出是数字的值
type: list
output: '["3", "7"]'
{% endexample %}

## 值得了解的信息

- 额外参数会跟在值之后传递，因此 `apply(5, float, 0)` 会调用 `float(5, 0)`，并将 `0` 用作默认值。
- 适用于内置模板函数、过滤器，以及用 [`as_function`](/home-assistant/template-functions/as_function/) 包装的宏，但不适用于任意的 Python 可调用对象。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 对传感器值应用自定义函数

将 `apply` 与 [`as_function`](/home-assistant/template-functions/as_function/) 结合使用，可以对值列表运行自定义宏。

{% example %}
template: |
  {% macro macro_celsius_to_f(value, returns) %}
    {{ returns(value * 9 / 5 + 32) }}
  {% endmacro %}
  {% set c_to_f = as_function(macro_celsius_to_f) %}
  {{ [0, 20, 100] | map("apply", c_to_f) | list }}
type: list
output: "[32.0, 68.0, 212.0]"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
