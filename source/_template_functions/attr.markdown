---
title: "获取对象属性：attr"
function_name: "attr"
description: "当属性名来自变量时，从对象中读取该属性。"
available_as:
  - filter
category: collection
return_type: any
limited: true
since: "0.7"
related_functions:
  - state_attr
  - device_attr
  - map
---

`attr` 过滤器按名称从对象中读取属性，方式与点号相同。写 `foo | attr("bar")` 的效果就像写 `foo.bar` 一样。与点号不同的是，`attr` 永远不会回退到字典键，例如 `foo["bar"]`。区别在于，使用 `attr` 时，属性名可以来自变量，或在模板运行时动态构建，而不是作为固定文本写死在模板中。

当你事先不知道需要读取哪个属性时，这非常有用。你可以把属性名存储在变量中，然后在状态对象（state object）上查找它，或者遍历一个属性名列表并依次读取每一个。对于大多数日常模板，普通的点号写法（`states.sensor.temperature.state`）更简单，应当优先使用。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ states.sensor.temperature | attr("state") }}'
type: string
output: "21.5"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
attr(
    value: Any,
    name: str,
) -> Any
```

### 函数参数

以下参数可以提供给此过滤器。

{% function_parameters %}
value:
  description: >
    要从中读取的对象。最常见的是像 `states.sensor.temperature` 这样的状态对象。
  required: true
  type: any
name:
  description: >
    要读取的属性，以文本形式表示。在状态对象上，常见值包括 `state`、`entity_id`、`attributes`、`last_changed`、`last_updated`、`domain`、`object_id` 和 `name`。实体的属性（attribute），例如灯的 `brightness`，无法通过这种方式访问。
  required: true
  type: string
{% endfunction_parameters %}

## 使用变量名

使用变量在运行时决定从对象中读取哪个属性。

{% example %}
template: |
  {% set field = "state" %}
  {{ states.sensor.temperature | attr(field) }}
type: string
output: "21.5"
{% endexample %}

## 需要了解的事项

- 此过滤器读取的是对象属性，而不是实体的状态属性。例如，`states.light.living_room | attr("brightness")` 会返回未定义的值。对于实体属性，请改用 [`state_attr`](/home-assistant/template-functions/state_attr/) 或 `.attributes.brightness`。
- 它不会读取字典键。例如，`{"a": 1} | attr("a")` 会返回未定义的值。
- 以下划线（`_`）开头的名称会被阻止访问。
- 当属性不存在时，它会产生一个未定义的值，这与 [`| default(value)`](/home-assistant/template-functions/default/) 配合使用效果很好。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 动态访问状态对象的属性

根据变量从实体状态对象中检索不同的属性。

{% example %}
template: |
  {% set prop = "last_changed" %}
  {{ states.light.living_room | attr(prop) }}
type: string
output: "2026-04-03 10:15:00.123456+00:00"
{% endexample %}

### 遍历多个属性

遍历一个属性名列表，并从状态对象中逐一检索每个属性。

{% example %}
template: |
  {% set fields = ["entity_id", "state"] %}
  {%- for field in fields %}
  {{ field }}: {{ states.sensor.temperature | attr(field) }}
  {%- endfor %}
type: string
output: |
  entity_id: sensor.temperature
  state: 21.5
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
