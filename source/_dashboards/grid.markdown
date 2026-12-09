---
type: card
title: "网格卡片"
sidebar_label: Grid
description: "网格卡片允许你在网格中显示多个卡片。"
related:
  - docs: /integrations/frontend/
    title: 主题
  - docs: /dashboards/cards/
    title: 仪表盘卡片
---

网格卡片允许你在网格中显示多个卡片。它会先填满各列，并按需自动添加新行。

<p class='img'>
  <img src='/home-assistant/images/dashboards/grid.png' alt='Screenshot of the grid card'>
  网格卡片的屏幕截图。
</p>

此卡片的所有选项均可通过用户界面进行配置。

{% include dashboard/edit_dashboard.md %}

## YAML 配置

当你使用 YAML 模式，或只是更倾向于在 UI 的代码编辑器中使用 YAML 时，可以使用以下 YAML 选项。

{% configuration %}
type:
  required: true
  description: "`grid`"
  type: string
title:
  required: false
  description: 网格的标题。
  type: string
square:
  required: false
  description: 是否将卡片显示为正方形。
  type: boolean
  default: true
columns:
  required: false
  description: 网格中的列数。
  type: integer
  default: 3
cards:
  required: true
  description: 卡片列表。
  type: list
{% endconfiguration %}

## 示例

基本示例：

```yaml
type: grid
cards:
  - type: picture-entity
    entity: camera.demo_camera
    show_info: false
  - type: entities
    entities:
      - binary_sensor.movement_backyard
```

定义列数并禁用正方形选项：

```yaml
type: grid
title: Backyard
columns: 2
square: false
cards:
  - type: picture-entity
    entity: light.home_lights
    image: /local/house.png
  - type: horizontal-stack
    cards:
      - type: picture-entity
        entity: light.ceiling_lights
        image: /local/bed_1.png
      - type: picture-entity
        entity: light.bed_light
        image: /local/bed_2.png
```
