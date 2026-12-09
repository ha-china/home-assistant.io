---
type: card
title: "标题卡片"
sidebar_label: 标题
description: "标题卡片通过提供标题、图标、导航和徽章来组织您的仪表盘。"
related:
  - docs: /dashboards/actions/
    title: 卡片操作
  - docs: /dashboards/cards/
    title: 仪表盘卡片
---

标题卡片通过提供标题、图标和导航来组织您的仪表盘。此卡片支持[操作](/home-assistant/dashboards/actions/)。

<p class='img'>
  <img src='/home-assistant/images/dashboards/heading_card.png' alt='标题卡片截图'>
  带有实体徽章和按钮徽章的标题卡片截图。
</p>

```yaml
type: heading
heading: Kitchen
icon: mdi:fridge
badges:
  - type: entity
    entity: sensor.kitchen_temperature
  - type: entity
    entity: sensor.kitchen_humidity
```

{% configuration entity %}
type:
  required: true
  description: "`heading`"
  type: string
heading:
  required: false
  description: 标题文本
  type: string
heading_style:
  required: false
  description: 标题的样式。可以是 `title` 或 `subtitle`。
  type: string
  default: title
icon:
  required: false
  description: 显示在标题文本之前的图标。
  type: string
tap_action:
  required: false
  description: 点击卡片时执行的动作。参见[操作文档](/home-assistant/dashboards/actions/#tap-action)。默认情况下不执行任何操作。如果配置了动作，标题文本旁边会出现一个箭头图标。
  type: map
badges:
  required: false
  description: 用于显示实体信息的附加小徽章。参见[标题徽章](/home-assistant/dashboards/heading/#heading-badges)。
  type: list
{% endconfiguration %}

## 标题徽章

除了标题文本之外，每个标题卡片还可以显示小徽章。它们比常规[徽章](/home-assistant/dashboards/badges/)更小，并且没有背景。标题徽章可以以紧凑、极简的风格显示传感器信息或操作按钮。标题徽章也支持[操作](/home-assistant/dashboards/actions/)。

标题卡片可以使用以下徽章类型：

### 实体徽章

实体徽章允许您在标题卡片中显示实体的状态。

```yaml
type: entity
entity: light.living_room
```

{% configuration entity %}
type:
  required: true
  description: "`entity`"
  type: string
entity:
  required: true
  description: 实体 ID。
  type: string
name:
  required: false
  description: 覆盖实体名称。仅当 `state_content` 包含 `name` 标记时才会显示该名称。
  type: string
icon:
  required: false
  description: 覆盖实体图标。
  type: string
color:
  required: false
  description: 设置实体处于活动状态时的颜色。默认情况下不着色。可以将其设置为 `state` 特殊标记，以根据实体的 `state`、`domain` 和 `device_class` 动态地为图标着色。它也接受[颜色标记](/home-assistant/dashboards/tile/#available-colors)或十六进制颜色代码。
  type: string
  default: none
show_icon:
  required: false
  description: 显示图标
  type: boolean
  default: "true"
show_state:
  required: false
  description: 显示状态。
  type: boolean
  default: "false"
state_content:
  required: false
  description: >
    状态显示的内容。可以是 `state`、`name`、`last_changed`、`last_updated` 或实体的任意属性。可以是包含单个条目的字符串，也可以是字符串列表。默认值取决于实体的域（domain）。
  type: [string, list]
tap_action:
  required: false
  description: 点击卡片时执行的动作。参见[操作文档](/home-assistant/dashboards/actions/#tap-action)。默认情况下不执行任何操作。
  type: map
hold_action:
  required: false
  description: 长按卡片时执行的动作。参见[操作文档](/home-assistant/dashboards/actions/#hold-action)。默认情况下不执行任何操作。
  type: map
double_tap_action:
  required: false
  description: 双击卡片时执行的动作。参见[操作文档](/home-assistant/dashboards/actions/#double-tap-action)。默认情况下不执行任何操作。
  type: map
{% endconfiguration %}

### 按钮徽章

按钮徽章允许您显示一个带有图标和/或文本的可自定义按钮。这对于快速操作非常有用，例如关闭灯光、触发自动化或打开仪表盘。

```yaml
type: button
icon: mdi:lightbulb-off
text: Turn off lights
color: yellow
```

您也可以创建仅图标或仅文本的按钮：

```yaml
badges:
  - type: button
    icon: mdi:play
    color: green
  - type: button
    text: Run automation
    color: blue
```

{% configuration entity %}
type:
  required: true
  description: "`button`"
  type: string
icon:
  required: false
  description: 要显示的图标。
  type: string
text:
  required: false
  description: 要显示在按钮上的文本标签。
  type: string
color:
  required: false
  description: 徽章的颜色。它接受[颜色标记](/home-assistant/dashboards/tile/#available-colors)或十六进制颜色代码。
  type: string
tap_action:
  required: false
  description: 点击卡片时执行的动作。参见[操作文档](/home-assistant/dashboards/actions/#tap-action)。默认情况下不执行任何操作。
  type: map
hold_action:
  required: false
  description: 长按卡片时执行的动作。参见[操作文档](/home-assistant/dashboards/actions/#hold-action)。默认情况下不执行任何操作。
  type: map
double_tap_action:
  required: false
  description: 双击卡片时执行的动作。参见[操作文档](/home-assistant/dashboards/actions/#double-tap-action)。默认情况下不执行任何操作。
  type: map
{% endconfiguration %}
