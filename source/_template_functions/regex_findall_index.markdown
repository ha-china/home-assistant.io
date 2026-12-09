---
title: "查找指定索引处的正则表达式匹配：regex_findall_index"
function_name: "regex_findall_index"
description: "查找正则表达式模式的所有匹配项，并返回指定索引处的匹配。"
available_as:
  - filter
category: regex
return_type: string
limited: true
since: "0.7"
related_functions:
  - regex_findall
  - regex_match
  - regex_search
  - regex_replace
---

`regex_findall_index` 模板过滤器会查找字符串中正则表达式（regex）模式的所有匹配项，并返回指定位置（索引）处的匹配。正则表达式是一种描述你要查找内容的特殊文本模式。此过滤器是使用 [`regex_findall`](/home-assistant/template-functions/regex_findall/) 然后按索引号从列表中选取一个结果的简写方式。

当你知道传感器数值或文本包含多个匹配项，但只需要其中一个特定的匹配时，这会很有用。例如，传感器可能报告"23.5C / 45% humidity"，而你只想要第一个数字（温度）或第二个数字（湿度）。索引从 0 开始表示第一个匹配，1 表示第二个，依此类推。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ "23.5C / 45% humidity" | regex_findall_index("\\d+\\.?\\d*") }}'
type: string
output: "23.5"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
regex_findall_index(
    value: str,
    find: str = "",
    index: int = 0,
    ignorecase: bool = False,
) -> str
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
value:
  description: >
    要在其中搜索正则表达式模式匹配项的字符串。
  required: true
  type: string
find:
  description: >
    要搜索的正则表达式模式。会找到所有不重叠的匹配项，并返回指定索引处的那个。
  required: true
  type: string
index:
  description: >
    要返回的匹配项的位置，从 0 开始表示第一个匹配。默认为 0（第一个匹配）。
  required: false
  default: "0"
  type: integer
ignorecase:
  description: >
    设置为 `true` 可使搜索不区分大小写。
  required: false
  default: "false"
  type: boolean
{% endfunction_parameters %}

## 选择不同的匹配项

使用 `index` 参数来选择你想要的结果中的哪个匹配项。

{% example %}
template: |
  {{
    "10:15 - 23.5C, 11:30 - 24.1C"
    | regex_findall_index("\\d+\\.\\d+", index=0)
  }}
  {{
    "10:15 - 23.5C, 11:30 - 24.1C"
    | regex_findall_index("\\d+\\.\\d+", index=1)
  }}
title: 第一个和第二个小数
type: string
output: |
  23.5
  24.1
{% endexample %}

## 需要了解的信息

- 索引从 0 开始表示第一个匹配项。超出范围的索引会引发错误。
- 返回匹配项的字符串形式。对于数字，请在此之后使用 [`float`](/home-assistant/template-functions/float/) 或 [`int`](/home-assistant/template-functions/int/) 进行转换。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 从多部分传感器中提取特定值

当传感器返回包含多个值的组合字符串时，可以提取你需要的那个。

{% example %}
template: |
  {% set state = "Power: 150W | Voltage: 230V | Current: 0.65A" %}
  Voltage: {{ state | regex_findall_index("\\d+\\.?\\d*", index=1) }}V
type: string
output: "Voltage: 230V"
{% endexample %}

### 获取字符串中的第二个单词

从状态消息中提取第二个首字母大写的单词。

{% example %}
template: |
  {{
    "Status: Device Online Ready"
    | regex_findall_index("[A-Z][a-z]+", index=1)
  }}
type: string
output: Device
{% endexample %}

### 解析格式化日期的组成部分

从格式化的日期字符串中提取特定部分。

{% example %}
template: |
  {% set date_str = "2024-03-15" %}
  Month: {{ date_str | regex_findall_index("\\d+", index=1) }}
type: string
output: "Month: 03"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
