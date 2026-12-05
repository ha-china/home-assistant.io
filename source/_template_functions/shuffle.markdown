---
title: "随机打乱列表：shuffle"
function_name: "shuffle"
description: "随机打乱列表中的项目顺序。"
available_as:
  - function
  - filter
category: collection
return_type: list
limited: true
since: "2023.1"
related_functions:
  - flatten
  - set
---

`shuffle` 模板函数接收一个列表，并返回一个项目顺序随机排列的新列表。每次求值时，顺序都可能不同，这为您在 {% term templates %} 中引入随机性提供了一种方式。

当您想从集合中随机选取一个项目，或以随机顺序显示内容时，这非常有用。例如，您可以打乱一组问候语列表，以便每次获得不同的欢迎消息；随机化 {% term automations %} 的顺序以错开它们的执行时间；或者随机选择一个播放列表。您还可以传入一个 `seed` 值来获得可复现的打乱结果，这在测试时或希望对给定输入获得相同随机顺序时很有帮助。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ shuffle(["a", "b", "c", "d"]) }}'
type: list
output: '["c", "a", "d", "b"]'

---
filter: '{{ ["a", "b", "c", "d"] | shuffle }}'
type: list
output: '["c", "a", "d", "b"]'
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
shuffle(
    *args: list | Any,
    seed: Any = None,
) -> list
```

### 函数参数

以下参数可以提供给此函数。

{% function_parameters %}
value:
  description: >
    要打乱顺序的项目列表。可以作为列表提供，也可以作为多个独立的参数提供。
  required: true
  type: list
seed:
  description: >
    可选的种子值，用于可复现的打乱。使用相同的种子时，每次都会产生相同的顺序。
  required: false
  type: any
{% endfunction_parameters %}

## 使用种子实现可复现的打乱

传入一个种子以每次获得相同的打乱顺序。这在测试时，或者当您希望基于某个已知值获得一致的随机化结果时非常有用。

{% example %}
template: '{{ shuffle(["a", "b", "c", "d"], seed="fixed") }}'
type: list
output: '["b", "d", "a", "c"]'
{% endexample %}

## 需要了解的信息

- 每次模板渲染时都会返回一个新的随机顺序。使用 `shuffle` 的模板实体（entity）会经常重新求值并发生变化。
- 传入一个 `seed` 可以获得可复现的顺序，这对于测试或需要与日期绑定的稳定随机性非常有用。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 随机选择一条问候语

打乱一个列表并取第一个项目，以随机选择一个值。

{% example %}
template: |
  {{ shuffle(["Hello!", "Hi there!", "Welcome!", "Good day!"]) | first }}
type: string
output: "Welcome!"
{% endexample %}

### 打乱独立的参数

您也可以将项目作为独立的参数传入，而不是作为列表传入。

{% example %}
template: '{{ shuffle("red", "green", "blue") }}'
type: list
output: '["green", "red", "blue"]'
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
