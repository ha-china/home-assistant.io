---
title: "合并字典：combine"
function_name: "combine"
description: "将多个字典合并为一个。"
available_as:
  - function
  - filter
category: collection
return_type: dict
limited: true
since: "2022.10"
related_functions:
  - to_json
  - from_json
  - merge_response
---

`combine` 模板函数将多个字典合并为一个字典。当同一个键出现在多个字典中时，最后一个字典中的值会生效。这样，你就可以通过组合较小的片段来构建复杂的数据结构。

当你需要将来自多个来源的数据汇总到一个字典中时，这很有用。例如，你可能想将默认设置与覆盖值组合起来，将多个 {% term entities %} 的属性合并到一个负载中，或从多个部分构建通知数据字典。可选的 `recursive` 参数可启用深度合并，此时会合并嵌套字典，而不是替换它们，这在处理深层结构化数据时很有帮助。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ combine({"a": 1}, {"b": 2}, {"c": 3}) }}'
type: dict
output: "{'a': 1, 'b': 2, 'c': 3}"

---
filter: '{{ {"a": 1} | combine({"b": 2}) }}'
type: dict
output: "{'a': 1, 'b': 2}"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
combine(
    *args: dict,
    recursive: bool = False,
) -> dict
```

### 函数参数

可以为此函数提供以下参数。

{% function_parameters %}
args:
  description: >
    One or more dictionaries to merge. When keys overlap, later dictionaries take precedence.
  required: true
  type: map
recursive:
  description: >
    If `true`, nested dictionaries are merged recursively instead of being replaced. Defaults to `false`.
  required: false
  default: "false"
  type: boolean
{% endfunction_parameters %}

## 键重叠行为

当同一个键出现在多个字典中时，最后一个字典中的值会生效。

{% example %}
template: '{{ combine({"color": "red", "size": "large"}, {"color": "blue"}) }}'
type: dict
output: "{'color': 'blue', 'size': 'large'}"
{% endexample %}

## 递归合并

使用 `recursive=true` 时，嵌套字典会合并在一起，而不是一个替换另一个。

{% example %}
template: |
  {{
    combine(
      {"settings": {"brightness": 100, "color": "warm"}},
      {"settings": {"color": "cool", "mode": "auto"}},
      recursive=true
    )
  }}
type: dict
output: "{'settings': {'brightness': 100, 'color': 'cool', 'mode': 'auto'}}"
{% endexample %}

## 须知

- 当同一个键出现在多个字典中时，较后字典中的值会生效。
- 如果不使用 `recursive=true`，嵌套字典会被直接替换，而不是合并。
- 原始字典不会被修改；会返回一个新字典。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 构建通知负载

将默认通知设置与动态内容组合起来。

{% example %}
action: |
  action:
    - action: notify.mobile
      data: >
        {{
          combine(
            {"title": "Home Assistant", "priority": "normal"},
            {"message": "Front door is " ~ states("binary_sensor.front_door")}
          )
        }}
{% endexample %}

### 将设置与覆盖值合并

从默认设置开始，并覆盖特定值。

{% example %}
template: |
  {% set defaults = {"mode": "auto", "brightness": 128, "color_temp": 300} %}
  {% set overrides = {"brightness": 255} %}
  {{ combine(defaults, overrides) }}
type: dict
output: "{'mode': 'auto', 'brightness': 255, 'color_temp': 300}"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
