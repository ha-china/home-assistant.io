---
title: "生成数字序列：range"
function_name: "range"
description: "生成一个数字序列，类似于 Python 的 range()。常用于循环特定次数。"
available_as:
  - function
category: functional
return_type: list
limited: true
since: "0.7"
related_functions:
  - zip
  - random
---

`range` 模板函数用于生成一个数字序列。它的用法与 Python 内置的 `range()` 函数完全相同。你可以只传入一个结束值，得到从 0 开始到（但不包含）该值的数字，也可以提供起始值、结束值和步长值，以完全控制序列的生成。

这是 Home Assistant 模板中最常用的函数之一，尤其当你需要循环特定次数或生成一系列带编号的值时。例如，你可能想检查一组带编号的实体、重复某个动作一定次数，或按固定间隔构建一个值列表。由于 `range` 是惰性生成值的，你可能需要通过 `| list` 管道来查看完整输出。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ range(5) | list }}'
type: list
output: "[0, 1, 2, 3, 4]"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
range(
    stop: int,
) -> generator[int]

range(
    start: int,
    stop: int,
    step: int = 1,
) -> generator[int]
```

### 函数参数

以下参数可以提供给此函数。

{% function_parameters %}
start:
  description: >
    序列的起始数字。当只给出结束值时，默认为 `0`。
  required: false
  default: "0"
  type: integer
stop:
  description: >
    序列的结束。结束值不包含在输出中。
  required: true
  type: integer
step:
  description: >
    序列中每个数字之间的增量。默认为 `1`。可以为负数以向下计数。
  required: false
  default: "1"
  type: integer
{% endfunction_parameters %}

## 指定起始值和结束值

生成从 0 以外的某个值开始的数字。

{% example %}
template: '{{ range(1, 6) | list }}'
title: 数字 1 到 5
type: list
output: "[1, 2, 3, 4, 5]"
{% endexample %}

## 使用步长值

以自定义增量生成每隔一个数字的序列。

{% example %}
template: '{{ range(0, 10, 2) | list }}'
title: 10 以下的偶数
type: list
output: "[0, 2, 4, 6, 8]"
{% endexample %}

## 向下计数

使用负步长进行反向计数。

{% example %}
template: '{{ range(5, 0, -1) | list }}'
title: 倒计时
type: list
output: "[5, 4, 3, 2, 1]"
{% endexample %}

## 需要知道

- 结束值是排他的，因此 `range(1, 5)` 会生成 `1, 2, 3, 4`。
- 添加 [`| list`](/home-assistant/template-functions/list/) 以将 range 具体化，用于长度检查或打印。生成器无法重复使用。
- 向下计数需要负步长。使用默认步长的 `range(5, 0)` 会返回空序列。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 检查一组带编号的实体

遍历一系列带编号的 {% term sensors %}，找出哪些处于活动状态。

{% example %}
template: |
  {% for i in range(1, 5) %}
    {% set entity = "binary_sensor.zone_" ~ i %}
    {% if is_state(entity, "on") %}
      Zone {{ i }} is active
    {% endif %}
  {% endfor %}
type: string
output: |
  Zone 2 is active
  Zone 4 is active
{% endexample %}

### 统计打开的窗户

将 `range` 与 [`namespace`](/home-assistant/template-functions/namespace/) 结合使用，统计有多少个带编号的窗户传感器处于打开状态。

{% example %}
template: |
  {% set ns = namespace(count=0) %}
  {% for i in range(1, 7) %}
    {% if is_state("binary_sensor.window_" ~ i, "on") %}
      {% set ns.count = ns.count + 1 %}
    {% endif %}
  {% endfor %}
  {{ ns.count }} windows open
type: string
output: "2 windows open"
{% endexample %}

### 构建百分比条

根据传感器数值创建基于文本的进度指示器。

{% example %}
template: |
  {% set level = states("sensor.battery_level") | int(0) %}
  {% set filled = (level / 10) | round(0) | int %}
  [
  {%- for i in range(10) -%}
    {% if i < filled %}#{% else %}-{% endif %}
  {%- endfor -%}
  ] {{ level }}%
type: string
output: "[######----] 60%"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
