---
title: "测试不等于：ne"
function_name: "ne"
description: "测试两个值是否不相等。也称为 !=。"
available_as:
  - test
aliases:
  - "!="
category: comparison
return_type: boolean
limited: true
since: "0.7"
related_functions:
  - eq
  - gt
  - ge
  - lt
  - le
---

`ne` 测试用于检查两个值是否不相等。它也可以通过别名 `!=` 使用。与 `is` 一起使用时，读起来很自然：`value is ne(other)`。

虽然你总是可以在条件中直接使用 `!=`，但 `ne` 测试在与 [`selectattr`](/home-assistant/template-functions/selectattr/)、[`rejectattr`](/home-assistant/template-functions/rejectattr/)、[`select`](/home-assistant/template-functions/select/) 和 [`reject`](/home-assistant/template-functions/reject/) 一起使用时特别有用。这些过滤器需要一个字符串形式的测试名称，而 `ne` 让你无需编写循环即可过滤掉匹配特定值的条目。

{% include template_functions/usage.md %}

{% template_function_usage %}
test: |
  {% if 5 is ne(3) %}
    Not equal
  {% endif %}
type: string
output: Not equal
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
ne(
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
- `!=` - 仅作为 [`select`](/home-assistant/template-functions/select/) 或 [`selectattr`](/home-assistant/template-functions/selectattr/) 中测试的名称，例如 `selectattr("state", "!=", "off")`。`value is !=(other)` 不起作用。

## 与 selectattr 一起使用

过滤状态不是特定值的实体。这对于查找处于意外或非默认状态的实体非常有用。

{% example %}
template: |
  {{
    states.light
    | selectattr("state", "ne", "off")
    | map(attribute="name") | list
  }}
title: 查找未关闭的灯
type: list
output: "['Living Room', 'Kitchen']"
{% endexample %}

## 需要知道的事

- 数字和字符串即使看起来相同也不相等。`"5" is ne(5)` 的结果是 `true`。
- 与 [`selectattr`](/home-assistant/template-functions/selectattr/) 一起使用时特别有用，可以跳过处于特定状态（如 `unavailable`）的实体。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 排除不可用的实体

从列表中过滤掉不可用的实体。

{% example %}
template: |
  {{
    states.sensor
    | selectattr("state", "ne", "unavailable")
    | map(attribute="entity_id") | list
  }}
type: list
output: "['sensor.temperature', 'sensor.humidity']"
{% endexample %}

### 从列表中移除特定值

使用 [`reject`](/home-assistant/template-functions/reject/) 移除等于特定值的条目。

{% example %}
template: '{{ [1, 0, 3, 0, 5] | reject("eq", 0) | list }}'
type: list
output: "[1, 3, 5]"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
