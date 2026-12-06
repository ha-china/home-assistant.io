---
title: "Get dictionary key/value pairs: items"
function_name: "items"
description: "Returns the key/value pairs from a dictionary as a list of tuples."
available_as:
  - filter
category: collection
return_type: list
limited: true
since: "0.7"
related_functions:
  - dictsort
  - map
  - combine
---
`items` 过滤器将字典中的键/值对作为 `(key, value)` 元组列表返回。这使得可以在模板中遍历字典的条目，并在每次迭代中同时访问键和值。

当您需要遍历 {% term entity %} 的属性或任何其他字典结构时，此功能非常有用。例如，您可能希望显示 {% term sensor %} 的所有属性及其值、处理以字典形式存储的配置选项，或者将字典转换为其他格式。它将字典转换为一种可与模板 `for` 循环解包配合使用的格式。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ {"a": 1, "b": 2, "c": 3} | items | list }}'
type: list
output: "[('a', 1), ('b', 2), ('c', 3)]"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
items(
    value: dict,
) -> list[tuple]
```

### 函数参数

可以为该过滤器提供以下参数。

{% function_parameters %}
value:
  description: >
    要从中提取键/值对的字典。
  required: true
  type: map
{% endfunction_parameters %}

## 值得了解

- 返回的是由 `(key, value)` 元组组成的可迭代对象，而非列表。在需要计数或重复使用时，请用 [`| list`](/template-functions/list/) 进行包装。
- 顺序取决于字典的构建方式。若要确保排序顺序，请使用 [`dictsort`](/template-functions/dictsort/)。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 显示所有实体属性

遍历实体的所有属性并将其显示出来。

{% example %}
template: |
  {% for key, value in states.climate.living_room.attributes | items %}
    {{ key }}: {{ value }}
  {% endfor %}
type: string
output: |
  current_temperature: 21.5
  temperature: 22
  friendly_name: Living room
{% endexample %}

### 遍历配置字典

遍历由各项设置组成的字典并逐个显示。

{% example %}
template: |
  {% set config = {"mode": "heat", "target_temp": 22, "fan": "auto"} %}
  {% for key, value in config | items %}
    {{ key }} = {{ value }}
  {% endfor %}
type: string
output: |
  mode = heat
  target_temp = 22
  fan = auto
{% endexample %}

### 过滤字典条目

将 `items` 与 [`selectattr`](/template-functions/selectattr/) 或条件逻辑结合使用，以过滤字典条目。

{% example %}
template: |
  {% set temps = {"kitchen": 22.5, "bedroom": 19.8, "living_room": 21.3} %}
  {% for room, temp in temps | items %}
    {% if temp > 20 %}
      {{ room }}: {{ temp }}°C
    {% endif %}
  {% endfor %}
type: string
output: |
  kitchen: 22.5°C
  living_room: 21.3°C
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
