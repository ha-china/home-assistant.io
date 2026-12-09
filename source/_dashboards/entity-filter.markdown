---
type: card
title: "实体筛选卡片"
sidebar_label: 实体筛选
description: "实体筛选卡片允许您定义一个实体列表，仅当它们处于特定状态时才进行跟踪。非常适合显示您忘记关闭的灯，或仅当人们在家时显示人员列表。"
---

实体筛选卡片允许您定义一个实体列表，仅当它们处于特定状态时才进行跟踪。非常适合显示您忘记关闭的灯，或仅当人们在家时显示人员列表。

<p class='img'>
<img src='/home-assistant/images/dashboards/entity_filter.png' alt='实体筛选卡片的截图'>
实体筛选卡片的截图。
</p>

这种类型的卡片也可以与其他支持多个实体的卡片一起使用，例如 [glance](/home-assistant/dashboards/glance/) 或 [picture-glance](/home-assistant/dashboards/picture-glance/)。默认情况下，它使用 [entities](/home-assistant/dashboards/entities/) 卡片模型。

{% include dashboard/edit_dashboard.md %}

## YAML 配置

此卡片只能通过 YAML 进行配置。

{% configuration %}
type:
  required: true
  description: "`entity-filter`"
  type: string
entities:
  required: true
  description: 实体 ID 或 `entity` 对象的列表，见下文。
  type: list
conditions:
  required: false
  description: 要检查的条件列表。参见[可用条件](#conditions-options)。*
  type: list
state_filter:
  required: false
  description: （旧版）表示状态或要检查的过滤器的字符串列表。参见[可用的旧版过滤器](#legacy-state-filters)。*
  type: list
card:
  required: false
  description: 传递给渲染结果的卡片的额外选项。
  type: map
  default: entities card
show_empty:
  required: false
  description: 当过滤器未返回任何实体时，允许隐藏卡片。
  type: boolean
  default: true
{% endconfiguration %}

*必须提供其中一个（`conditions` 或 `state_filter`）

### 实体的选项

如果您将实体定义为对象而不是字符串（通过在实体 ID 前添加 `entity:`），则可以添加更多自定义和配置：

{% configuration %}
entity:
  required: true
  description: 实体 ID。
  type: string
type:
  required: false
  description: "设置自定义卡片类型：`custom:my-custom-card`。"
  type: string
name:
  required: false
  description: 覆盖实体的默认名称。
  type: string
icon:
  required: false
  description: 覆盖图标或实体图片。您可以使用 [Material Design Icons](https://pictogrammers.com/library/mdi/) 中的任何图标。在图标名称前加上 `mdi:` 前缀，例如 `mdi:home`。
  type: string
  default: Entity domain icon
secondary_info:
  required: false
  description: "显示附加信息。取值：`entity-id`、`last-changed`。"
  type: string
format:
  required: false
  description: "状态应如何格式化。目前仅用于时间戳传感器。有效值为：`relative`、`total`、`date`、`time` 和 `datetime`。"
  type: string
conditions:
  required: false
  description: 要检查的条件列表。参见[可用条件](#conditions-options)。*
  type: list
state_filter:
  required: false
  description: （旧版）表示状态或要检查的过滤器的字符串列表。参见[可用的旧版过滤器](#legacy-state-filters)。*
  type: list
{% endconfiguration %}

*只会应用一个过滤器：如果不存在 `conditions`，则使用 `conditions` 或 `state_filter`

## 条件选项

您可以指定多个 `conditions`，在这种情况下，实体只有在满足所有条件时才会显示。

### 状态

测试实体是否具有指定的状态。

```yaml
type: entity-filter
entities:
  - climate.thermostat_living_room
  - climate.thermostat_bed_room
conditions:
  - condition: state
    state: heat
```

```yaml
type: entity-filter
entities:
  - climate.thermostat_living_room
  - climate.thermostat_bed_room
conditions:
  - condition: state
    state_not: "off"
```

```yaml
type: entity-filter
entities:
  - sensor.gas_station_1
  - sensor.gas_station_2
  - sensor.gas_station_3
conditions:
  - condition: state
    state: sensor.gas_station_lowest_price
```

{% configuration condition_state %}
condition:
  required: true
  description: "`state`"
  type: string
state:
  required: false
  description: 实体状态或 ID 等于此值。可以包含一个状态数组。*
  type: [list, string]
state_not:
  required: false
  description: 实体状态或 ID 不等于此值。可以包含一个状态数组。*
  type: [list, string]
entity:
  required: false
  description: 用于测试状态条件的可选实体 ID。如果未提供，则测试所显示实体的状态。
  type: string
{% endconfiguration %}

*必须提供其中一个（`state` 或 `state_not`）

### 数值状态

测试实体状态是否匹配阈值。

```yaml
type: entity-filter
entities:
  - sensor.outside_temperature
  - sensor.living_room_temperature
  - sensor.bed_room_temperature
conditions:
  - condition: numeric_state
    above: 10
    below: 20
```

{% configuration condition_numeric_state %}
condition:
  required: true
  description: "`numeric_state`"
  type: string
above:
  required: false
  description: 实体状态或 ID 高于此值。*
  type: string
below:
  required: false
  description: 实体状态或 ID 低于此值。*
  type: string
entity:
  required: false
  description: 用于测试数值状态条件的可选实体 ID。如果未提供，则测试所显示实体的数值状态。
  type: string
{% endconfiguration %}

*至少需要提供其中一个（`above` 或 `below`），也可以同时提供两者以匹配介于两者之间的值。

### 屏幕

指定实体在不同屏幕尺寸下的可见性。UI 中提供了一些屏幕尺寸预设，但在 YAML 中您可以使用任何想要的 CSS 媒体查询。

```yaml
type: entity-filter
entities:
  - sensor.outside_temperature
  - sensor.living_room_temperature
  - sensor.bed_room_temperature
conditions:
  - condition: screen
    media_query: "(min-width: 1280px)"
```

{% configuration condition_screen %}
condition:
  required: true
  description: "`screen`"
  type: string
media_query:
  required: true
  description: 用于检查允许显示实体的屏幕尺寸的媒体查询。
  type: string
{% endconfiguration %}

### 用户

指定实体对不同用户的可见性。

```yaml
type: entity-filter
entities:
  - sensor.outside_temperature
  - sensor.living_room_temperature
  - sensor.bed_room_temperature
conditions:
  - condition: user
    users:
      - 581fca7fdc014b8b894519cc531f9a04
```

{% configuration condition_user %}
condition:
  required: true
  description: "`user`"
  type: string
users:
  required: true
  description: 可以看到该实体的用户 ID（在用户配置页面找到的唯一十六进制值）。
  type: list
{% endconfiguration %}

### And

指定必须同时满足两个条件。

```yaml
type: entity-filter
entities:
  - sensor.outside_temperature
  - sensor.living_room_temperature
  - sensor.bed_room_temperature
conditions:
  - condition: and
    conditions:
      - condition: numeric_state
        above: 0
      - condition: user
        users:
          - 581fca7fdc014b8b894519cc531f9a04
```

{% configuration condition_and %}
condition:
  required: true
  description: "`and`"
  type: string
conditions:
  required: false
  description: 要检查的条件列表。参见[可用条件](#conditions-options)。
  type: list
{% endconfiguration %}

### Or

指定至少满足其中一个条件。

```yaml
type: entity-filter
entities:
  - sensor.outside_temperature
  - sensor.living_room_temperature
  - sensor.bed_room_temperature
conditions:
  - condition: or
    conditions:
      - condition: numeric_state
        above: 0
      - condition: user
        users:
          - 581fca7fdc014b8b894519cc531f9a04
```

{% configuration condition_or %}
condition:
  required: true
  description: "`or`"
  type: string
conditions:
  required: false
  description: 要检查的条件列表。参见[可用条件](#conditions-options)。
  type: list
{% endconfiguration %}

## 旧版状态过滤器

### 字符串过滤器

仅显示家中处于活动状态的开关或灯。

```yaml
type: entity-filter
entities:
  - entity: light.bed_light
    name: Bed
  - light.kitchen_lights
  - light.ceiling_lights
state_filter:
  - "on"
```

使用 [glance](/home-assistant/dashboards/glance/) 仅显示在家的人员：

```yaml
type: entity-filter
entities:
  - device_tracker.demo_paulus
  - device_tracker.demo_anne_therese
  - device_tracker.demo_home_boy
state_filter:
  - home
card:
  type: glance
  title: People at home
```

<p class='img'>
  <img src='/home-assistant/images/dashboards/entity_filter_glance.png' alt='实体筛选与 glance 卡片结合使用'>
  实体筛选与 glance 卡片结合使用。
</p>

您还可以指定多个 `state_filter` 条件，在这种情况下，实体只要满足任一条件就会显示。

如果您将 `state_filter` 定义为对象而不是字符串，则可以为过滤器添加更多自定义，如下所述。

### 运算符过滤器

测试实体状态是否与所应用的 `operator` 相符。

{% configuration condition_operator %}
value:
  required: true
  description: 表示状态的字符串。
  type: string
operator:
  required: true
  description: 比较中使用的运算符。可以是 `==`、`<=`、`<`、`>=`、`>`、`!=`、`in`、`not in` 或 `regex`。
  type: string
attribute:
  required: false
  description: 要使用的实体属性，代替状态。
  type: string
{% endconfiguration %}

#### 示例

显示所有在家或在工作的人。

```yaml
type: entity-filter
entities:
  - device_tracker.demo_paulus
  - device_tracker.demo_anne_therese
  - device_tracker.demo_home_boy
state_filter:
  - operator: "=="
    value: home
  - operator: "=="
    value: work
card:
  type: glance
  title: Who's at work or home
```

为单个实体指定过滤器。

```yaml
type: entity-filter
state_filter:
  - "on"
  - operator: ">"
    value: 90
entities:
  - sensor.water_leak
  - sensor.outside_temp
  - entity: sensor.humidity_and_temp
    state_filter:
      - operator: ">"
        value: 50
        attribute: humidity
```

对实体属性使用正则表达式过滤器。下面的正则表达式过滤器查找长度为 1 位数字且数值在 0-7 之间的表达式（即显示今天或未来 7 天内的假期），并将这些假期作为实体显示在实体筛选卡片中。

```yaml
type: entity-filter
card:
  title: "Upcoming Holidays In Next 7 Days"
  show_header_toggle: false
state_filter:
  - operator: regex
    value: "^([0-7]{1})$"
    attribute: eta
entities:
  - entity: sensor.upcoming_ical_holidays_0
  - entity: sensor.upcoming_ical_holidays_1
  - entity: sensor.upcoming_ical_holidays_2
  - entity: sensor.upcoming_ical_holidays_3
  - entity: sensor.upcoming_ical_holidays_4
show_empty: false
```
