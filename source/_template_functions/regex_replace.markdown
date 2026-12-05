---
title: "使用正则表达式模式替换：regex_replace"
function_name: "regex_replace"
description: "替换字符串中所有匹配正则表达式模式的内容。"
available_as:
  - filter
category: regex
return_type: string
limited: true
since: "0.7"
related_functions:
  - regex_match
  - regex_search
  - regex_findall
  - regex_findall_index
---

`regex_replace` 模板过滤器将字符串中所有匹配正则表达式（regex）模式的内容替换为指定的替换值。正则表达式是一种特殊的文本模式，用于描述你要查找的内容；`regex_replace` 会找到字符串中每个匹配的部分并将其替换。它的工作方式类似于查找和替换工具，但使用的是强大的模式而非固定文本。

当你需要清理或转换来自 {% term sensors %} 和其他来源的文本时，这非常有用。例如，你可能希望从传感器数值中去除不需要的字符、重新格式化电话号码、从测量字符串中移除单位以便将其转换为数字，或者清理设备名称以便在仪表盘上显示。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ "Hello 123 World 456" | regex_replace("\\d+", "N") }}'
type: string
output: Hello N World N
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
regex_replace(
    value: str,
    find: str = "",
    replace: str = "",
    ignorecase: bool = False,
) -> str
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
value:
  description: >
    要执行替换的字符串。
  required: true
  type: string
find:
  description: >
    要搜索的正则表达式模式。所有匹配项都将被替换。
  required: true
  type: string
replace:
  description: >
    用于替换每个匹配项的字符串。可以为空以完全移除匹配项。
  required: true
  type: string
ignorecase:
  description: >
    设置为 `true` 可使模式匹配不区分大小写。
  required: false
  default: "false"
  type: boolean
{% endfunction_parameters %}

## 移除匹配的文本

传入空字符串作为替换值，即可从字符串中移除所有匹配项。

{% example %}
template: '{{ "Temperature: 23.5 C" | regex_replace("[^0-9.]", "") }}'
title: 去除数字和小数点以外的所有内容
type: string
output: "23.5"
{% endexample %}

## 不区分大小写的替换

将 `ignorecase` 设置为 `true`，即可在匹配和替换时不区分大小写字母。

{% example %}
template: |
  {{
    "Error: DEVICE offline"
    | regex_replace("error", "Warning", ignorecase=true)
  }}
type: string
output: "Warning: DEVICE offline"
{% endexample %}

## 小贴士

- 替换所有匹配项，而不仅仅是第一个。
- 替换值中的反向引用使用 `\1`、`\2` 等，来引用模式中的捕获组。
- 传入空的替换值会从字符串中删除所有匹配项。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 从传感器数值中去除单位

从传感器状态中移除非数字字符，以便将其作为数字使用。

{% example %}
template: |
  {{ states("sensor.wind_speed") | regex_replace("[^0-9.]", "") | float }}
type: float
output: "15.3"
{% endexample %}

### 清理设备名称以便显示

从设备名称中移除不需要的前缀或后缀。

{% example %}
template: |
  {{
    "MQTT - Living Room Sensor [v2]"
    | regex_replace("^MQTT - ", "")
    | regex_replace("\\s*\\[.*\\]$", "")
  }}
type: string
output: Living Room Sensor
{% endexample %}

### 遮蔽敏感信息

出于显示目的，替换电话号码或账号中的数字。

{% example %}
template: '{{ "+1-555-123-4567" | regex_replace("\\d(?=\\d{4})", "*") }}'
type: string
output: "+*-***-***-4567"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
