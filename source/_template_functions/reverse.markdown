---
title: "反转列表或字符串：reverse"
function_name: "reverse"
description: "反转列表中条目的顺序或字符串中字符的顺序。"
available_as:
  - filter
category: collection
return_type: any
limited: true
since: "0.7"
related_functions:
  - sort
  - first
  - last
---

`reverse` 过滤器会反转列表中条目的顺序或字符串中字符的顺序。应用于列表时，最后一个条目变为第一个，反之亦然。应用于字符串时，字符会被反转。

当您需要以与存储顺序相反的顺序显示条目时，这非常有用。例如，您可能有一个按时间从早到晚排序的近期事件列表，希望按从晚到早的顺序显示；或者您可能想反转 [`expand`](/home-assistant/template-functions/expand/) 在排序后返回的{% term entities %}的顺序。它提供了一种便捷的方式来翻转任何序列，而无需使用 `reverse=true` 重新排序。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ [1, 2, 3, 4, 5] | reverse | list }}'
type: list
output: "[5, 4, 3, 2, 1]"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
reverse(
    value: list | str,
) -> list | str
```

### 函数参数

以下参数可以提供给此过滤器。

{% function_parameters %}
value:
  description: >
    要反转的列表或字符串。对于列表，结果是一个反向迭代器（使用 `| list` 转换回列表）。对于字符串，直接返回反转后的字符串。
  required: true
  type: any
{% endfunction_parameters %}

## 反转字符串

应用于字符串时，字符会被直接反转。

{% example %}
template: '{{ "hello" | reverse }}'
type: string
output: "olleh"
{% endexample %}

## 需要了解的内容

- 对于列表，返回一个反向迭代器。在计数或按索引访问之前，请添加 [`| list`](/home-assistant/template-functions/list/)。
- 对于字符串，字符会被反转，这在某些情况下可能会破坏像表情符号这样的多字节序列。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 以相反顺序显示实体

反转展开后的实体的字母顺序。

{% example %}
template: |
  {{
    expand("light.home_lights")
    | sort(attribute="entity_id")
    | reverse
    | map(attribute="entity_id")
    | list
  }}
type: list
output: '["light.porch", "light.kitchen", "light.bedroom"]'
{% endexample %}

### 优先显示最近的事件

反转按时间顺序排序的列表，使最近的条目排在最前面。

{% example %}
template: |
  {% set events = ["06:00 Motion detected", "07:30 Door opened",
                   "08:15 Light turned on"] %}
  {% for event in events | reverse %}
    {{ event }}
  {% endfor %}
type: string
output: |
  08:15 Light turned on
  07:30 Door opened
  06:00 Motion detected
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
