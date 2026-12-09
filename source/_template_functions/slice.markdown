---
title: "将列表切分为子列表：slice"
function_name: "slice"
description: "将一个列表切分为指定数量的、大小大致相等的子列表。"
available_as:
  - filter
category: collection
return_type: list
limited: true
since: "0.7"
related_functions:
  - batch
  - groupby
  - flatten
---

`slice` 过滤器将一个列表切分为指定数量的、大小大致相等的子列表。如果元素无法整除，靠前的子列表会比靠后的子列表多一个元素。你可以选择提供一个填充值来补齐较短的子列表。

当你需要将元素均匀分配到固定数量的组中时，这非常有用。例如，你可能想将一列{% term entities %}拆分为多列以便显示、将任务分配给多个工作进程，或者将一个集合划分为固定数量的页面。请注意，`slice` 与 [`batch`](/home-assistant/template-functions/batch/) 不同：[`batch`](/home-assistant/template-functions/batch/) 创建固定大小的组，而 `slice` 创建固定数量的组。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ [1, 2, 3, 4, 5] | slice(3) | list }}'
type: list
output: "[[1, 2], [3, 4], [5]]"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
slice(
    value: list,
    slices: int,
    fill_with: Any = None,
) -> list[list]
```

### 函数参数

以下参数可以提供给此过滤器。

{% function_parameters %}
value:
  description: >
    要切分为子列表的列表。
  required: true
  type: list
slices:
  description: >
    要创建的子列表数量。
  required: true
  type: integer
fill_with:
  description: >
    用于填充较短子列表的值，使它们具有相同的长度。如果未提供，子列表的长度可能不同。
  required: false
  type: any
{% endfunction_parameters %}

## 使用 fill_with 填充

使用 `fill_with` 参数使所有子列表具有相同数量的元素。

{% example %}
template: '{{ [1, 2, 3, 4, 5] | slice(3, "-") | list }}'
type: list
output: '[[1, 2], [3, 4], [5, "-"]]'
{% endexample %}

## 值得了解的信息

- 你指定的是子列表的数量，而不是每个子列表的大小。如果想要每组固定大小，请使用 [`batch`](/home-assistant/template-functions/batch/)。
- 返回值是一个生成器，因此如果需要迭代两次，请先添加 [`| list`](/home-assistant/template-functions/list/)。
- 当数量无法整除时，靠前的子列表会获得多余的元素。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 将实体分配到多列

将实体列表拆分为三列，以实现均衡显示。

{% example %}
template: |
  {% set lights = ["light.kitchen", "light.bedroom", "light.hall",
                   "light.porch", "light.garage", "light.office",
                   "light.bathroom"] %}
  {% for column in lights | slice(3) %}
    Column {{ loop.index }}: {{ column | join(", ") }}
  {% endfor %}
type: string
output: |
  Column 1: light.kitchen, light.bedroom, light.hall
  Column 2: light.porch, light.garage, light.office
  Column 3: light.bathroom
{% endexample %}

### 将元素分成两半

将一个列表分成大致相等的两部分。

{% example %}
template: |
  {% set items = range(8) | list %}
  {% set halves = items | slice(2) | list %}
  First half: {{ halves[0] | join(", ") }}
  Second half: {{ halves[1] | join(", ") }}
type: string
output: |
  First half: 0, 1, 2, 3
  Second half: 4, 5, 6, 7
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
