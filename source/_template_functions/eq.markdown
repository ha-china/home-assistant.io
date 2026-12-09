---
title: "测试相等：eq"
function_name: "eq"
description: "测试两个值是否相等。也称为 equalto 或 ==。"
available_as:
  - test
aliases:
  - equalto
  - "=="
category: comparison
return_type: boolean
limited: true
since: "0.7"
related_functions:
  - ne
  - gt
  - ge
  - lt
  - le
---

`eq` 测试用于检查两个值是否相等。它也可以通过别名 `equalto` 和 `==` 使用。与 `is` 一起使用时，读起来很自然：`value is eq(other)`。

虽然你始终可以在 {% jinja %}{% if %}{% endjinja %} 条件中直接使用 `==`，但在配合 [`selectattr`](/home-assistant/template-functions/selectattr/)、[`rejectattr`](/home-assistant/template-functions/rejectattr/)、[`select`](/home-assistant/template-functions/select/) 和 [`reject`](/home-assistant/template-functions/reject/) 使用时，`eq` 测试就变得必不可少。这些过滤器要求以字符串形式提供测试名称，而 `eq` 让你无需编写循环即可根据相等性过滤集合。

{% include template_functions/usage.md %}

{% template_function_usage %}
test: |
  {% if 5 is eq(5) %}
    Equal
  {% endif %}
type: string
output: Equal
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
eq(
    value: Any,
    other: Any,
) -> bool
```

### 函数参数

可以向此函数提供以下参数。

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
- `equalto` - `value is equalto(other)`
- `==` - 仅作为 [`select`](/home-assistant/template-functions/select/) 或 [`selectattr`](/home-assistant/template-functions/selectattr/) 中的测试名称，例如 `selectattr("state", "==", "on")`。`value is ==(other)` 不可行。

## 与 selectattr 配合使用

`eq` 最常见的用法是按属性值过滤对象列表。

{% example %}
template: |
  {{
    states.light
    | selectattr("state", "eq", "on")
    | map(attribute="name") | list
  }}
title: 查找所有处于开启状态的灯
type: list
output: "['Living Room', 'Kitchen']"
{% endexample %}

## 须知

- 数字和字符串即使看起来相同，也会被比较为不相等。`"5" is eq(5)` 为 `false`。
- 实体状态始终是字符串。要比较状态，请使用字符串，例如 `selectattr("state", "eq", "5")`。数字 `5` 不匹配状态 `"5"`。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 按状态过滤实体

查找所有当前处于关闭状态的二进制传感器。

{% example %}
template: |
  {{
    states.binary_sensor
    | selectattr("state", "eq", "off")
    | map(attribute="entity_id") | list
  }}
type: list
output: "['binary_sensor.front_door', 'binary_sensor.garage']"
{% endexample %}

### 比较列表中的值

使用 [`select`](/home-assistant/template-functions/select/) 查找匹配特定值的项目。

{% example %}
template: '{{ [1, 2, 3, 2, 1] | select("eq", 2) | list }}'
type: list
output: "[2, 2]"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
