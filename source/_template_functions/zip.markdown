---
title: "组合可迭代对象：zip"
function_name: "zip"
description: "将多个可迭代对象按位置配对，压缩成一个元组列表。"
available_as:
  - function
category: functional
return_type: list
limited: true
since: "2024.7"
related_functions:
  - combine
---

`zip` 模板函数将两个或多个列表（或其他集合）逐个元素地组合起来，生成一个元组列表，其中每个元组包含来自每个输入列表的一个元素。它的行为与 Python 内置的 `zip()` 函数完全相同。如果列表长度不同，结果将被截断为最短列表的长度。

当你在不同的列表中拥有需要配对的相关数据时，这会非常有用。例如，你可能有一个房间名称列表和一个温度读数列表，希望将它们组合起来，使每个房间与其温度配对。或者你可能想并行遍历两个列表以构建格式化的输出。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ zip(["a", "b", "c"], [1, 2, 3]) | list }}'
type: list
output: "[('a', 1), ('b', 2), ('c', 3)]"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
zip(
    *iterables: Iterable,
) -> list[tuple]
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
iterables:
  description: >
    两个或多个要压缩在一起的可迭代对象。每个可迭代对象为结果中的每个元组贡献一个元素。
  required: true
  type: list
{% endfunction_parameters %}

## 配对相关数据

当数据分散在多个列表中时，`zip` 可以将它们组合在一起。

{% example %}
template: |
  {% set rooms = ["Living room", "Bedroom", "Kitchen"] %}
  {% set temps = [21.5, 19.8, 22.3] %}
  {% for room, temp in zip(rooms, temps) %}
    {{ room }}: {{ temp }}°C
  {% endfor %}
title: 将房间与温度配对
type: string
output: |
  Living room: 21.5°C
  Bedroom: 19.8°C
  Kitchen: 22.3°C
{% endexample %}

## 长度不等的列表

当列表长度不同时，`zip` 会在最短的列表处停止。

{% example %}
template: '{{ zip([1, 2, 3], ["a", "b"]) | list }}'
title: 较短的列表优先
type: list
output: "[(1, 'a'), (2, 'b')]"
{% endexample %}

## 注意事项

- 返回一个迭代器。如果需要复用结果或直接显示，请将结果通过 [`list`](/home-assistant/template-functions/list/) 进行管道处理。
- 长度不同的输入列表会被静默截断为最短的长度。较长列表中多余的元素将被丢弃，且不会发出警告。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 构建格式化的摘要

将实体（entity）名称与其状态组合起来，创建一个摘要字符串。

{% example %}
template: |
  {% set names = ["Front door", "Back door", "Garage"] %}
  {% set statuses = ["closed", "open", "closed"] %}
  {% for name, status in zip(names, statuses) %}
    {{ name }} is {{ status }}
  {% endfor %}
type: string
output: |
  Front door is closed
  Back door is open
  Garage is closed
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
