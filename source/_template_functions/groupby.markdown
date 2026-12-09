---
title: "按属性对项目分组：groupby"
function_name: "groupby"
description: "按共同属性对项目列表进行分组，生成 (grouper, list) 对的列表。"
available_as:
  - filter
category: collection
return_type: list
limited: true
since: "0.7"
related_functions:
  - sort
  - selectattr
  - map
  - unique
---

`groupby` 过滤器按共同属性对列表中的项目进行分组，生成 `(grouper, list)` 对的列表，其中 `grouper` 是属性值，`list` 包含所有共享该值的项目。

当你想按共享属性组织 {% term entities %} 时，这非常有用。例如，你可以按区域对灯进行分组、按状态对传感器进行分组，或按制造商对设备进行分组。其结果让你可以遍历每个组，并将组内的项目一起显示或处理。它与 [`expand`](/home-assistant/template-functions/expand/) 配合使用效果尤佳，可以将大量实体组织成有意义的类别。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: |
  {% for state, entities in expand("light.home_lights") | groupby("state") %}
    {{ state }}: {{ entities | map(attribute="entity_id") | join(", ") }}
  {% endfor %}
type: string
output: |
  off: light.bedroom, light.garage
  on: light.kitchen, light.living_room
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
groupby(
    value: list,
    attribute: str,
    default: Any = None,
    case_sensitive: bool = False,
) -> list[tuple]
```

### 函数参数

以下参数可以提供给此过滤器。

{% function_parameters %}
value:
  description: >
    要分组的项目列表。
  required: true
  type: list
attribute:
  description: >
    用于分组的属性。支持使用点号表示法访问嵌套属性（例如 `attributes.device_class`）。
  required: true
  type: string
default:
  description: >
    对于没有该属性的项目所使用的分组值。如果未提供，没有该属性的项目会导致错误。
  required: false
  type: any
case_sensitive:
  description: >
    仅大小写不同的值（例如 `On` 和 `on`）是否分到不同的组。默认情况下，它们分到同一个组。
  required: false
  default: "false"
  type: boolean
{% endfunction_parameters %}

## 使用点号属性进行分组

使用点号表示法按嵌套属性进行分组。

{% example %}
template: |
  {% for device_class, entities in expand("sensor.home_sensors")
    | groupby("attributes.device_class") %}
    {{ device_class }}: {{ entities | length }} sensors
  {% endfor %}
title: 按设备类型对传感器进行分组
type: string
output: |
  humidity: 3 sensors
  temperature: 5 sensors
{% endexample %}

## 缺失属性的默认值

使用 `default` 参数来包含缺少分组属性的项目。没有设备类型的传感器没有 `device_class` 属性，因此它们会进入 `none` 组。

{% example %}
template: |
  {% for device_class, sensors in expand("sensor.home_sensors")
    | groupby("attributes.device_class", default="none") %}
    {{ device_class }}: {{ sensors | map(attribute="entity_id") | join(", ") }}
  {% endfor %}
type: string
output: |
  humidity: sensor.bathroom_humidity
  none: sensor.last_notification
  temperature: sensor.kitchen_temperature, sensor.living_room_temperature
{% endexample %}

## 值得了解的信息

- 你不需要先对项目进行排序。该过滤器会按分组属性对它们进行排序，因此各组会按该顺序输出。
- 如果某个项目没有该属性，而你没有设置 `default`，模板将因错误而失败。
- 默认情况下，分组不区分大小写。`On` 和 `on` 会进入同一个组，并且该组以其中第一个项目的值命名。若要将它们分开，请设置 `case_sensitive=true`。
- 返回一个 `(grouper, items)` 元组的列表，你可以在 `for` 循环中解包它。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 按状态对实体进行分组

按当前状态值对组中的所有实体进行分组。

{% example %}
template: |
  {% for state, entities in expand("light.home_lights") | groupby("state") %}
    {{ state | upper }}: {{ entities | map(attribute="name") | join(", ") }}
  {% endfor %}
type: string
output: |
  OFF: Bedroom light, Garage light
  ON: Kitchen light, Living room light
{% endexample %}

### 统计每个组中的实体数量

显示每个组中有多少实体的摘要。

{% example %}
template: |
  {% for state, entities in expand("light.home_lights") | groupby("state") %}
    {{ entities | length }} light(s) are {{ state }}
  {% endfor %}
type: string
output: |
  2 light(s) are off
  2 light(s) are on
{% endexample %}

### 按单位对传感器进行分组并计算平均值

按测量单位对温度传感器进行分组，并计算每个单位的平均值。如果你的部分传感器以 °C 报告而其他传感器以 °F 报告，这会非常有用。

{% example %}
template: |
  {% for unit, sensors in expand("sensor.temperature_sensors")
    | groupby("attributes.unit_of_measurement") %}
    {{ unit }}: {{ sensors | map(attribute="state") | map("float")
       | average | round(1) }}
  {% endfor %}
type: string
output: |
  °C: 21.1
  °F: 70.3
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
