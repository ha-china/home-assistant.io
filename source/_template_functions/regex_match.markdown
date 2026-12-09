---
title: "匹配正则表达式模式：regex_match"
function_name: "regex_match"
description: "测试字符串是否在开头匹配正则表达式模式。"
available_as:
  - filter
category: regex
return_type: boolean
limited: true
since: "0.7"
related_functions:
  - regex_search
  - regex_replace
  - regex_findall
  - regex_findall_index
  - match
---

`regex_match` 模板过滤器测试字符串是否在字符串开头匹配正则表达式（regex）模式。正则表达式是一种特殊的文本模式，可以用来描述你要查找的内容，例如"任意数字"或"一个单词后跟一个空格"。如果字符串的开头匹配该模式，则返回 `true`，否则返回 `false`。

当你需要检查传感器数值、实体（entity）ID 或其他文本是否以特定模式开头时，这非常有用。例如，你可能想验证传感器数值是否看起来像有效的 IP 地址、检查实体 ID 是否以某个前缀开头，或者验证输入是否符合预期的格式。由于它只从字符串开头进行检查，如果需要在文本中的任意位置查找模式，请使用 [`regex_search`](/home-assistant/template-functions/regex_search/)。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ "light.living_room" | regex_match("light\\.") }}'
type: boolean
output: "true"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
regex_match(
    value: str,
    find: str = "",
    ignorecase: bool = False,
) -> bool
```

### 函数参数

以下参数可以提供给此函数。

{% function_parameters %}
value:
  description: >
    要针对正则表达式模式进行测试的字符串。
  required: true
  type: string
find:
  description: >
    要在字符串开头匹配的正则表达式模式。
  required: true
  type: string
ignorecase:
  description: >
    设置为 `true` 可使匹配不区分大小写。
  required: false
  default: "false"
  type: boolean
{% endfunction_parameters %}

## match 与 search 的区别

`regex_match` 只检查模式是否在字符串的**开头**匹配。如果需要在字符串的**任意位置**查找模式，请改用 [`regex_search`](/home-assistant/template-functions/regex_search/)。

{% example %}
template: |
  {{ "Room: Living Room" | regex_match("Living") }}
  {{ "Room: Living Room" | regex_search("Living") }}
title: "match 检查开头，search 检查任意位置"
type: boolean
output: |
  false
  true
{% endexample %}

## 不区分大小写的匹配

将 `ignorecase` 设置为 `true`，即可在匹配时忽略大小写。

{% example %}
template: '{{ "Light.living_room" | regex_match("light", ignorecase=true) }}'
type: boolean
output: "true"
{% endexample %}

## 需要知道的事项

- 只检查字符串的开头。如需在任意位置匹配，请使用 [`regex_search`](/home-assistant/template-functions/regex_search/)。
- 字面量点号（`.`）必须转义为 `\.`，因为在正则表达式中 `.` 匹配任意字符。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 检查实体 ID 是否属于某个域

验证实体 ID 是否以特定的域（domain）前缀开头。

{% example %}
template: |
  {% set entity = "sensor.outdoor_temperature" %}
  {% if entity | regex_match("sensor\\.") %}
    This is a sensor entity
  {% endif %}
type: string
output: "This is a sensor entity"
{% endexample %}

### 验证传感器数值的格式

检查传感器数值是否看起来像带有可选小数点的有效数字。

{% example %}
template: '{{ states("sensor.temperature") | regex_match("^-?\\d+\\.?\\d*$") }}'
type: boolean
output: "true"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
