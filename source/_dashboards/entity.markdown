---
type: card
title: "实体卡片"
sidebar_label: 实体
description: "实体卡片让您快速概览实体的状态"
related:
  - docs: /integrations/frontend/
    title: 主题
  - docs: /dashboards/header-footer/
    title: 卡片页眉和页脚
  - docs: /dashboards/cards/
    title: 仪表盘卡片
  - docs: /dashboards/naming/
    title: 实体和卡片命名
---

实体卡片让您快速概览实体的状态。

<p class='img'>
  <img src='/home-assistant/images/dashboards/entity_card.png' alt='实体卡片截图'>
  实体卡片截图。
</p>

{% include dashboard/edit_dashboard.md %}

此卡片的所有选项都可以通过用户界面进行配置。

## YAML 配置

当您使用 YAML 模式，或者只是更喜欢在用户界面的代码编辑器中使用 YAML 时，可以使用以下 YAML 选项。

{% configuration %}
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
  description: 覆盖实体的默认名称。可以是字符串，也可以是名称配置对象。参见[实体和卡片命名](/home-assistant/dashboards/naming/)。
  type: [string, map, list]
  default: "[Default name of the entity](/home-assistant/dashboards/naming/#default-name)"
icon:
  required: false
  description: 覆盖图标。
  type: string
state_color:
  required: false
  description: 设置为 `true` 时，当实体处于活动状态时图标会着色。
  type: boolean
  default: false  
attribute:
  required: false
  description: 与 `entity` 关联的属性。
  type: string
unit:
  required: false
  description: 数据的计量单位。
  type: string
  default: 实体给定的计量单位。
theme:
  required: false
  description: 使用任何已加载的主题覆盖此卡片使用的主题。有关主题的更多信息，请参阅[前端文档](/home-assistant/integrations/frontend/)。
  type: string
tap_action:
  required: false
  description: 点击卡片时执行的动作。参见[动作文档](/home-assistant/dashboards/actions/#tap-action)。
  type: map
hold_action:
  required: false
  description: 长按卡片时执行的动作。参见[动作文档](/home-assistant/dashboards/actions/#hold-action)。
  type: map
double_tap_action:
  required: false
  description: 双击卡片时执行的动作。参见[动作文档](/home-assistant/dashboards/actions/#double-tap-action)。
  type: map
footer:
  required: false
  description: 要渲染的页脚小部件。参见[页脚文档](/home-assistant/dashboards/header-footer/)。
  type: map
{% endconfiguration %}

### 示例

```yaml
- type: entity
  entity: cover.kitchen_window
- type: entity
  entity: light.bedroom
  attribute: brightness
  unit: "%"
- type: entity
  entity: vacuum.downstairs
  name: Vacuum
  icon: "mdi:battery"
  attribute: battery_level
  unit: "%"
```
