---
title: "测试大于或等于：ge"
function_name: "ge"
description: "测试一个值是否大于或等于另一个值。也称为 >=。"
available_as:
  - test
aliases:
  - ">="
category: comparison
return_type: boolean
limited: true
since: "0.7"
related_functions:
  - gt
  - lt
  - le
  - eq
  - ne
---

`ge` 测试用于检查一个值是否大于或等于另一个值。它也可以通过别名 `>=` 使用。与 `is` 搭配使用时，读起来很自然：`value is ge(other)`。

虽然你始终可以在条件中直接使用 `>=`，但在配合 [`selectattr`](/home-assistant/template-functions/selectattr/)、[`select`](/home-assistant/template-functions/select/) 以及类似需要以字符串形式指定测试名称的过滤器时，`ge` 测试是必不可少的。这让你能够通过将属性值与最小阈值进行比较来筛选集合，而无需编写显式的循环。

{% include template_functions/usage.md %}

{% template_function_usage %}
test: |
  {% if 5 is ge(5) %}
    Greater or equal
  {% endif %}
type: string
output: Greater or equal
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
ge(
    value: Any,
    other: Any,
) -> bool
```

### 函数参数

以下参数可以提供给此函数。

{% function_parameters %}
value:
  description: >
    要测试的值。这是比较的左侧。
  required: true
  type: any
other:
  description: >
    用于比较的值。
  required: true
  type: any
{% endfunction_parameters %}

## 别名

此测试也可以用作：
- `>=` - 仅可作为 [`select`](/home-assistant/template-functions/select/) 或 [`selectattr`](/home-assistant/template-functions/selectattr/) 中的测试名称使用，例如 `select(">=", 25)`。`value is >=(other)` 不可用。

## 与 selectattr 配合使用

筛选属性达到或超过最小值的实体。

{% example %}
template: |
  {{
    states.sensor
    | selectattr("attributes.battery_level", "number")
    | selectattr("attributes.battery_level", "ge", 50)
    | map(attribute="name") | list
  }}
title: Devices with at least 50% battery
type: list
output: "['Phone', 'Tablet']"
{% endexample %}

## 须知

- 实体状态始终是字符串，因此用此测试比较状态时比较的是文本，而不是数字。例如，`"9"` 和 `"unavailable"` 都会被算作大于 `"25"`。请改为比较数值属性，或先用 [`float`](/home-assistant/template-functions/float/) 转换状态。
- 如果实体没有该属性，或者其值为 `None`，比较会引发错误。要跳过这些实体，请先添加 [`selectattr("attributes.battery_level", "number")`](/home-assistant/template-functions/number_test/)，如上面的示例所示。
- 不兼容类型之间的比较（例如数字和字符串）会引发错误。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 查找达到或超过最小值的值

使用 [`select`](/home-assistant/template-functions/select/) 查找所有达到或超过阈值的数字。

{% example %}
template: '{{ [10, 25, 30, 15, 40] | select("ge", 25) | list }}'
type: list
output: "[25, 30, 40]"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
