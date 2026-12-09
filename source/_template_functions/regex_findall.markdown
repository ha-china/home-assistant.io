---
title: "查找所有正则表达式匹配：regex_findall"
function_name: "regex_findall"
description: "查找字符串中正则表达式模式的所有匹配项，并以列表形式返回。"
available_as:
  - filter
category: regex
return_type: list
limited: true
since: "0.7"
related_functions:
  - regex_findall_index
  - regex_match
  - regex_search
  - regex_replace
---

`regex_findall` 模板过滤器会查找字符串中正则表达式（regex）模式的所有匹配项，并以列表形式返回。正则表达式是一种特殊的文本模式，用于描述你要查找的内容。[`regex_search`](/home-assistant/template-functions/regex_search/) 只是告诉你某个模式是否存在，而 `regex_findall` 会收集每一个匹配项，并将它们全部返回给你。

当你需要从文本值中提取多段数据时，这非常有用。例如，你可能想从传感器的状态字符串中提取所有数字、从日志消息中提取所有 IP 地址，或者收集文本属性中提到的所有实体（entity）ID。结果是一个列表，因此你可以统计匹配项的数量、遍历它们，或按索引选取特定的一个。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ "Living room 23.5C, Bedroom 19.8C" | regex_findall("\\d+\\.\\d+") }}'
type: list
output: "['23.5', '19.8']"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
regex_findall(
    value: str,
    find: str = "",
    ignorecase: bool = False,
) -> list[str]
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
value:
  description: >
    要在其中搜索正则表达式模式所有匹配项的字符串。
  required: true
  type: string
find:
  description: >
    要搜索的正则表达式模式。返回所有不重叠的匹配项。
  required: true
  type: string
ignorecase:
  description: >
    设置为 `true` 可使搜索不区分大小写。
  required: false
  default: "false"
  type: boolean
{% endfunction_parameters %}

## 统计匹配数量

由于结果是一个列表，你可以使用 [`length`](/home-assistant/template-functions/length/) 过滤器来统计找到了多少个匹配项。

{% example %}
template: |
  {{
    "error at 10:15, error at 11:30, error at 12:45"
    | regex_findall("error") | length
  }}
title: 统计错误的数量
type: integer
output: "3"
{% endexample %}

## 使用须知

- 当没有匹配项时，返回空列表，而不是 `None` 或错误。
- 捕获组会改变输出：使用一个捕获组时，得到的是字符串；使用多个捕获组时，得到的是元组。
- 模式中的字面量点号必须转义为 `\\.`，因为 `.` 在正则表达式中匹配任意字符。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 从传感器状态中提取所有数字

从基于文本的传感器值中提取每个数字以进行处理。

{% example %}
template: |
  {% set values = "Power: 150W, Voltage: 230V, Current: 0.65A"
     | regex_findall("\\d+\\.?\\d*") %}
  {{ values }}
type: list
output: "['150', '230', '0.65']"
{% endexample %}

### 列出所有匹配的单词

查找字符串中所有以大写字母开头的单词。

{% example %}
template: '{{ "The Living Room Light is On" | regex_findall("[A-Z][a-z]+") }}'
type: list
output: "['The', 'Living', 'Room', 'Light', 'On']"
{% endexample %}

### 遍历提取的值

从多传感器字符串中提取所有温度值并显示它们。

{% example %}
template: |
  {% set temps = "Kitchen 21C, Hall 19C, Office 22C"
     | regex_findall("(\\w+) (\\d+)C") %}
  {% for room, temp in temps %}
    {{ room }}: {{ temp }}C
  {% endfor %}
type: string
output: |
  Kitchen: 21C
  Hall: 19C
  Office: 22C
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
