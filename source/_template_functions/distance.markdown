---
title: "计算距离：distance"
function_name: "distance"
description: "计算两点之间或从家出发的距离，单位为公里或英里。"
available_as:
  - function
category: state
return_type: float
limited: false
since: "0.7"
related_functions:
  - closest
  - states
---

`distance` 模板函数计算两个位置之间的直线距离。如果只提供一个位置，则计算从你家到该点的距离。位置可以指定为 {% term entity %} ID（适用于带 GPS 坐标的实体，例如地理位置区域或人员）、状态对象，或纬度/经度对。

这对于基于邻近度的 {% term automations %} 很有用。你可以在某人距离家一定范围内时发送 {% term notification %}，检查家庭成员之间相距多远，或者确定某个实体距离特定地理位置区域有多远。结果是数字，单位为你所在的单位制下的公里或英里，可用于 {% term conditions %} 和比较。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ distance("device_tracker.phone") }}'
type: float
output: 5.2
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
distance(
    *args: str | State | float,
) -> float | None
```

### 函数参数

以下参数可提供给此函数。

{% function_parameters %}
args:
  description: >
    一个或两个位置。位置可以是带 GPS 数据的实体 ID（例如 `zone.work`）、状态对象，或连续两个代表纬度和经度的数字。地理位置区域名称（如 `"Work"`）不可用，因为非实体 ID 的文本会被当作纬度读取。有效调用示例：`distance("device_tracker.phone")`（从家到该实体的距离）、`distance(52.5, 13.4)`（从家到某一纬度/经度点的距离）、`distance("device_tracker.a", "device_tracker.b")`（两个实体之间的距离）、`distance("device_tracker.phone", 52.5, 13.4)`（实体与纬度/经度点之间的距离）。
  required: true
  type: any
{% endfunction_parameters %}

## 须知

- 当任一位置缺少 GPS 坐标时返回 `None`，因此请对比较中的缺失数据进行防护。
- 结果使用你所在单位制的长度单位：公制为公里，美制为英里。要检查你的单位制，请前往 {% my general title="**设置** > **系统** > **常规**" %}。
- 只传入一个位置参数时，距离从你的 Home Assistant 家庭位置开始测量。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 到家的距离

计算某个设备跟踪器距离家有多远。

{% example %}
template: '{{ distance("device_tracker.phone") | round(1) }}'
type: float
output: 5.2
{% endexample %}

### 两个实体之间的距离

计算两个人之间的距离。

{% example %}
template: |
  {{
    distance("device_tracker.phone_a",
    "device_tracker.phone_b") | round(1)
  }}
type: float
output: 12.7
{% endexample %}

### 使用坐标计算距离

计算从家到特定纬度/经度的距离。

{% example %}
template: '{{ distance(52.5, 13.4) | round(1) }}'
type: float
output: 847.3
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
