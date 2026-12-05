---
title: "转换为元组：tuple"
function_name: "tuple"
description: "将可迭代对象转换为元组。"
available_as:
  - function
category: collection
return_type: tuple
limited: true
since: "2023.1"
related_functions:
  - set
  - flatten
---

`tuple` 模板函数将集合（例如列表）转换为元组。元组与列表类似，但它是不可变的，也就是说其内容在创建后无法更改。当你需要一个可哈希、固定的值序列时，这会很有用。

元组在需要不可变序列的特定场景中很有用。例如，某些模板操作或比较在元组上效果更好，而且元组可以用作字典的键，因为它们是可哈希的（列表则不行）。在大多数日常 Home Assistant {% term templates %} 中，列表就足够了，但当你需要这种特定数据类型时，可以使用 `tuple`。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ tuple([1, 2, 3]) }}'
type: tuple
output: "(1, 2, 3)"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
tuple(
    value: list,
) -> tuple
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
value:
  description: >
    要转换为元组的集合。可以是列表、集合或其他任何集合。
  required: true
  type: list
{% endfunction_parameters %}

## 需要了解的内容

- 元组是不可变的。一旦创建，就无法追加或修改其中的内容。如果之后需要更改元素，请使用列表。
- 大多数 Home Assistant 模板工作并不需要元组。只有当你需要一个可哈希的值用作字典键或集合成员时，才使用元组。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 将坐标列表转换为元组

从列表创建一个固定的坐标对。

{% example %}
template: '{{ tuple([52.5, 13.4]) }}'
type: tuple
output: "(52.5, 13.4)"
{% endexample %}

### 使用元组进行比较

元组可以直接进行比较，这在检查一组值是否与预期组合匹配时非常有用。

{% example %}
template: '{{ tuple([1, 2, 3]) == tuple([1, 2, 3]) }}'
type: boolean
output: "true"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
