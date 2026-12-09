---
title: "美化输出值：pprint"
function_name: "pprint"
description: "以易读的格式美化输出值，便于调试模板。"
available_as:
  - filter
category: strings
return_type: string
limited: true
since: "0.7"
related_functions:
  - to_json
  - typeof
---

`pprint` 过滤器以人类可读的方式格式化值，便于检查字典和列表等复杂数据结构。
这主要用于调试模板。它可以帮助你理解由 {% term sensor %} 或其他模板函数返回的数据结构。如果值超过 80 个字符，`pprint` 会在可能的地方（例如列表或字典的条目之间）将其分成多行。较短的值保持在一行。不含空格的长字符串也会保持在一行。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ {"name": "Living Room", "temperature": 22.5} | pprint }}'
type: string
output: "{'name': 'Living Room', 'temperature': 22.5}"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
pprint(
    value: Any,
) -> str
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
value:
  description: >
    要美化输出的值。适用于任何数据类型，包括字典、列表、字符串和数字。
  required: true
  type: any
{% endfunction_parameters %}

## 了解更多

- 输出结果仅用于调试。对于打算在其他地方使用的结构化数据，请使用 [`to_json`](/home-assistant/template-functions/to_json/)。
- 字典的键会按字母顺序排序。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 检查实体属性

以易读的格式查看实体的所有属性，便于调试。

{% example %}
template: '{{ state_attr("climate.living_room", "hvac_modes") | pprint }}'
type: string
output: "['off', 'heat', 'cool', 'auto']"
{% endexample %}

### 调试复杂数据结构

美化输出嵌套字典以了解其结构。

{% example %}
template: |
  {{
    {"rooms": {"living_room": {"temp": 22}, "bedroom": {"temp": 19}}}
    | pprint
  }}
type: string
output: "{'rooms': {'bedroom': {'temp': 19}, 'living_room': {'temp': 22}}}"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
