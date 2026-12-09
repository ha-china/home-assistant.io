---
title: "Test if list: list"
function_name: "list"
description: "测试一个值是否为列表。"
available_as:
  - test
category: type
return_type: boolean
limited: true
since: "2023.11"
related_functions:
  - list
  - typeof
---

`list` 测试用于检查一个值是否为列表。对于列表它返回 `true`，对于其他所有内容（包括元组、集合、字典和字符串）则返回 `false`。

Jinja 没有针对列表的内置测试。如果没有这个测试，你需要编写一个很长的检查，例如 `value is iterable and value is not string and value is not mapping`，而且这样的检查仍然会匹配元组和集合。当一个值可能是单个项目或列表时（例如实体（entity）属性），这个测试非常有用，因为你需要对每种情况分别处理。

{% include template_functions/usage.md %}

{% template_function_usage %}
test: |
  {% if [1, 2, 3] is list %}
    It is a list
  {% endif %}
type: string
output: "It is a list"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
list(
    value: Any,
) -> bool
```

### 函数参数

以下参数可以提供给这个测试。

{% function_parameters %}
value:
  description: >
    要测试的值。如果该值是列表，则返回 `true`。
  required: true
  type: any
{% endfunction_parameters %}

## 良好实践

- 只有列表类型的值才能通过。元组、集合、字典和字符串都不能。要测试这些类型，请使用 [`tuple`](/home-assistant/template-functions/tuple_test/) 和 [`set`](/home-assistant/template-functions/set_test/) 测试，对于字典请使用 [`mapping`](/home-assistant/template-functions/mapping/) 测试。
- 要接受任意值集合，请使用 [`iterable`](/home-assistant/template-functions/iterable/) 测试。字符串也是可迭代的，因此如果要排除字符串，请将其与 `is not string` 结合使用。
- 要将一个值转换为列表，请使用 [`list`](/home-assistant/template-functions/list/) 过滤器。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 区分列表与其他值

检查一个值是列表，而不是元组、字符串或字典。

{% example %}
template: |
  {{ [1, 2, 3] is list }}
  {{ (1, 2, 3) is list }}
  {{ "abc" is list }}
  {{ {"a": 1} is list }}
type: boolean
output: |
  true
  false
  false
  false
{% endexample %}

### 处理单个项目或列表

仅当值还不是列表时才将其包装在列表中，这样模板的其余部分就可以始终将其作为列表处理。

{% example %}
template: |
  {% set value = "light.kitchen" %}
  {% set entities = value if value is list else [value] %}
  {{ entities | count }}
type: integer
output: 1
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
