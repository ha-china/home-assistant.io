---
title: "奇数测试：odd"
function_name: "odd"
description: "测试一个数字是否为奇数。"
available_as:
  - test
category: math
return_type: boolean
limited: true
since: "0.7"
related_functions:
  - even
  - divisibleby
  - int
---

`odd` 测试用于检查一个整数是否为奇数（不能被 2 整除）。对于奇数它返回 `true`，对于偶数返回 `false`。

与 [`even`](/home-assistant/template-functions/even/) 类似，此测试常用于循环中，以应用交替的样式或逻辑。它也可以与 [`select`](/home-assistant/template-functions/select/) 和 [`reject`](/home-assistant/template-functions/reject/) 一起使用，根据是否为奇数来筛选数字列表。

{% include template_functions/usage.md %}

{% template_function_usage %}
test: |
  {% if 3 is odd %}
    It is odd
  {% endif %}
type: string
output: "It is odd"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
odd(
    value: int,
) -> bool
```

### 函数参数

此测试可以接受以下参数。

{% function_parameters %}
value:
  description: >
    要测试的整数。如果该值不能被 2 整除，则返回 `true`。
  required: true
  type: integer
{% endfunction_parameters %}

## 良好实践

- 零是偶数，不是奇数。
- 输入必须是整数。浮点数或字符串会引发错误，除非先进行转换。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 检查各种数字

{% example %}
template: |
  {{ 3 is odd }}
  {{ 8 is odd }}
  {{ 1 is odd }}
type: boolean
output: |
  true
  false
  true
{% endexample %}

### 从列表中筛选奇数

使用 [`select`](/home-assistant/template-functions/select/) 从一个范围中仅提取奇数。

{% example %}
template: '{{ range(1, 11) | select("odd") | list }}'
type: list
output: "[1, 3, 5, 7, 9]"
{% endexample %}

### 统计奇数值的传感器

统计一组 {% term sensors %} 中有多少个具有奇数整数值。

{% example %}
template: |
  {% set values = [
    states("sensor.counter_a") | int(0),
    states("sensor.counter_b") | int(0),
    states("sensor.counter_c") | int(0)
  ] %}
  {{ values | select("odd") | list | count }} sensors have odd values
type: string
output: "2 sensors have odd values"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
