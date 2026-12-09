---
title: "测试字符串是否匹配模式：match"
function_name: "match"
description: "模板测试，检查字符串是否在开头匹配正则表达式。"
available_as:
  - test
category: regex
return_type: boolean
limited: true
since: "0.7"
related_functions:
  - search
  - regex_match
  - regex_search
---

`match` 模板测试用于检查字符串是否在开头匹配正则表达式（regex）模式。正则表达式是一种特殊的文本模式，可以描述你要查找的内容，例如"以数字开头"或"以单词 sensor 开头"。作为模板测试，它与 `is` 关键字一起使用，使你的模板读起来更自然。

这在条件语句和 {% jinja %}{% if %}{% endjinja %} 块中非常有用，当你想检查某个值是否以特定模式开头时。例如，你可以测试实体（entity）ID 是否以特定域开头，或者传感器值是否以特定前缀开头。由于它是测试而不是过滤器，因此它自然适用于条件表达式。它只检查字符串的开头；如果要查找字符串中任意位置的模式，请使用 [`search`](/home-assistant/template-functions/search/) 测试。

{% include template_functions/usage.md %}

{% template_function_usage %}
test: |
  {% if "light.living_room" is match("light\\.") %}
    It's a light entity
  {% endif %}
type: string
output: "It's a light entity"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
match(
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

## match 与 search 测试的区别

`match` 测试只检查字符串的**开头**。使用 [`search`](/home-assistant/template-functions/search/) 测试可以在字符串的**任意位置**查找模式。

{% example %}
template: |
  {{ "Room: Living Room" is match("Living") }}
  {{ "Room: Living Room" is search("Living") }}
title: "match 检查开头，search 检查任意位置"
type: boolean
output: |
  false
  true
{% endexample %}

## 需要了解的内容

- 只检查字符串的开头。当模式可能出现在任意位置时，请使用 [`search`](/home-assistant/template-functions/search/)。
- 模式中的字面点号（`.`）必须用反斜杠转义，因为在正则表达式中 `.` 匹配任意字符。
- 默认区分大小写。传入 `ignorecase=true` 可忽略大小写进行匹配。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 在循环中按域过滤实体

在循环中使用 `match` 来仅选择特定域的实体。

{% example %}
template: |
  {% for entity in states if entity.entity_id is match("binary_sensor\\.") %}
    {{ entity.entity_id }}
  {% endfor %}
{% endexample %}

### 基于实体模式的条件自动化

在条件中使用 `match` 测试，检查触发实体是否属于特定域。

{% example %}
template: |
  {% if trigger.entity_id is match("sensor\\.temperature_") %}
    Temperature sensor triggered: {{ trigger.entity_id }}
  {% endif %}
type: string
output: "Temperature sensor triggered: sensor.temperature_living_room"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
