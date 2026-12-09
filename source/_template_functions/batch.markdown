---
title: "将列表拆分为批次：batch"
function_name: "batch"
description: "将列表拆分为指定大小的较小批次。"
available_as:
  - filter
category: collection
return_type: list
limited: true
since: "0.7"
related_functions:
  - slice
  - groupby
  - flatten
---

`batch` 过滤器将一个列表拆分为给定大小的较小子列表（批次）。如果最后一个批次的条目数少于请求的大小，你可以选择提供一个填充值来补齐它。

当你需要以固定大小的分组来处理或显示条目时，这非常有用。例如，你可能想在仪表盘上以每行三个的方式显示 {% term entities %}，创建每条消息包含有限数量条目的通知消息，或者以可管理的块来遍历一个大型的 {% term devices %} 列表。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ [1, 2, 3, 4, 5] | batch(2) | list }}'
type: list
output: "[[1, 2], [3, 4], [5]]"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
batch(
    value: list,
    linecount: int,
    fill_with: Any = None,
) -> list[list]
```

### 函数参数

以下参数可以提供给此过滤器。

{% function_parameters %}
value:
  description: >
    要拆分为批次的列表。
  required: true
  type: list
linecount:
  description: >
    每个批次的条目数。
  required: true
  type: integer
fill_with:
  description: >
    当最后一个批次的条目数少于批次大小时，用于填充该批次的值。如果未提供，最后一个批次可能比其他批次短。
  required: false
  type: any
{% endfunction_parameters %}

## 填充最后一个批次

使用 `fill_with` 参数来填充最后一个批次，使所有批次具有相同数量的条目。

{% example %}
template: '{{ [1, 2, 3, 4, 5] | batch(3, "N/A") | list }}'
type: list
output: '[[1, 2, 3], [4, 5, "N/A"]]'
{% endexample %}

## 须知

- 返回一个生成器，因此在将其与 [`length`](/home-assistant/template-functions/length/) 一起使用或迭代两次之前，请先添加 [`| list`](/home-assistant/template-functions/list/)。
- 如果不使用 `fill_with`，最后一个批次可能小于请求的大小。
- 批次大小必须是正整数。传入零会引发错误。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 按行显示实体

将实体状态列表拆分为每行三个，以便进行格式化显示。

{% example %}
template: |
  {% set lights = ["light.kitchen", "light.bedroom", "light.hall",
                   "light.porch", "light.garage"] %}
  {% for row in lights | batch(3) %}
    Row {{ loop.index }}: {{ row | join(", ") }}
  {% endfor %}
type: string
output: |
  Row 1: light.kitchen, light.bedroom, light.hall
  Row 2: light.porch, light.garage
{% endexample %}

### 分块处理设备

以可管理的批次遍历一个大型的条目列表。

{% example %}
template: |
  {% set items = range(10) | list %}
  {% for chunk in items | batch(4) %}
    Batch {{ loop.index }}: {{ chunk | join(", ") }}
  {% endfor %}
type: string
output: |
  Batch 1: 0, 1, 2, 3
  Batch 2: 4, 5, 6, 7
  Batch 3: 8, 9
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
