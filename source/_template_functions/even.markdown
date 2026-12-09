---
title: "测试是否为偶数：even"
function_name: "even"
description: "测试一个数字是否为偶数。"
available_as:
  - test
category: math
return_type: boolean
limited: true
since: "0.7"
related_functions:
  - odd
  - divisibleby
  - int
---

`even` 测试用于检查一个整数是否为偶数（能被 2 整除且无余数）。对于偶数它返回 `true`，对于奇数返回 `false`。

它常用于循环中，为每隔一项应用交替的样式或逻辑。例如，你可以用它来交替 Markdown 表格中行的颜色，或者对仪表盘上显示的列表中偶数序号的项应用不同的格式。

{% include template_functions/usage.md %}

{% template_function_usage %}
test: |
  {% if 4 is even %}
    It is even
  {% endif %}
type: string
output: "It is even"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
even(
    value: int,
) -> bool
```

### 函数参数

以下参数可以提供给此测试。

{% function_parameters %}
value:
  description: >
    要测试的整数。如果该值能被 2 整除，则返回 `true`。
  required: true
  type: integer
{% endfunction_parameters %}

## 良好实践

- 零被视为偶数。
- 输入必须是整数。传入浮点数或字符串会引发错误。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 检查各种数字

{% example %}
template: |
  {{ 4 is even }}
  {{ 7 is even }}
  {{ 0 is even }}
type: boolean
output: |
  true
  false
  true
{% endexample %}

### 从列表中筛选偶数

使用 [`select`](/home-assistant/template-functions/select/) 从一个范围中仅提取偶数。

{% example %}
template: '{{ range(1, 11) | select("even") | list }}'
type: list
output: "[2, 4, 6, 8, 10]"
{% endexample %}

### 循环中的交替逻辑

对偶数和奇数迭代应用不同的格式。

{% example %}
template: |
  {% for i in range(1, 5) %}
    {{ i }}: {{ "even" if i is even else "odd" }}
  {% endfor %}
type: string
output: |
    1: odd
    2: even
    3: odd
    4: even
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
