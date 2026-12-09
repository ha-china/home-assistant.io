---
title: "转换为列表：list"
function_name: "list"
description: "将值转换为列表。"
available_as:
  - filter
category: type
return_type: list
limited: true
since: "0.7"
related_functions:
  - list_test
  - set
  - tuple
  - flatten
  - zip
---

`list` 过滤器将值转换为列表。应用于字符串时，它将字符串拆分为单个字符组成的列表。应用于字典时，它返回由字典的键组成的列表。应用于生成器或集合等其他集合类型时，它会将它们实体化为列表。
该过滤器常用于过滤器链的末尾，将 [`select`](/home-assistant/template-functions/select/)、[`reject`](/home-assistant/template-functions/reject/)、[`map`](/home-assistant/template-functions/map/)、[`selectattr`](/home-assistant/template-functions/selectattr/) 及类似过滤器的结果实体化为实际的列表。这些过滤器返回的是生成器（惰性序列），在进一步操作或显示结果之前，需要先将它们转换为列表。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ "hello" | list }}'
type: list
output: "['h', 'e', 'l', 'l', 'o']"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
value | list() -> list
```

### 函数参数

可以为该过滤器提供以下参数。

{% function_parameters %}
value:
  description: >
    要转换为列表的值。字符串会转换为字符列表，字典会转换为键列表，其他集合会被实体化为列表。
  required: true
  type: any
{% endfunction_parameters %}

## 实体化过滤器链

大多数模板选择类过滤器（如 [`select`](/home-assistant/template-functions/select/)、[`reject`](/home-assistant/template-functions/reject/) 和 [`map`](/home-assistant/template-functions/map/)）都会返回生成器。使用 `list` 过滤器可以将它们转换为实际的列表。

{% example %}
template: '{{ [1, 2, 3, 4, 5] | select("gt", 3) | list }}'
title: 实体化 select 过滤器的结果
type: list
output: "[4, 5]"
{% endexample %}

## 注意事项

- 在 [`select`](/home-assistant/template-functions/select/)、[`reject`](/home-assistant/template-functions/reject/)、[`map`](/home-assistant/template-functions/map/)、[`selectattr`](/home-assistant/template-functions/selectattr/) 和 [`rejectattr`](/home-assistant/template-functions/rejectattr/) 之后使用它，以便对结果进行计数、循环或切片。
- 应用于字符串时，会生成单个字符组成的列表。如需按单词拆分，请使用 `split(" ")`。
- 应用于字典时，会生成键的列表，而不是值或键值对。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 将字典的键获取为列表

从字典中提取键并组成列表。

{% example %}
template: '{{ {"name": "Kitchen", "temperature": 21.5} | list }}'
type: list
output: "['name', 'temperature']"
{% endexample %}

### 将实体名称收集到列表中

收集当前处于开启状态的所有灯具名称，组成一个列表用于显示。

{% example %}
template: |
  {{
    states.light
    | selectattr("state", "eq", "on")
    | map(attribute="name")
    | list
  }}
type: list
output: "['Living Room', 'Kitchen']"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
