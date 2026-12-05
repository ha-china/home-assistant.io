---
title: "获取某个集成的实体：integration_entities"
function_name: "integration_entities"
description: "返回与某个集成或配置条目关联的实体 ID 列表。"
available_as:
  - function
  - filter
category: entity
return_type: "list of strings"
limited: true
since: "2022.4"
related_functions:
  - config_entry_id
  - config_entry_attr
  - area_entities
  - states
---

`integration_entities` 模板函数返回属于特定 {% term integration %} 或配置条目的 {% term entity %} ID 列表。你可以传入域（domain）名称（例如 `hue`）来获取该集成的所有实体，或者传入配置条目标题（例如 `Living Room Hue Bridge`）来缩小到特定实例。

当同一个集成有多个实例，而你只需要处理其中一个实例的实体时，这尤其有用。例如，如果你有两个 Hue 网桥，可以通过各自的配置条目标题分别获取每个网桥的实体。你也可以用它来统计某个集成创建了多少个实体，或者一次性检查属于某个特定集成的所有实体的状态。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ integration_entities("hue") }}'
type: list
output: |
  [
    "light.living_room",
    "light.bedroom",
    "sensor.hue_motion",
  ]

---
filter: '{{ "hue" | integration_entities }}'
type: list
output: |
  [
    "light.living_room",
    "light.bedroom",
    "sensor.hue_motion",
  ]
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
integration_entities(
    entry_name: str,
) -> list[str]
```

### 函数参数

以下参数可以提供给此函数。

{% function_parameters %}
entry_name:
  description: >
    集成域名（例如 `hue`）或配置条目标题（例如 `Living Room Hue Bridge`）。当匹配到配置条目标题时，仅返回该特定配置条目的实体。否则，返回该域的所有实体。
  required: true
  type: string
{% endfunction_parameters %}

## 须知

- 域名会返回该集成每个配置条目的实体。使用配置条目标题可缩小到一个实例。
- 配置条目标题匹配优先于域名匹配，因此看起来像域名的标题会先作为标题进行匹配。
- 在没有匹配项时返回空列表，而不是引发错误。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 统计某个集成的实体数量

了解某个特定 {% term integration %} 注册了多少个实体。

{% example %}
template: '{{ integration_entities("zwave_js") | count }}'
type: integer
output: "42"
{% endexample %}

### 检查某个集成中是否有任何实体不可用

遍历某个集成的所有实体，检查是否有任何实体处于 `unavailable` 状态。

{% example %}
template: |
  {{
    integration_entities("mqtt")
    | select("is_state", "unavailable")
    | list
    | count > 0
  }}
type: boolean
output: "false"
{% endexample %}

### 获取特定配置条目的实体

当同一个集成有多个实例时，使用配置条目标题仅获取其中一个实例的实体。

{% example %}
template: '{{ integration_entities("Living Room Hue Bridge") }}'
type: list
output: |
  [
    "light.living_room_ceiling",
    "light.living_room_lamp",
  ]
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
