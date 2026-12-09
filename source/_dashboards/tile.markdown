---
type: card
title: "磁贴卡片"
sidebar_label: 磁贴
description: "磁贴卡片可让你快速概览某个实体。该卡片允许你切换实体、显示更多信息对话框，或执行自定义操作。"
related:
  - docs: /dashboards/actions/
    title: 卡片操作
  - docs: /dashboards/naming/
    title: 实体与卡片命名
  - docs:  /dashboards/features/
    title: 卡片功能
  - docs: /dashboards/cards/
    title: 仪表盘卡片
---

磁贴卡片可让你快速概览某个{% term entity %}。该卡片允许你添加点按操作，以及用于控制该实体的功能。你还可以选择该{% term entity %}以打开{% term "more info dialog" %}。对于某些{% term entities %}（例如[气候](/home-assistant/integrations/climate)或[人员](/home-assistant/integrations/person){% term entities %}），会显示一个徽章。

<p class='img'>
  <img src='/home-assistant/images/dashboards/tile_card_tap_action.webp' alt='磁贴卡片截图'>
  图标后面的圆形背景表示存在点按操作。
  “Downstairs”和“Upstairs”气候实体带有一个徽章以及一个底部对齐的功能。
</p>

{% include dashboard/edit_dashboard.md %}

{% configuration %}
type:
  required: true
  description: "`tile`"
  type: string
entity:
  required: true
  description: 实体 ID。
  type: string
name:
  required: false
  description: 覆盖实体的默认名称。可以是字符串，也可以是名称配置对象。请参阅[实体与卡片命名](/home-assistant/dashboards/naming/)。
  type: [string, map, list]
icon:
  required: false
  description: 覆盖实体图标。
  type: string
color:
  required: false
  description: 设置实体处于活动状态时的颜色。默认情况下，颜色基于实体的`state`、`domain`和`device_class`。它接受[颜色令牌](/home-assistant/dashboards/tile/#available-colors)或十六进制颜色代码。
  type: string
  default: state
show_entity_picture:
  required: false
  description: 如果实体有图片，图片将替换图标。
  type: boolean
  default: false
vertical:
  required: false
  description: 将图标显示在名称和状态上方。
  type: boolean
  default: false
hide_state:
  required: false
  description: 隐藏实体状态。
  type: boolean
  default: false
state_content:
  required: false
  description: >
    用于显示状态的内容。可以是`state`、`last_changed`、`last_updated`，或实体的任意属性。可以是包含单个项的字符串，也可以是字符串项的列表。默认值取决于实体所属域。
  type: [string, list]
time_format:
  required: false
  description: >
    控制`state_content`中时间戳的格式。有效值为`relative`、`total`、`date`、`time`和`datetime`。也可以定义为包含`type`键以及可选`style`键（`long`或`short`）的映射。
  type: [string, map]
tap_action:
  required: false
  description: 点按卡片时执行的操作。请参阅[操作文档](/home-assistant/dashboards/actions/#tap-action)。默认情况下，会显示更多信息对话框。
  type: map
hold_action:
  required: false
  description: 点按并按住时执行的操作。请参阅[操作文档](/home-assistant/dashboards/actions/#hold-action)。
  type: map
double_tap_action:
  required: false
  description: 双击时执行的操作。请参阅[操作文档](/home-assistant/dashboards/actions/#double-tap-action)。
  type: map
icon_tap_action:
  required: false
  description: 点按图标时执行的操作。请参阅[操作文档](/home-assistant/dashboards/actions/#tap-action)。默认情况下，会切换（`toggle`）实体（如果可行），否则显示更多信息对话框。
  type: map
icon_hold_action:
  required: false
  description: 点按并按住图标时执行的操作。请参阅[操作文档](/home-assistant/dashboards/actions/#hold-action)。
  type: map
icon_double_tap_action:
  required: false
  description: 双击图标时执行的操作。请参阅[操作文档](/home-assistant/dashboards/actions/#double-tap-action)。
  type: map
features:
  required: false
  description: 用于控制实体的额外小部件。请参阅[可用功能](/home-assistant/dashboards/features)。
  type: list
features_position:
  required: false
  description: 功能在磁贴卡片上的位置。可以是`bottom`或`inline`。设置为`inline`时，第一个功能显示在名称旁边，其余功能显示在其下方，每行两个。若某一行只有一个功能，则该功能占满整行宽度。`inline`与`vertical`选项不兼容。
  type: string
  default: bottom

{% endconfiguration %}

## 示例

或者，也可以使用 YAML 配置该卡片：

```yaml
type: tile
entity: cover.kitchen_window
```

```yaml
type: tile
entity: light.bedroom
icon: mdi:lamp
color: yellow
```

```yaml
type: tile
entity: person.anne_therese
show_entity_picture: true
```

```yaml
type: tile
entity: person.anne_therese
vertical: true
hide_state: true
```

```yaml
type: tile
entity: light.living_room
state_content:
  - state
  - brightness
  - last-changed
```

```yaml
type: tile
entity: vacuum.ground_floor
features:
  - type: vacuum-commands
    commands:
      - start_pause
      - return_home
```

## 可用颜色

以下颜色可用于为磁贴卡片着色：`primary`、`accent`、`disabled`、`red`、`pink`、`purple`、`deep-purple`、`indigo`、`blue`、`light-blue`、`cyan`、`teal`、`green`、`light-green`、`lime`、`yellow`、`amber`、`orange`、`deep-orange`、`brown`、`grey`、`blue-grey`、`black`、`white`，或任意十六进制颜色代码（例如`#93c47d`）。
