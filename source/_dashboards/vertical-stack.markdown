---
type: card
title: "垂直堆叠卡片"
sidebar_label: 垂直堆叠
description: "垂直堆叠卡片允许您将多张卡片组合在一起，使它们始终位于同一列中。"
related:
  - docs: /dashboards/cards/
    title: 仪表盘卡片
---

垂直堆叠卡片允许您将多张卡片组合在一起，使它们始终位于同一列中。

<p class='img'>
<img src='/home-assistant/images/dashboards/edit-dashboard.webp' alt='Screencast showing how to edit a dashboard customize a vertical stack card'>
演示如何编辑仪表盘并自定义垂直堆叠卡片的屏幕录像。
</p>

{% include dashboard/edit_dashboard.md %}

## YAML 配置

当您使用 YAML 模式，或者只是更喜欢在用户界面的代码编辑器中使用 YAML 时，可以使用以下 YAML 选项。

{% configuration %}
type:
  required: true
  description: "`vertical-stack`"
  type: string
title:
  required: false
  description: 堆叠的标题。
  type: string
cards:
  required: true
  description: 卡片列表。
  type: list
{% endconfiguration %}

### 示例

基本示例：

```yaml
type: vertical-stack
title: Backyard
cards:
  - type: picture-entity
    entity: camera.demo_camera
    show_info: false
  - type: entities
    entities:
      - binary_sensor.movement_backyard
```

<p class="img">
  <img src="/home-assistant/images/dashboards/vertical-stack.png" alt="Picture- and entities-card in a stack">
  堆叠中的图片卡片和实体卡片。
</p>

垂直堆叠卡片与水平堆叠卡片的组合：

```yaml
type: vertical-stack
cards:
  - type: picture-entity
    entity: light.home_lights
    image:  /local/house.png
  - type: horizontal-stack
    cards:
      - type: picture-entity
        entity: light.ceiling_lights
        image: /local/bed_1.png
      - type: picture-entity
        entity: light.bed_light
        image: /local/bed_2.png
```

<p class="img">
  <img src="/home-assistant/images/dashboards/vertical-horizontal-stack.png" alt="Create a grid layout using vertical and horizontal stack">
  使用垂直堆叠和水平堆叠创建网格布局。
</p>
