---
title: "搜索正则表达式模式：regex_search"
function_name: "regex_search"
description: "在字符串中的任意位置搜索正则表达式模式。"
available_as:
  - filter
category: regex
return_type: boolean
limited: true
since: "0.7"
related_functions:
  - regex_match
  - regex_replace
  - regex_findall
  - regex_findall_index
  - search
---

`regex_search` 模板过滤器会在字符串中的任意位置搜索正则表达式（regex）模式。正则表达式是一种特殊的文本模式，用于描述你要查找的内容，例如"一串数字"或"单词 error"。如果在字符串中的任意位置找到该模式，则返回 `true`，否则返回 `false`。

当你需要检查某段文本是否包含特定模式、而不关心它出现在哪里时，这个功能非常有用。例如，你可能想检查传感器的状态中是否包含数字、查看错误消息中是否提到某个特定关键词，或者测试设备的固件版本字符串是否包含某种特定格式。与 [`regex_match`](/home-assistant/template-functions/regex_match/)（只检查字符串开头）不同，`regex_search` 会扫描整个字符串。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ "Temperature is 23.5 degrees" | regex_search("\\d+\\.\\d+") }}'
type: boolean
output: "true"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
regex_search(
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

## 不区分大小写的搜索

将 `ignorecase` 设置为 `true`，即可在匹配时忽略字母的大小写。

{% example %}
template: |
  {{ "Error: Device Offline" | regex_search("error", ignorecase=true) }}
type: boolean
output: "true"
{% endexample %}

## 使用须知

- 返回 `true` 或 `false`，而不是匹配到的文本。如需提取匹配内容，请使用 [`regex_findall`](/home-assistant/template-functions/regex_findall/)。
- 在字符串中的任意位置进行匹配。如需要求匹配必须位于字符串开头，请使用 [`regex_match`](/home-assistant/template-functions/regex_match/)。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 检查传感器值是否包含数字

测试返回文本的传感器状态中是否包含数值。

{% example %}
template: '{{ states("sensor.status_message") | regex_search("\\d+") }}'
type: boolean
output: "true"
{% endexample %}

### 按状态中的模式筛选实体

在条件中使用 `regex_search`，检查传感器的状态中是否提到某个特定关键词。

{% example %}
template: |
  {% if states("sensor.weather_report")
     | regex_search("rain|storm|thunder", ignorecase=true) %}
    Bad weather expected
  {% else %}
    Weather looks fine
  {% endif %}
type: string
output: "Bad weather expected"
{% endexample %}

### 检查版本号格式

验证固件版本字符串是否包含语义化版本（semantic version）模式。

{% example %}
template: '{{ "Firmware v2.4.1-beta" | regex_search("v\\d+\\.\\d+\\.\\d+") }}'
type: boolean
output: "true"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
