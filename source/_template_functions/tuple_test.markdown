---
title: "Test if tuple: tuple"
function_name: "tuple"
description: "测试一个值是否为元组（tuple）。"
available_as:
  - test
category: type
return_type: boolean
limited: true
since: "2023.11"
related_functions:
  - tuple
  - typeof
---

`tuple` 测试用于检查一个值是否为元组（tuple），即一组固定的值序列，例如一对坐标。对于元组它返回 `true`，对于其他所有值（包括列表、集合、字典和字符串）则返回 `false`。

Jinja 没有内置的元组测试。Home Assistant 中有些值是元组，而元组的行为与列表不同：它在创建后无法更改，并且可以用作字典的键。这个测试让你在依赖这些行为之前先检查类型。

{% include template_functions/usage.md %}

{% template_function_usage %}
test: |
  {% if (1, 2, 3) is tuple %}
    It is a tuple
  {% endif %}
type: string
output: "It is a tuple"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
tuple(
    value: Any,
) -> bool
```

### 函数参数

以下参数可以提供给此测试。

{% function_parameters %}
value:
  description: >
    要测试的值。如果该值是元组，则返回 `true`。
  required: true
  type: any
{% endfunction_parameters %}

## 背景知识

- 只有元组类型的值才能通过测试。列表、集合、字典和字符串都不能。要检查其他值的类型，请使用 [`typeof`](/home-assistant/template-functions/typeof/)。
- 要将一个值转换为元组，请使用 [`tuple`](/home-assistant/template-functions/tuple/) 函数。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 区分元组与其他值

检查一个值是元组，而不是列表、集合或字符串。

{% example %}
template: |
  {{ (52.5, 13.4) is tuple }}
  {{ [52.5, 13.4] is tuple }}
  {{ set([52.5, 13.4]) is tuple }}
  {{ "52.5, 13.4" is tuple }}
type: boolean
output: |
  true
  false
  false
  false
{% endexample %}

### 仅当值为元组时才使用它

在确认一对坐标是元组之后，再读取它的各个部分。

{% example %}
template: |
  {% set coords = tuple([52.5, 13.4]) %}
  {% if coords is tuple %}
    Latitude {{ coords[0] }}, longitude {{ coords[1] }}
  {% endif %}
type: string
output: "Latitude 52.5, longitude 13.4"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
