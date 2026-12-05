---
title: "循环取值：cycler"
function_name: "cycler"
description: "创建一个可在值列表之间循环的对象。适用于在循环中交替使用不同的值。"
available_as:
  - function
category: functional
return_type: cycler
limited: true
since: "0.7"
related_functions:
  - range
  - joiner
---

`cycler` 模板函数会创建一个对象，该对象可在一系列值之间循环。你先用想要循环的值初始化它，然后在每次迭代时调用 `.next()` 前进到下一个值。`.current` 属性保存当前值，`.reset()` 方法则回到开头。

当你需要在循环中交替使用不同的值时，这会很方便。例如，你可以在两个标签之间交替、轮换一组图标，或在多个状态指示器之间循环。虽然在典型的 Home Assistant 模板中不太常用，但它可以简化需要重复序列的模式。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: |
  {% set cycle = cycler("odd", "even") %}
  {% for i in range(4) %}
    {{ cycle.next() }}
  {% endfor %}
type: string
output: |
  odd
  even
  odd
  even
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
cycler(
    *items: Any,
) -> Cycler
```

### 函数参数

以下参数可提供给此函数。

{% function_parameters %}
items:
  description: >
    两个或更多用于循环的值。每次调用 `.next()` 时，cycler 会前进到下一个值，并在到达末尾后回绕到开头。
  required: true
  type: any
{% endfunction_parameters %}

## 须知

- 至少需要两个值。只传入一个值或不传入任何值都会引发错误。
- `.current` 会查看当前值而不前进；`.next()` 则移动到下一个值。
- cycler 与模板的运行绑定。再次调用模板时会重新从第一个值开始。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 在列表中交替标签

在遍历项目时循环使用标签。

{% example %}
template: |
  {% set priority = cycler("high", "medium", "low") %}
  {% set rooms = ["Living Room", "Kitchen", "Bedroom"] %}
  {% for room in rooms %}
    {{ room }}: {{ priority.next() }}
  {% endfor %}
type: string
output: |
  Living Room: high
  Kitchen: medium
  Bedroom: low
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
