---
title: "转换列表项：map"
function_name: "map"
description: "对列表中的每个项目应用过滤器，或从每个项目中提取属性。"
available_as:
  - filter
category: collection
return_type: iterable
limited: true
since: "0.7"
related_functions:
  - select
  - selectattr
  - expand
  - sort
---
`map` 过滤器对列表中的每一项应用一种转换并返回结果。它主要有两种使用方式：使用 `attribute=` 从每一项中提取属性，或者通过将过滤器名称作为字符串传入来对每一项应用另一个过滤器。这是标准的 Jinja `map` 过滤器。你可以按名称传入任何过滤器，包括 Home Assistant 添加的过滤器，例如 `as_datetime`。

这是 Home Assistant 模板中使用最频繁的过滤器之一。你几乎可以在每一个处理 {% term entities %} 集合的模板中找到它。`attribute=` 形式从 [`expand`](/home-assistant/template-functions/expand/) 返回的实体状态对象中提取诸如 `.state`、`.entity_id` 或 `.name` 之类的值。过滤器形式则允许你对列表中的每一项应用诸如 [`float`](/home-assistant/template-functions/float/)、[`int`](/home-assistant/template-functions/int/) 或 [`round`](/home-assistant/template-functions/round/) 之类的转换，从而构建出将原始实体数据转换为有用结果的过滤器链。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ expand("sensor.temperature_sensors") | map(attribute="state") | list }}'
type: list
output: '["21.5", "19.8", "22.3"]'
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
map(
    value: list,
    *args: str,
    attribute: str | int | None = None,
    default: Any = None,
) -> iterable
```

### 函数参数

可以为该过滤器提供以下参数。

{% function_parameters %}
value:
  description: >
    需要进行转换的项的列表。
  required: true
  type: list
args:
  description: >
    提取属性时省略此参数。应用过滤器时，将过滤器名称作为字符串传入（例如 [`float`](/home-assistant/template-functions/float/)、[`int`](/home-assistant/template-functions/int/)、[`upper`](/home-assistant/template-functions/upper/)），后面可以选择性地跟上该过滤器的参数。
  required: false
  type: string
attribute:
  description: >
    要从每一项中提取的属性名称。支持使用点号表示法访问嵌套属性（例如 `attributes.brightness`）。也可以使用数字作为索引，例如 `0` 或 `"items.0"`。
  required: false
  type: string
default:
  description: >
    当某一项不具有指定属性时使用的默认值。它不会替换已存在但被设置为 `None` 的属性。仅与 `attribute=` 一起使用。
  required: false
  type: any
{% endfunction_parameters %}

## 从每一项中提取属性

使用 `attribute=` 从列表中的每一项提取特定属性。

{% example %}
template: |
  {{
    expand("light.home_lights")
    | map(attribute="entity_id")
    | list
  }}
title: 从展开的分组中获取实体 ID
type: list
output: '["light.bedroom", "light.kitchen", "light.living_room"]'
{% endexample %}

## 对每一项应用过滤器

将过滤器名称作为字符串传入，即可将其应用于列表中的每一项。

{% example %}
template: |
  {{
    ["21.5", "19.8", "22.3"]
    | map("float")
    | list
  }}
title: 将字符串值转换为浮点数
type: list
output: "[21.5, 19.8, 22.3]"
{% endexample %}

## 嵌套属性访问

使用点号表示法访问嵌套属性。

{% example %}
template: |
  {{
    expand("light.home_lights")
    | selectattr("state", "eq", "on")
    | map(attribute="attributes.brightness")
    | list
  }}
title: 获取所有已开启的灯的亮度
type: list
output: "[255, 128, 64]"
{% endexample %}

## 需要了解的事项

- 返回的是一个可迭代对象，而不是列表。在与 [`length`](/home-assistant/template-functions/length/)、[`first`](/home-assistant/template-functions/first/) 一起使用或循环两次之前，请先添加 [`| list`](/home-assistant/template-functions/list/)。
- `attribute=` 用于提取属性；将过滤器名称作为第一个位置参数传入，则会将该过滤器应用于每一项。只能使用其中之一，不能同时使用。
- 除非你传入 `default=`，否则缺失的属性将为未定义。发生这种情况时，Home Assistant 会记录一条警告。
- `default=` 只会替换缺失的属性。要同时替换 `None` 值，请添加 `| map("default", 0, true)`。
- `map("float")` 在遇到诸如 `unavailable` 之类的状态时会引发错误。为避免这种情况，请传入一个默认值：`map("float", 0)`。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 计算某个分组的平均温度

提取状态值，转换为浮点数，然后计算平均值。

{% example %}
template: |
  {{
    expand("sensor.temperature_sensors")
    | map(attribute="state")
    | map("float")
    | average
  }}
type: float
output: "21.2"
{% endexample %}

### 获取分组中所有实体的友好名称

{% example %}
template: |
  {{
    expand("light.home_lights")
    | map(attribute="name")
    | list
  }}
type: list
output: '["Bedroom light", "Kitchen light", "Living room light"]'
{% endexample %}

### 将 map 与 round 串联以实现整洁显示

通过串联多个 `map` 调用来应用多种转换。

{% example %}
template: |
  {{
    expand("sensor.temperature_sensors")
    | map(attribute="state")
    | map("float")
    | map("round", 1)
    | list
  }}
type: list
output: "[21.5, 19.8, 22.3]"
{% endexample %}

### 对列表应用字符串过滤器

使用 `map` 对每一项应用字符串转换。

{% example %}
template: |
  {{
    ["hello", "world", "template"]
    | map("upper")
    | list
  }}
type: list
output: '["HELLO", "WORLD", "TEMPLATE"]'
{% endexample %}

### 为已关闭的灯提供默认值

处于关闭状态的灯，其 `brightness` 属性会被设置为 `None`。由于该属性存在，`default=` 不会替换它。请改用 `default` 过滤器，并将 `true` 作为第二个参数，以替换 `None` 值。

{% example %}
template: |
  {{
    expand("light.home_lights")
    | map(attribute="attributes.brightness")
    | map("default", 0, true)
    | list
  }}
title: 已关闭的灯的亮度以 0 表示
type: list
output: "[255, 0, 128]"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
