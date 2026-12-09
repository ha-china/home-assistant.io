---
type: card
title: "按钮卡片"
sidebar_label: 按钮
description: "按钮卡片允许您添加按钮来执行任务。"
related:
  - docs: /dashboards/actions/
    title: 卡片操作
  - docs: /docs/script/
    title: 脚本
  - docs: /integrations/frontend/
    title: 主题
  - docs: /dashboards/cards/
    title: 仪表盘卡片
  - docs: /dashboards/naming/
    title: 实体和卡片命名
---

按钮卡片允许您添加按钮来执行任务。

<p class='img'>
<img src='/home-assistant/images/dashboards/entity_button_card.png' alt='Screenshot of three button cards'>
三个按钮卡片的截图。
</p>

此卡片的所有选项都可以通过用户界面进行配置。

{% include dashboard/edit_dashboard.md %}

## 卡片设置

{% configuration_basic %}
实体:
  description: 卡片交互的实体 ID，例如 `light.living_room`。
名称:
  description: 显示在卡片上的按钮名称。如果此字段留空且卡片与实体交互，则按钮名称默认为实体名称。否则，不显示名称。
图标:
  description: 显示在卡片上的图标。如果此字段留空且卡片与实体交互，则图标默认为实体域（domain）图标。否则，不显示图标。
图标高度:
  description: 图标的高度，以像素为单位。
颜色:
  description: 实体处于活动状态时图标的颜色。当实体处于非活动状态时，图标改用非活动状态的颜色。
主题:
  description: 用于此卡片的任何已加载主题的名称。有关主题的更多信息，请参阅[前端文档](/home-assistant/integrations/frontend/)。
显示名称:
  description: 用于显示或隐藏按钮名称的开关。
显示状态:
  description: 用于显示或隐藏实体状态的开关。
显示图标:
  description: 用于显示或隐藏图标的开关。
点按操作:
  description: 点按卡片时执行的操作。更多信息请参阅[操作文档](/home-assistant/dashboards/actions/#tap-action)。
长按操作:
  description: 点按并长按卡片时执行的操作。更多信息请参阅[操作文档](/home-assistant/dashboards/actions/#hold-action)。
{% endconfiguration_basic %}

## YAML 配置

当您使用 YAML 模式，或者只是更喜欢在用户界面的代码编辑器中使用 YAML 时，可以使用以下 YAML 选项。

{% configuration %}
type:
  required: true
  description: "`button`"
  type: string
entity:
  required: false
  description: 卡片交互的实体 ID，例如 `light.living_room`。
  type: string
name:
  required: false
  description: 覆盖实体的默认名称。可以是字符串，也可以是名称配置对象。请参阅[实体和卡片命名](/home-assistant/dashboards/naming/)。如果未配置，则仅当卡片与实体交互时才显示实体的默认名称。否则，不显示名称。
  type: [string, map, list]
  default: "[Default name of the entity](/home-assistant/dashboards/naming/#default-name)"
icon:
  required: false
  description: 显示在卡片上的图标。仅当卡片与实体交互时，才默认为实体域图标。否则，如果未配置，则不显示图标。
  type: string
  default: Entity domain icon
show_name:
  required: false
  description: 如果为 false，则卡片上不显示按钮名称。
  type: boolean
  default: "true"
show_icon:
  required: false
  description: 如果为 false，则卡片上不显示图标。
  type: boolean
  default: "true"
show_state:
  required: false
  description: 显示状态。
  type: boolean
  default: "false"
icon_height:
  required: false
  description: 图标的高度。可以使用任何 CSS 值。
  type: string
  default: auto
color:
  required: false
  description: 设置实体处于活动状态时图标的颜色。当实体处于非活动状态时，图标改用其非活动状态的颜色。默认情况下，颜色基于实体的 `state`、`domain` 和 `device_class`。它接受[颜色令牌](/home-assistant/dashboards/button/#available-colors)或十六进制颜色代码。
  type: string
  default: state
tap_action:
  required: false
  description: 点按卡片时执行的操作。更多信息请参阅[操作文档](/home-assistant/dashboards/actions/#tap-action)。
  type: map
hold_action:
  required: false
  description: 点按并长按卡片时执行的操作。更多信息请参阅[操作文档](/home-assistant/dashboards/actions/#hold-action)。
  type: map
double_tap_action:
  required: false
  description: 双击卡片时执行的操作。更多信息请参阅[操作文档](/home-assistant/dashboards/actions/#double-tap-action)。
  type: map
theme:
  required: false
  description: 使用任何已加载的主题覆盖此卡片所使用的主题。有关主题的更多信息，请参阅[前端文档](/home-assistant/integrations/frontend/)。
  type: string
action_name:
  required: false
  description: 覆盖按钮行的默认操作名称。
  type: string
  default: Run
{% endconfiguration %}

### 示例

基本示例：

```yaml
type: button
entity: light.living_room
```

带有按钮名称以及点按卡片时运行的[脚本](/home-assistant/docs/script/)的按钮卡片：

<p class='img'>
<img src='/home-assistant/images/dashboards/entity_button_complex_card.png' alt='Screenshot of the Button card with script action'>
带有脚本操作的按钮卡片的截图。
</p>

```yaml
type: button
name: Turn Off Lights
show_state: false
tap_action:
  action: perform-action
  perform_action: script.turn_on
  data:
    entity_id: script.turn_off_lights
```

垂直堆叠卡片上 4 个按钮的示例：

<p class='img'>
<img src='/home-assistant/images/dashboards/buttons_on_vertical_stack_card.png' alt='Screenshot of a vertical stack card with 4 buttons and an entity selector'>
带有 4 个按钮和一个实体选择器的垂直堆叠卡片的截图。
</p>

图中显示了一个垂直堆叠卡片，其中包含排列在水平堆叠卡片中的 4 个按钮和一个实体选择器。这些按钮使用切换操作来运行脚本，例如 Netflix 脚本，该脚本会启动电视并打开 Netflix。要了解如何创建脚本，请参阅[脚本](/home-assistant/docs/script/)。

```yaml
type: vertical-stack
cards:
  - entities:
      - entity: input_select.living_room_scene
        name: Scene
    show_header_toggle: false
    type: entities
  - type: horizontal-stack
    cards:
      - name: Watch Netflix
        entity: script.netflix
        type: button
        tap_action:
          action: toggle
        hold_action:
          action: more-info
        show_name: true
        show_icon: true
      - name: Watch YouTube
        entity: script.youtube
        type: button
        tap_action:
          action: toggle
        hold_action:
          action: more-info
        show_name: true
        show_icon: true
      - name: Wake PC
        entity: script.wake_on_lan
        type: button
        tap_action:
          action: toggle
        icon: mdi:desktop-tower
        show_name: true
        show_icon: true
        show_state: false
      - name: Go to sleep
        entity: script.sleep
        type: button
        tap_action:
          action: toggle
        icon: mdi:sleep
        hold_action:
          action: more-info
        show_name: true
        show_icon: true
```

## 可用颜色

以下颜色可用于为按钮卡片着色：`primary`、`accent`、`disabled`、`red`、`pink`、`purple`、`deep-purple`、`indigo`、`blue`、`light-blue`、`cyan`、`teal`、`green`、`light-green`、`lime`、`yellow`、`amber`、`orange`、`deep-orange`、`brown`、`grey`、`blue-grey`、`black`、`white`，或任何十六进制颜色代码（例如 `#93c47d`）。
