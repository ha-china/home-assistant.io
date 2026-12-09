---
title: "测试是否为集合：set"
function_name: "set"
description: "测试一个值是否为集合（set）。"
available_as:
  - test
category: type
return_type: boolean
limited: true
since: "2023.11"
related_functions:
  - set
  - typeof
---

`set` 测试用于检查一个值是否为集合（set），即无序的唯一值集合。对于集合它返回 `true`，对于其他所有内容（包括列表、元组、字典和字符串）则返回 `false`。

Jinja 没有针对集合的内置测试，模板也没有集合的字面量语法。你可以使用 [`set`](https://www.home-assistant.io/template-functions/set/) 函数创建集合，而且 Home Assistant 返回的某些值本身就是集合，例如设备的标识符和连接。此测试让你可以在使用集合特有的功能（如去除重复项或比较集合）之前先检查类型。

{% include template_functions/usage.md %}

{% template_function_usage %}
test: |
  {% if set([1, 2, 3]) is set %}
    It is a set
  {% endif %}
type: string
output: "It is a set"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
set(
    value: Any,
) -> bool
```

### 函数参数

此测试可以接受以下参数。

{% function_parameters %}
value:
  description: >
    要测试的值。如果该值是集合，则返回 `true`。
  required: true
  type: any
{% endfunction_parameters %}

## 良好实践

- 只有真正的集合才能通过测试。列表、元组、字典和字符串都不能。要检查这些值的类型，请使用 [`typeof`](/home-assistant/template-functions/typeof/)。
- 集合没有固定顺序，并且每个值只保存一次。
- 要将一个值转换为集合，请使用 [`set`](https://www.home-assistant.io/template-functions/set/) 函数。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 区分集合与其他值

检查一个值是集合，而不是列表、元组或字符串。

{% example %}
template: |
  {{ set([1, 2, 2, 3]) is set }}
  {{ [1, 2, 3] is set }}
  {{ (1, 2, 3) is set }}
  {{ "abc" is set }}
type: boolean
output: |
  true
  false
  false
  false
{% endexample %}

### 仅在需要时转换为集合

将列表转换为集合以去除重复项，但保持已有的集合不变。

{% example %}
template: |
  {% set values = [1, 2, 2, 3] %}
  {% set unique = values if values is set else set(values) %}
  {{ unique | count }}
type: integer
output: 3
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
