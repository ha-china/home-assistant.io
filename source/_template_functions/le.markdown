---
title: "小于或等于测试：le"
function_name: "le"
description: "测试一个值是否小于或等于另一个值。也称为 <=。"
available_as:
  - test
aliases:
  - "<="
category: comparison
return_type: boolean
limited: true
since: "0.7"
related_functions:
  - lt
  - gt
  - ge
  - eq
  - ne
---

`le` 测试用于检查一个值是否小于或等于另一个值。它也可以通过别名 `<=` 使用。与 `is` 一起使用时，读起来很自然：`value is le(other)`。

虽然你总是可以在条件中直接使用 `<=`，但在使用 [`selectattr`](/home-assistant/template-functions/selectattr/)、[`select`](/home-assistant/template-functions/select/) 以及其他需要以字符串形式提供测试名称的类似过滤器时，`le` 测试是必不可少的。这让你可以通过将值与最大阈值进行比较来筛选集合，而无需编写显式循环。

{% include template_functions/usage.md %}

{% template_function_usage %}
test: |
  {% if 5 is le(5) %}
    Less or equal
  {% endif %}
type: string
output: Less or equal
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
le(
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
- `<=` - 仅作为 [`select`](/home-assistant/template-functions/select/) 或 [`selectattr`](/home-assistant/template-functions/selectattr/) 中测试的名称使用，例如 `select("<=", 128)`。`value is <=(other)` 无法使用。

## 与 selectattr 一起使用

筛选等于或低于最大值的实体。

{% example %}
template: |
  {{
    states.light
    | selectattr("attributes.brightness", "number")
    | selectattr("attributes.brightness", "le", 128)
    | map(attribute="name") | list
  }}
title: Dimly lit rooms
type: list
output: "['Hallway', 'Bedroom']"
{% endexample %}

## 需要知道的事项

- 实体（entity）状态始终是字符串，因此使用此测试比较状态时比较的是文本，而不是数字。例如，`"9"` 和 `"unavailable"` 都会被视为大于 `"25"`。请改为比较数值属性，或者先用 [`float`](/home-assistant/template-functions/float/) 转换状态。
- 如果实体没有该属性，或者其值为 `None`，比较将引发错误。要跳过这些实体，请先添加 [`selectattr("attributes.brightness", "number")`](/home-assistant/template-functions/number_test/)，如上面的示例所示。
- 不兼容类型之间的比较（例如数字和字符串）会引发错误。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 查找等于或低于最大值的值

使用 [`select`](/home-assistant/template-functions/select/) 查找等于或低于某个限制的所有数字。

{% example %}
template: '{{ [10, 25, 30, 15, 40] | select("le", 25) | list }}'
type: list
output: "[10, 25, 15]"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
