---
title: "检查值是否包含另一个值：contains"
function_name: "contains"
description: "测试一个值是否包含另一个值。适用于字符串、列表和字典。"
available_as:
  - filter
  - test
category: functional
return_type: boolean
limited: true
since: "2024.3"
related_functions:
  - has_value
  - iif
---

`contains` 模板函数用于检查一个值是否存在于另一个值之中。它适用于字符串（子串搜索）、列表（成员检查）和字典（键查找）。其底层使用 Python 的 `in` 运算符。

当您需要检查某个{% term sensor %}的值是否包含特定词语、某个列表是否包含特定条目，或者某个字典是否具有某个键时，这个函数非常有用。例如，您可能想检查天气状况字符串是否包含 "rain"、活动{% term devices %}列表中是否包含某个特定设备，或者筛选状态中包含特定子串的{% term entities %}。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ "hello world" | contains("world") }}'
type: boolean
output: "true"

---
test: |
  {% if "hello world" is contains("world") %}
    Found it
  {% endif %}
type: string
output: "Found it"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
contains(
    value: str | list | dict,
    item: Any,
) -> bool
```

### 函数参数

以下参数可以提供给此函数。

{% function_parameters %}
value:
  description: >
    要在其中搜索的值。可以是字符串（检查子串）、列表（检查成员）或字典（检查键）。
  required: true
  type: any
item:
  description: >
    要在第一个值中搜索的值。
  required: true
  type: any
{% endfunction_parameters %}

## 不同的容器类型

`contains` 函数会根据被搜索值的类型进行调整。

{% example %}
template: |
  String: {{ "automation running" | contains("running") }}
  List: {{ [1, 2, 3] | contains(2) }}
  Dict: {{ {"name": "test"} | contains("name") }}
title: 适用于字符串、列表和字典
type: string
output: |
  String: true
  List: true
  Dict: true
{% endexample %}

## 作为测试配合 select 使用

将 `contains` 作为测试来筛选值列表。

{% example %}
template: |
  {{
    ["sunny", "rainy day", "cloudy", "light rain"]
    | select("contains", "rain") | list
  }}
title: 筛选包含 "rain" 的字符串
type: list
output: "['rainy day', 'light rain']"
{% endexample %}

## 需要了解的事项

- 对于字典，此函数检查的是键而不是值。如果需要匹配值，请使用 `value in my_dict.values()`。
- 字符串匹配区分大小写。可以先通过 [`| lower`](/home-assistant/template-functions/lower/) 管道处理，使其不区分大小写。
- 与作为测试使用的 [`in`](/home-assistant/template-functions/in_test/) 不同，这里的参数顺序是容器在前，条目在后。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 检查天气状况是否包含雨

测试天气状态，以决定是否发送带伞提醒。

{% example %}
template: |
  {% if states("weather.home") | contains("rain") %}
    Don't forget your umbrella!
  {% else %}
    No rain expected
  {% endif %}
type: string
output: "Don't forget your umbrella!"
{% endexample %}

### 按状态内容筛选实体

查找状态中包含特定关键词的所有传感器。

{% example %}
template: |
  {{
    ["online", "offline", "online - active", "standby"]
    | select("contains", "online") | list
  }}
title: 查找在线条目
type: list
output: "['online', 'online - active']"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
