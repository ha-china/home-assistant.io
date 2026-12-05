---
title: "Test if mapping: mapping"
function_name: "mapping"
description: "测试一个值是否为映射（mapping，字典）。"
available_as:
  - test
category: type
return_type: boolean
limited: true
since: "0.7"
related_functions:
  - iterable
  - sequence
  - from_json
  - typeof
---

`mapping` 测试用于检查一个值是否为映射类型，例如 Python 字典。如果该值支持键值访问，则返回 `true`；对于列表、字符串、数字及其他类型则返回 `false`。

在处理可能为字典或列表的 {% term entity %} 属性或解析后的 JSON 数据时，这非常有用。例如，某些 API 响应在单个结果时返回字典，在多个结果时返回列表。使用 `mapping` 进行测试可以让你在模板中正确处理这两种情况。

{% include template_functions/usage.md %}

{% template_function_usage %}
test: |
  {% if {"key": "value"} is mapping %}
    It is a mapping
  {% endif %}
type: string
output: "It is a mapping"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
mapping(
    value: Any,
) -> bool
```

### 函数参数

以下参数可以提供给此测试。

{% function_parameters %}
value:
  description: >
    要测试的值。如果该值是映射（字典）类型，则返回 `true`。
  required: true
  type: any
{% endfunction_parameters %}

## 背景知识

- 只有类似字典的值才能通过测试。列表、元组和字符串即使看起来相似，也无法通过。
- 使用此测试来保护键访问：对非映射类型进行字典访问会引发错误。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 检查各种类型

字典是映射，但列表和字符串不是。

{% example %}
template: |
  {{ {"a": 1} is mapping }}
  {{ [1, 2, 3] is mapping }}
  {{ "hello" is mapping }}
type: boolean
output: |
  true
  false
  false
{% endexample %}

### 处理解析后的 JSON 数据

当解析的 JSON 可能是字典或列表时，请在访问键之前先检查类型。

{% example %}
template: |
  {% set data = '{"status": "ok"}' | from_json %}
  {% if data is mapping %}
    Status: {{ data.status }}
  {% else %}
    Unexpected format
  {% endif %}
type: string
output: "Status: ok"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
