---
type: card
title: "概览卡片"
sidebar_label: 概览
description: "概览卡片适用于以紧凑的概览形式对多个传感器进行分组显示。"
related:
  - docs: /dashboards/actions/
    title: 卡片操作
  - docs: /integrations/frontend/
    title: 主题
  - docs: /dashboards/cards/
    title: 仪表盘卡片
  - docs: /dashboards/naming/
    title: 实体和卡片命名
---

概览卡片适用于以紧凑的概览形式对多个传感器进行分组显示。请注意，它可以与 [entity-filter](/home-assistant/dashboards/entity-filter/) 卡片结合使用来创建动态卡片。

<p class='img'>
<img src='/home-assistant/images/dashboards/glance_card.png' alt='概览卡片截图'>
概览卡片截图。
</p>

此卡片的所有选项都可以通过用户界面进行配置。

{% include dashboard/edit_dashboard.md %}

## YAML 配置

当您使用 YAML 模式，或者只是更喜欢在用户界面的代码编辑器中使用 YAML 时，可以使用以下 YAML 选项。

{% configuration %}
type:
  required: true
  description: "`glance`"
  type: string
entities:
  required: true
  description: "实体 ID 或 `entity` 对象的列表，见下文。"
  type: list
title:
  required: false
  description: 卡片标题。
  type: string
show_name:
  required: false
  description: 显示实体名称。
  type: boolean
  default: "true"
show_icon:
  required: false
  description: 显示实体图标。
  type: boolean
  default: "true"
show_state:
  required: false
  description: 显示实体状态文本。
  type: boolean
  default: "true"
theme:
  required: false
  description: 使用任何已加载的主题覆盖此卡片所使用的主题。有关主题的更多信息，请参阅[前端文档](/home-assistant/integrations/frontend/)。
  type: string
columns:
  required: false
  description: 要显示的列数。如果未指定，将自动设置列数。
  type: integer
color:
  required: false
  description: 当卡片中的所有实体处于活动状态时，设置其图标的颜色。默认情况下，颜色基于实体的 `state`、`domain` 和 `device_class`。要禁用着色，请设置为 `none`。它接受 `state`、`none`、[颜色标记](/home-assistant/dashboards/tile/#available-colors)或十六进制颜色代码。
  type: string
  default: state
{% endconfiguration %}

### 实体的选项

如果您将实体定义为对象而不是字符串，则可以添加更多的自定义和配置：

{% configuration %}
entity:
  required: true
  description: 实体 ID。
  type: string
name:
  required: false
  description: 覆盖实体的默认名称。可以是字符串，也可以是名称配置对象。请参阅[实体和卡片命名](/home-assistant/dashboards/naming/)。
  type: [string, map, list]
icon:
  required: false
  description: 覆盖图标。
  type: string
image:
  required: false
  description: 覆盖实体图片。
  type: string
show_last_changed:
  required: false
  description: 用自上次更改以来的相对时间覆盖状态显示。
  type: boolean
  default: false
time_format:
  required: false
  description: >
    控制时间戳状态的格式化方式。有效值为 `relative`、`total`、`date`、`time` 和 `datetime`。也可以定义为一个包含 `type` 键和可选 `style` 键（`long` 或 `short`）的映射。
  type: [string, map]  
show_state:
  required: false
  description: 显示实体状态文本。
  type: boolean
  default: true
color:
  required: false
  description: 当实体处于活动状态时设置其图标颜色，覆盖此实体的卡片 `color` 选项。它接受 `state`、`none`、[颜色标记](/home-assistant/dashboards/tile/#available-colors)或十六进制颜色代码。
  type: string
tap_action:
  required: false
  description: 点击卡片时执行的操作。请参阅[操作文档](/home-assistant/dashboards/actions/#tap-action)。
  type: map
hold_action:
  required: false
  description: 点击并按住卡片时执行的操作。请参阅[操作文档](/home-assistant/dashboards/actions/)。
  type: map
double_tap_action:
  required: false
  description: 双击卡片时执行的操作。请参阅[操作文档](/home-assistant/dashboards/actions/#double-tap-action)。
  type: map
{% endconfiguration %}

### 示例

基本示例：

```yaml
type: glance
title: Glance card sample
entities:
  - binary_sensor.movement_backyard
  - light.bed_light
  - binary_sensor.basement_floor_wet
  - sensor.outside_temperature
  - light.ceiling_lights
  - switch.ac
  - lock.kitchen_door
```

<p class='img'>
<img src='/home-assistant/images/dashboards/glance_card.png' alt='带有自定义标题的概览卡片截图'>
带有自定义标题的概览卡片截图。
</p>

将实体定义为对象并应用自定义名称：

```yaml
type: glance
title: Better names
entities:
  - entity: binary_sensor.movement_backyard
    name: Movement?
  - light.bed_light
  - binary_sensor.basement_floor_wet
  - sensor.outside_temperature
  - light.ceiling_lights
  - switch.ac
  - lock.kitchen_door
  - entity: switch.wall_plug_switch
    tap_action:
      action: toggle
```
