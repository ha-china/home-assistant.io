---
title: "转换为集合：set"
function_name: "set"
description: "将可迭代对象转换为集合，去除重复值。"
available_as:
  - function
category: collection
return_type: set
limited: true
since: "2023.1"
related_functions:
  - set_test
  - tuple
  - intersect
  - union
  - difference
---

`set` 模板函数将一个集合（collection，例如列表）转换为集合（set）。集合（set）是一种无序的、由唯一值组成的集合（collection），因此输入中的任何重复项都会被自动移除。这为您提供了一种快速去重列表的方法。

当您只需要处理唯一值时，这非常有用。例如，如果您从多个来源收集实体（entity）状态，而其中一些出现了多次，转换为集合即可去除重复项。您还可以用它来统计不同值的数量，或者为集合运算（例如 [`intersect`](/home-assistant/template-functions/intersect/)、[`union`](/home-assistant/template-functions/union/) 和 [`difference`](/home-assistant/template-functions/difference/)）准备数据。请注意，集合是无序的，因此其中的项可能与原始列表的顺序不同。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ set([1, 2, 2, 3, 3, 3]) }}'
type: set
output: "{1, 2, 3}"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
set(
    value: list,
) -> set
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
value:
  description: >
    要转换为集合的集合（collection）。重复值将被移除。
  required: true
  type: list
{% endfunction_parameters %}

## 良好实践

- 集合是无序的，因此当您需要稳定的顺序时，请添加 [`| list | sort`](/home-assistant/template-functions/sort/)。如果要在去除重复项的同时保持原始顺序，请改用 [`unique`](/home-assistant/template-functions/unique/) 过滤器。
- 所有项都必须是可哈希的。输入中包含列表或字典会引发错误。
- 统计不同值数量的一个快捷方法是 `set(values) | count`。`set` 是一个函数而不是过滤器，因此 `values | set` 无法工作。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 统计唯一值的数量

了解一组{% term entities %}中存在多少种不同的状态。

{% example %}
template: |
  {{
    set(expand("light.home_lights") | map(attribute="state"))
    | count
  }}
type: integer
output: "2"
{% endexample %}

### 列表去重

从检测到的对象列表中移除重复项。集合没有顺序，因此请对结果进行排序，以便每次都获得相同的顺序。

{% example %}
template: '{{ set(["person", "car", "person", "dog", "car"]) | list | sort }}'
type: list
output: '["car", "dog", "person"]'
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
