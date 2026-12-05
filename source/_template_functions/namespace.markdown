---
title: "创建可变命名空间：namespace"
function_name: "namespace"
description: "创建一个可变的命名空间对象，用于在模板中的循环作用域之间存储变量。"
available_as:
  - function
category: functional
return_type: namespace
limited: true
since: "0.7"
related_functions:
  - range
  - iif
---

当你尝试在 `for` 循环内计数或跟踪一个累计值时，很快就会遇到障碍：在循环内修改的变量在循环外无法保留。`namespace` 模板函数解决了这个问题。它创建一个特殊对象，其属性可以在任何作用域中修改，因此你的计数器、累计值或跟踪器在循环结束后仍能保留其值。

这是编写涉及循环的 Home Assistant 模板时最重要的函数之一。没有 `namespace`，你就无法在 `for` 循环内累计总数、跟踪最大值或构建结果并在之后使用。你可以用初始值创建命名空间，例如 `namespace(count=0, total=0)`，然后在循环内使用 `{% set ns.count = ns.count + 1 %}` 修改其属性。这些更改在循环结束后依然保留。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: |
  {% set ns = namespace(counter=0) %}
  {% for i in range(3) %}
    {% set ns.counter = ns.counter + 1 %}
  {% endfor %}
  {{ ns.counter }}
type: integer
output: "3"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
namespace(
    **kwargs: Any,
) -> Namespace
```

### 函数参数

以下参数可以提供给此函数。

{% function_parameters %}
kwargs:
  description: >
    任意数量的关键字参数，它们将成为命名空间对象上的属性。例如，`namespace(total=0, name="")` 会创建一个命名空间，其中 `total` 属性设置为 `0`，`name` 属性设置为空字符串。
  required: false
  type: any
{% endfunction_parameters %}

## 为什么需要 namespace

如果没有命名空间，在循环内设置的变量不会在循环外保留。这是一个常见的困惑来源。

{% example %}
template: |
  {# This does NOT work as expected #}
  {% set count = 0 %}
  {% for i in range(3) %}
    {% set count = count + 1 %}
  {% endfor %}
  {{ count }}
title: 不使用 namespace（无法正常工作）
type: integer
output: "0"
{% endexample %}

{% example %}
template: |
  {# This works correctly with namespace #}
  {% set ns = namespace(count=0) %}
  {% for i in range(3) %}
    {% set ns.count = ns.count + 1 %}
  {% endfor %}
  {{ ns.count }}
title: 使用 namespace（正确）
type: integer
output: "3"
{% endexample %}

## 需要了解的内容

- 如果没有命名空间，循环内的 `{% set %}` 不会在循环外保留。这是使用此函数的主要原因。
- 使用点号表示法访问属性（`ns.count`），并使用 `{% set ns.count = ... %}` 更新它们。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 累计多个实体的能耗

在循环内累计多个 {% term sensors %} 的总量。

{% example %}
template: |
  {% set ns = namespace(total=0) %}
  {% for entity in states.sensor
    | selectattr("attributes.device_class", "eq", "energy")
    | list %}
    {% set ns.total = ns.total + entity.state | float(0) %}
  {% endfor %}
  {{ ns.total | round(1) }} kWh
type: string
output: "47.3 kWh"
{% endexample %}

### 找出最热的房间

跟踪最高温度及其所属的房间。

{% example %}
template: |
  {% set ns = namespace(max_temp=-999, room="unknown") %}
  {% for sensor in states.sensor
    | selectattr("attributes.device_class", "eq", "temperature")
    | list %}
    {% if sensor.state | float(0) > ns.max_temp %}
      {% set ns.max_temp = sensor.state | float(0) %}
      {% set ns.room = sensor.name %}
    {% endif %}
  {% endfor %}
  {{ ns.room }}: {{ ns.max_temp }}°C
type: string
output: "Kitchen: 23.5°C"
{% endexample %}

### 构建已开启灯具的逗号分隔列表

将已开启的灯具名称收集到一个字符串中。

{% example %}
template: |
  {% set ns = namespace(names=[]) %}
  {% for light in states.light | selectattr("state", "eq", "on") | list %}
    {% set ns.names = ns.names + [light.name] %}
  {% endfor %}
  {{ ns.names | join(", ") }}
type: string
output: "Living Room, Kitchen, Hallway"
{% endexample %}

### 统计符合条件的实体数量

使用命名空间计数器统计当前有多少扇门处于打开状态。

{% example %}
template: |
  {% set ns = namespace(open=0) %}
  {% for entity in states.binary_sensor
    | selectattr("attributes.device_class", "eq", "door")
    | selectattr("state", "eq", "on")
    | list %}
    {% set ns.open = ns.open + 1 %}
  {% endfor %}
  {{ ns.open }} door{{ "s" if ns.open != 1 }} open
type: string
output: "2 doors open"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
