---
title: "测试字符串是否包含模式：search"
function_name: "search"
description: "检查字符串中任意位置是否包含正则表达式模式的模板测试。"
available_as:
  - test
category: regex
return_type: boolean
limited: true
since: "0.7"
related_functions:
  - match
  - regex_search
  - regex_match
---

`search` 模板测试用于检查字符串中任意位置是否包含正则表达式（regex）模式。正则表达式是一种特殊的文本模式，可以描述你要查找的内容，例如"任意数字"或"offline 这个词"。作为模板测试，它与 `is` 关键字一起使用，使你的模板读起来像自然语言。

这在条件以及 {% jinja %}{% if %}{% endjinja %} 块中非常有用，当你想检查某个值是否包含特定模式时。例如，你可以测试传感器的状态是否包含"error"一词、通知消息是否包含电话号码，或者设备属性是否提到某个特定型号。与只检查字符串开头的 [`match`](/home-assistant/template-functions/match/) 测试不同，`search` 会在整个字符串中扫描该模式。

{% include template_functions/usage.md %}

{% template_function_usage %}
test: |
  {% if "Temperature is 23.5 degrees" is search("\\d+\\.\\d+") %}
    Contains a decimal number
  {% endif %}
type: string
output: "Contains a decimal number"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
search(
    value: str,
    find: str = "",
    ignorecase: bool = False,
) -> bool
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
value:
  description: >
    要在其中搜索正则表达式模式的字符串。
  required: true
  type: string
find:
  description: >
    要在字符串中任意位置搜索的正则表达式模式。
  required: true
  type: string
ignorecase:
  description: >
    设置为 `true` 可使搜索不区分大小写。
  required: false
  default: "false"
  type: boolean
{% endfunction_parameters %}

## 背景知识

- 仅返回 `true` 或 `false`。如需获取匹配的子字符串，请使用 [`regex_findall`](/home-assistant/template-functions/regex_findall/)。
- 默认区分大小写。传入 `ignorecase=true` 可不区分大小写进行匹配。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 检查状态是否包含关键字

测试传感器的状态文本是否包含特定单词，不区分大小写。

{% example %}
template: |
  {% if states("sensor.system_status") is search("offline", ignorecase=true) %}
    System is offline!
  {% endif %}
type: string
output: "System is offline!"
{% endexample %}

### 按状态中的模式筛选实体

使用 `search` 测试来查找状态中包含特定模式的实体（entity）。

{% example %}
template: |
  {% for entity in states.sensor
    if entity.state is search("error|fault|fail", ignorecase=true) %}
    {{ entity.entity_id }}: {{ entity.state }}
  {% endfor %}
{% endexample %}

### 检查文本中是否包含数值

测试基于文本的传感器状态是否包含任何数字。

{% example %}
template: |
  {% if states("sensor.status_message") is search("\\d+") %}
    Status contains a number
  {% else %}
    Status is text only
  {% endif %}
type: string
output: "Status contains a number"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
