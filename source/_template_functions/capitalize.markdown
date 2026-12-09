---
title: "首字母大写：capitalize"
function_name: "capitalize"
description: "将字符串的首字符转换为大写，并将其余字符转换为小写。"
available_as:
  - filter
category: strings
return_type: string
limited: true
since: "0.7"
related_functions:
  - lower
  - upper
  - title
---

`capitalize` 过滤器将字符串的首个字符转换为大写，并将所有其余字符转换为小写。
当你希望确保显示时使用一致的句首大写格式时，这会很有用。例如，你可能希望将 {% term sensor %} 状态如 `OPEN` 或 `closed` 规范化为更整洁的 `Open` 或 `Closed` 格式，以便在通知或仪表盘卡片中使用。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ "hello WORLD" | capitalize }}'
type: string
output: Hello world
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
capitalize(
    value: str,
) -> str
```

### 函数参数

可以向此函数提供以下参数。

{% function_parameters %}
value:
  description: >
    要首字母大写的字符串。首个字符转换为大写，其余字符转换为小写。
  required: true
  type: string
{% endfunction_parameters %}

## 须知

- 只有最开头的第一个字符会转换为大写。字符串的其余部分始终转换为小写，即使之前包含大写字母。
- 多词的值会变成句首大写，而不是标题大写。当你希望每个单词都大写时，请使用 [`title`](/home-assistant/template-functions/title/)。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 为显示而规范化传感器状态

清理实体状态，使其在通知中看起来更美观。

{% example %}
template: |
  {{ "The door is " ~ states("binary_sensor.front_door") | capitalize }}
type: string
output: "The door is Off"
{% endexample %}

### 格式化来自用户输入的名称

将通过文本辅助元素输入的名称规范化为句首大写。

{% example %}
template: '{{ states("input_text.greeting") | capitalize }}'
type: string
output: "Hello world"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
