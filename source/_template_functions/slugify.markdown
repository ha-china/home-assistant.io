---
title: "转换为 slug 格式：slugify"
function_name: "slugify"
description: "将字符串转换为 slug 格式，可指定分隔符字符。"
available_as:
  - function
  - filter
category: strings
return_type: string
limited: true
since: "0.117"
related_functions:
  - urlencode
  - ordinal
---

`slugify` 模板函数将字符串转换为 slug 格式，即一种对 URL 友好的小写文本版本，其中特殊字符被移除，空格被替换为分隔符。默认使用下划线作为分隔符，但你可以选择任何你喜欢的字符，例如连字符。

Slug 是 Home Assistant 用于{% term entity %} ID 的格式，因此当你需要动态构建或匹配实体（entity） ID 时，这个函数非常实用。例如，你可能希望将传感器的房间名称转换为实体 ID 格式，或者为{% term automations %}和{% term scripts %}创建一致的命名。在生成不应包含空格或特殊字符的文件名或标识符时，它也很有用。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ slugify("Hello World!") }}'
type: string
output: hello_world

---
filter: '{{ "Hello World!" | slugify }}'
type: string
output: hello_world
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
slugify(
    value: str,
    separator: str = "_",
) -> str
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
value:
  description: >
    要转换为 slug 的字符串。特殊字符会被移除，空格会被替换为分隔符，结果会转换为小写。
  required: true
  type: string
separator:
  description: >
    单词之间使用的字符。默认为下划线（`_`）。
  required: false
  default: '"_"'
  type: string
{% endfunction_parameters %}

## 使用自定义分隔符

你可以使用连字符或任何其他字符作为分隔符，代替默认的下划线。

{% example %}
template: '{{ slugify("Living Room Light", "-") }}'
title: 使用连字符作为分隔符
type: string
output: living-room-light
{% endexample %}

## 了解更多

- 默认分隔符是下划线，与 Home Assistant 实体 ID 格式一致。
- 无论输入大小写如何，结果始终为小写。
- 带重音符号的字符会尽可能转换为对应的纯 ASCII 字符。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 根据房间名称构建实体 ID

将人类可读的房间名称转换为实体 ID 格式，以便用于查找{% term entities %}。

{% example %}
template: '{{ "light." ~ slugify("Kitchen Ceiling") }}'
type: string
output: light.kitchen_ceiling
{% endexample %}

### 根据用户输入创建一致的标识符

在处理来自文本辅助元素（helper）或其他来源的输入时，将其转换为干净的 slug 以便在模板中使用。

{% example %}
template: |
  {% set room = states("input_text.room_name") %}
  sensor.temperature_{{ slugify(room) }}
type: string
output: sensor.temperature_living_room
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
