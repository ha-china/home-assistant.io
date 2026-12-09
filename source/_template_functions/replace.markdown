---
title: "替换字符串中的内容：replace"
function_name: "replace"
description: "将子字符串的所有出现替换为另一个字符串。"
available_as:
  - filter
category: strings
return_type: string
limited: true
since: "0.7"
related_functions:
  - regex_replace
  - trim
  - striptags
---

`replace` 过滤器将字符串中所有出现的子字符串替换为新值。你可以选择性地限制替换的次数。
当你需要清理或转换来自 {% term sensors %} 和其他来源的文本时，这非常有用。例如，你可能想要从传感器数值中移除单位、将下划线替换为空格以获得更友好的显示名称，或者在发送通知之前替换消息中的特定词语。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ "Hello World" | replace("World", "Home Assistant") }}'
type: string
output: Hello Home Assistant
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
replace(
    value: str,
    old: str,
    new: str,
    count: int | None = None,
) -> str
```

### 函数参数

以下参数可以提供给此函数。

{% function_parameters %}
value:
  description: >
    要执行替换的字符串。
  required: true
  type: string
old:
  description: >
    要搜索的子字符串。
  required: true
  type: string
new:
  description: >
    用于替换每次出现的字符串。
  required: true
  type: string
count:
  description: >
    替换的最大次数。如果未提供，则替换所有出现。
  required: false
  type: integer
{% endfunction_parameters %}

## 限制替换次数

传入 `count` 可以只替换前 N 次出现。

{% example %}
template: '{{ "a-b-c-d" | replace("-", " ", 2) }}'
title: 只替换前两个连字符
type: string
output: "a b c-d"
{% endexample %}

## 需要知道的事项

- 默认替换每一次出现。传入 `count` 可以限制替换次数。
- 只匹配字面文本。如需模式匹配，请使用 [`regex_replace`](/home-assistant/template-functions/regex_replace/)。
- 区分大小写。`"ON"` 不会匹配 `"on"`。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 让实体（entity）ID 更易读

将下划线替换为空格，从实体 ID 生成一个友好的名称。

{% example %}
template: '{{ "living_room_temperature" | replace("_", " ") | title }}'
type: string
output: Living Room Temperature
{% endexample %}

### 从传感器数值中移除不需要的文本

从传感器状态中剥离单位后缀，以便将其作为数字处理。

{% example %}
template: '{{ "23.5 °C" | replace(" °C", "") | float }}'
type: float
output: "23.5"
{% endexample %}

### 清理通知消息

替换消息模板中的占位文本。

{% example %}
template: '{{ "Welcome home, {name}!" | replace("{name}", "Alice") }}'
type: string
output: "Welcome home, Alice!"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
