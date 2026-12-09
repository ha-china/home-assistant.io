---
title: "大于测试：gt"
function_name: "gt"
description: "测试一个值是否大于另一个值。也称为 greaterthan 或 >。"
available_as:
  - test
aliases:
  - greaterthan
  - ">"
category: comparison
return_type: boolean
limited: true
since: "0.7"
related_functions:
  - ge
  - lt
  - le
  - eq
  - ne
---

`gt` 测试用于检查一个值是否严格大于另一个值。它也可以通过别名 `greaterthan` 和 `>` 使用。与 `is` 搭配使用时，读起来很自然：`value is gt(other)`。

虽然你总是可以在条件中直接使用 `>`，但在使用 [`selectattr`](/home-assistant/template-functions/selectattr/)、[`select`](/home-assistant/template-functions/select/) 以及其他需要以字符串形式传入测试名称的类似过滤器时，`gt` 测试是必不可少的。这让你无需编写显式循环即可通过比较属性值来过滤集合。

{% include template_functions/usage.md %}

{% template_function_usage %}
test: |
  {% if 10 is gt(5) %}
    Greater
  {% endif %}
type: string
output: Greater
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
gt(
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
- `greaterthan` - `value is greaterthan(other)`
- `>` - 仅作为 [`select`](/home-assistant/template-functions/select/) 或 [`selectattr`](/home-assistant/template-functions/selectattr/) 中测试的名称，例如 `select(">", 25)`。`value is >(other)` 无法使用。

## 与 selectattr 一起使用

筛选数值属性超过阈值的实体。

{% example %}
template: |
  {{
    states.sensor
    | selectattr("attributes.battery_level", "number")
    | selectattr("attributes.battery_level", "gt", 25)
    | map(attribute="name") | list
  }}
title: 电量超过 25% 的设备
type: list
output: "['Phone', 'Tablet']"
{% endexample %}

## 需要知道的事项

- 实体（entity）状态始终是字符串，因此使用此测试比较状态时比较的是文本，而不是数字。例如，`"9"` 和 `"unavailable"` 都会被视为大于 `"25"`。请改为比较数值属性，或先使用 [`float`](/home-assistant/template-functions/float/) 转换状态。
- 如果实体没有该属性，或其值为 `None`，比较将引发错误。要跳过这些实体，请先添加 [`selectattr("attributes.battery_level", "number")`](/home-assistant/template-functions/number_test/)，如上面的示例所示。
- 这是严格比较。等于阈值的值不会通过。如需大于或等于，请使用 [`ge`](/home-assistant/template-functions/ge/)。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 筛选超过阈值的值

使用 [`select`](/home-assistant/template-functions/select/) 查找超过限制的数字。

{% example %}
template: '{{ [10, 25, 30, 15, 40] | select("gt", 20) | list }}'
type: list
output: "[25, 30, 40]"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
