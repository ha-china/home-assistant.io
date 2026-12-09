---
title: "测试是否能被整除：divisibleby"
function_name: "divisibleby"
description: "测试一个数字是否能被另一个数字整除。"
available_as:
  - test
category: math
return_type: boolean
limited: true
since: "0.7"
related_functions:
  - even
  - odd
  - int
  - float
---

`divisibleby` 测试检查一个数字是否能被另一个数字整除（余数为零）。如果除法没有余数，则返回 `true`，否则返回 `false`。使用 `value is divisibleby(num)` 执行检查。

这可用于在循环中创建模式，例如对每第三个或第五个项目应用不同的格式。它也可以与 [`select`](/home-assistant/template-functions/select/) 和 [`reject`](/home-assistant/template-functions/reject/) 一起使用，根据整除性过滤数字列表。

{% include template_functions/usage.md %}

{% template_function_usage %}
test: |
  {% if 10 is divisibleby(5) %}
    Divisible by 5
  {% endif %}
type: string
output: "Divisible by 5"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
divisibleby(
    value: int,
    num: int,
) -> bool
```

### 函数参数

以下参数可提供给此测试。

{% function_parameters %}
value:
  description: >
    要测试的数字。
  required: true
  type: integer
num:
  description: >
    除数。此测试检查 `value` 除以 `num` 的余数是否为零。
  required: true
  type: integer
{% endfunction_parameters %}

## 须知

- 两个输入都必须是整数。浮点数会引发错误，除非先用 [`int`](/home-assistant/template-functions/int/) 转换。
- 除以零会引发错误。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 检查各种值

测试数字是否能被给定除数整除。

{% example %}
template: |
  {{ 12 is divisibleby(3) }}
  {{ 12 is divisibleby(5) }}
  {{ 100 is divisibleby(10) }}
type: boolean
output: |
  true
  false
  true
{% endexample %}

### 从列表中筛选倍数

使用 [`select`](/home-assistant/template-functions/select/) 找出列表中所有为给定数字倍数的数字。

{% example %}
template: '{{ range(1, 21) | select("divisibleby", 4) | list }}'
type: list
output: "[4, 8, 12, 16, 20]"
{% endexample %}

### 在循环中应用交替行样式

使用 `divisibleby` 在循环中每 N 次迭代创建一个模式。

{% example %}
template: |
  {% for i in range(1, 7) %}
    {{ i }}{% if i is divisibleby(3) %} (group boundary){% endif %}
  {% endfor %}
type: string
output: |
    1
    2
    3 (group boundary)
    4
    5
    6 (group boundary)
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
