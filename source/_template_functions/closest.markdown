---
title: "查找最近的实体：closest"
function_name: "closest"
description: "查找距离给定位置、家庭或其他实体最近的实体。"
available_as:
  - function
  - filter
category: state
return_type: State
limited: false
since: "0.7"
related_functions:
  - distance
  - states
  - expand
---

`closest` 模板函数会查找在地理位置上最接近给定位置的 {% term entity %}。默认情况下，它会以你的家庭位置作为比较对象，但你也可以指定坐标或另一个实体作为参考点。

这对于基于位置的 {% term automations %} 很有用。例如，你可以找出哪位家庭成员离家最近、哪家商店离你当前位置最近，或者哪个设备跟踪器最接近特定 {% term zone %}。该函数返回完整的状态对象，因此你可以访问实体的名称、状态、属性和 ID。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ closest(states.device_tracker).name }}'
type: string
output: Phone
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
closest(
    *args: str | State | list,
) -> State | None
```

### 函数参数

以下参数可提供给此函数。

{% function_parameters %}
args:
  description: >
    可以通过多种方式调用。仅传入实体或分组时，它会查找离家庭最近的实体。传入坐标或区域后再传入实体时，它会查找离该点最近的实体。返回一个状态对象；如果没有任何实体具有位置数据，则返回 `None`。
  required: true
  type: any
{% endfunction_parameters %}

## 调用 closest 的不同方式

查找离家最近的实体：

{% example %}
template: '{{ closest(states.device_tracker).name }}'
title: 离家庭最近的设备跟踪器
type: string
output: Phone
{% endexample %}

查找离特定区域最近的实体：

{% example %}
template: '{{ closest("zone.work", states.device_tracker).name }}'
title: 离工作地点最近的设备跟踪器
type: string
output: Tablet
{% endexample %}

查找离特定坐标最近的实体：

{% example %}
template: '{{ closest(52.5, 13.4, states.device_tracker).name }}'
title: 离坐标最近的实体
type: string
output: Phone
{% endexample %}

## 注意事项

- 当没有任何实体具有可用的 GPS 坐标时，返回 `None`，因此在访问 `.name` 或其他属性之前请先检查。
- 只有带有纬度和经度属性的实体才会被考虑。没有坐标的实体会被静默跳过。
- 返回完整的状态对象，而不仅仅是实体 ID 或名称。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 显示谁离家最近及其距离

将 `closest` 与 [`distance`](/home-assistant/template-functions/distance/) 结合使用，可同时显示谁最近以及他们有多远。

{% example %}
template: |
  {% set nearest = closest(states.person) %}
  {{ nearest.name }} is closest at
  {{ distance(nearest) | round(1) }} km away
type: string
output: Paulus is closest at 2.3 km away
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
