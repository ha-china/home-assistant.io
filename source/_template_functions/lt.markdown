---
title: "小于测试：lt"
function_name: "lt"
description: "测试一个值是否小于另一个值。也称为 lessthan 或 <。"
available_as:
  - test
aliases:
  - lessthan
  - "<"
category: comparison
return_type: boolean
limited: true
since: "0.7"
related_functions:
  - le
  - gt
  - ge
  - eq
  - ne
---

`lt` 测试用于检查一个值是否严格小于另一个值。它也可以通过别名 `lessthan` 和 `<` 使用。与 `is` 搭配使用时，读起来很自然：`value is lt(other)`。

虽然你总是可以在条件中直接使用 `<`，但在使用 [`selectattr`](/home-assistant/template-functions/selectattr/)、[`select`](/home-assistant/template-functions/select/) 以及其他需要以字符串形式提供测试名称的类似过滤器时，`lt` 测试是必不可少的。这让你可以通过将值与上限进行比较来筛选集合，而无需编写显式循环。

{% include template_functions/usage.md %}

{% template_function_usage %}
test: |
  {% if 3 is lt(5) %}
    Less than
  {% endif %}
type: string
output: Less than
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
lt(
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
    要与之比较的值。
  required: true
  type: any
{% endfunction_parameters %}

## 别名

此测试还可以用作：
- `lessthan` - `value is lessthan(other)`
- `<` - 仅作为 [`select`](/home-assistant/template-functions/select/) 或 [`selectattr`](/home-assistant/template-functions/selectattr/) 中测试的名称，例如 `select("<", 20)`。`value is <(other)` 无法使用。

## 与 selectattr 一起使用

筛选低于某个阈值的实体，例如查找低电量的设备。

{% example %}
template: |
  {{
    states.sensor
    | selectattr("attributes.battery_level", "number")
    | selectattr("attributes.battery_level", "lt", 20)
    | map(attribute="name") | list
  }}
title: 低电量设备
type: list
output: "['Remote Control']"
{% endexample %}

## 需要知道的事项

- 实体（entity）状态始终是字符串，因此使用此测试比较状态时比较的是文本，而不是数字。例如，`"9"` 和 `"unavailable"` 都会被视为大于 `"25"`。请改为比较数值属性，或先使用 [`float`](/home-assistant/template-functions/float/) 转换状态。
- 如果实体没有该属性，或其值为 `None`，比较将引发错误。要跳过这些实体，请先添加 [`selectattr("attributes.battery_level", "number")`](/home-assistant/template-functions/number_test/)，如上面的示例所示。
- 这是严格比较。等于阈值的值不会通过。小于或等于请使用 [`le`](/home-assistant/template-functions/le/)。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 筛选低于限制的值

使用 [`select`](/home-assistant/template-functions/select/) 查找低于阈值的数字。

{% example %}
template: '{{ [10, 25, 30, 15, 40] | select("lt", 20) | list }}'
type: list
output: "[10, 15]"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
