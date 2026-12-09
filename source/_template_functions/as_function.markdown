---
title: "将宏转换为函数：as_function"
function_name: "as_function"
description: "将模板宏转换为可复用的函数，你可以将其传递给 map、select 和 reject。"
available_as:
  - function
  - filter
category: functional
return_type: callable
limited: true
since: "2024.11"
related_functions:
  - apply
  - iif
---

`as_function` 模板函数接收一个模板宏，并将其转换为一个可复用、能产生值的函数。宏本身只能输出文本，这限制了你可以用它的结果做的事情。用 `as_function` 将其包装后，你就能得到一个真正的函数，可以传递给 [`map`](/home-assistant/template-functions/map/)、[`select`](/home-assistant/template-functions/select/)、[`reject`](/home-assistant/template-functions/reject/)，或存储在变量中以供后续使用。

当你编写了一段可复用的逻辑（通常是在宏中），并希望在值列表上运行它，或将其用作自定义测试时，就会用到 `as_function`。对于大多数模板来说，内置的过滤器和函数已经足够了。你包装的宏必须接收一个特殊的 `returns` 参数。在宏内部，调用 `returns(value)` 来表示"这就是函数应当返回的内容"。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: |
  {% macro macro_double(value, returns) %}
    {{ returns(value * 2) }}
  {% endmacro %}
  {{ as_function(macro_double)(5) }}
type: integer
output: "10"

---
filter: |
  {% macro macro_double(value, returns) %}
    {{ returns(value * 2) }}
  {% endmacro %}
  {{ macro_double | as_function }}
type: callable
output: "<function double>"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
as_function(
    macro: Macro,
) -> Callable
```

### 函数参数

以下参数可以提供给此函数。

{% function_parameters %}
macro:
  description: >
    一个接收 `returns` 参数的模板宏。在宏内部，调用 `returns(value)`，传入你希望结果函数返回的任何内容。
  required: true
  type: any
{% endfunction_parameters %}

## 编写兼容的宏

宏必须接受一个 `returns` 参数。调用 `returns()` 并传入你希望函数产生的值。宏的名称按惯例以 `macro_` 为前缀；该前缀会从结果函数的名称中移除。

{% example %}
template: |
  {% macro macro_add_ten(value, returns) %}
    {{ returns(value + 10) }}
  {% endmacro %}
  {% set add_ten = as_function(macro_add_ten) %}
  {{ add_ten(5) }}
title: 基本用法
type: integer
output: "15"
{% endexample %}

## 与 map 搭配使用

转换之后，该函数可与 [`map`](/home-assistant/template-functions/map/) 无缝配合来转换列表。

{% example %}
template: |
  {% macro macro_format_temp(value, returns) %}
    {{ returns(value | round(1) ~ "°C") }}
  {% endmacro %}
  {% set format_temp = as_function(macro_format_temp) %}
  {{ [21.456, 19.8, 22.123] | map("apply", format_temp) | list }}
title: 格式化温度
type: list
output: "['21.5°C', '19.8°C', '22.1°C']"
{% endexample %}

## 须知

- 宏必须包含一个 `returns` 参数，并在结尾调用 `returns(value)`。如果没有该调用，函数将产生 `None`。
- 惯例的 `macro_` 名称前缀会从结果函数中移除，因此 `macro_double` 会变成 `double`。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 用于 select 的自定义过滤器

创建一个用于测试某个值是否在范围内的函数，然后将其与 [`select`](/home-assistant/template-functions/select/) 搭配使用来筛选列表。

{% example %}
template: |
  {% macro macro_in_range(value, low, high, returns) %}
    {{ returns(low <= value <= high) }}
  {% endmacro %}
  {% set in_range = as_function(macro_in_range) %}
  {{ [15, 22, 30, 18, 25] | select("apply", in_range, 20, 26) | list }}
type: list
output: "[22, 25]"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
