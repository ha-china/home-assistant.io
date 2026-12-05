---
title: "创建字典：dict"
function_name: "dict"
description: "从关键字参数创建字典。"
available_as:
  - function
category: functional
return_type: dict
limited: true
since: "0.7"
related_functions:
  - combine
  - to_json
  - from_json
---

`dict` 模板函数从关键字参数创建一个字典（也称为映射）。每个关键字成为字典中的一个键，其值成为对应的值。这等同于 Python 的 `dict()` 构造函数，并提供了一种在模板中内联创建字典的简洁方式。

当您需要即时构建字典时，这非常有用，例如在为{% term actions %}构造数据负载、向脚本传递结构化数据，或创建查找表时。虽然您也可以使用 `{"key": "value"}` 字面量语法创建字典，但当您有很多键或想避免给键名加引号时，`dict()` 函数可能更易于阅读。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ dict(name="Living Room", brightness=255, color="warm") }}'
type: dict
output: "{'name': 'Living Room', 'brightness': 255, 'color': 'warm'}"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
dict(
    **kwargs: Any,
) -> dict
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
kwargs:
  description: >
    任意数量的关键字参数。每个关键字成为结果字典中的一个键，其参数值成为对应的值。
  required: false
  type: any
{% endfunction_parameters %}

## 谨记

- 仅接受关键字参数。包含空格、连字符或保留字的键无法使用此函数创建。请改用字面量语法 `{"my key": value}`。
- 键始终是字符串，即使它们在调用中看起来像标识符。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 构建动作数据

创建一个字典，作为数据传递给{% term action %}调用。

{% example %}
action: |
  action:
    - action: notify.mobile
      data: >
        {{
          dict(
            title="Alert",
            message="Motion detected in " ~ states("sensor.room"),
            priority="high"
          )
        }}
{% endexample %}

### 创建查找表

构建一个从键到值的映射，用于快速查找。

{% example %}
template: |
  {% set icons = dict(
    clear="☀️",
    cloudy="☁️",
    rainy="🌧️"
  ) %}
  {{ icons.get(states("weather.home"), "❓") }}
type: string
output: "☀️"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
