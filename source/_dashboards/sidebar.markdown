---
type: view
title: 侧边栏视图
sidebar_label: Sidebar
description: "侧边栏视图有 2 列，一列较宽，右侧一列较窄。"
related:
  - docs: /dashboards/masonry/
    title: Masonry view
  - docs: /dashboards/panel/
    title: Panel view
  - docs: /dashboards/sections/
    title: Sections view (default)
  - docs: /dashboards/views/
    title: About views
---

侧边栏视图有 2 列，一列较宽，右侧一列较窄。

<p class='img'>
<img src='/home-assistant/images/dashboards/sidebar_view.png' alt='侧边栏视图的截图'>
用于能源仪表盘的侧边栏视图截图。
</p>

要将卡片从主列移到侧边栏（右侧）（反之亦然），请选择卡片上的箭头 {% icon "mdi:arrow-left-bold" %} {% icon "mdi:arrow-right-bold" %} 按钮。

<p class='img'>
<img src='/home-assistant/images/dashboards/sidebar_view_move_card.png' alt='显示如何移动卡片的截图'>
显示用于移动卡片的箭头按钮的截图。
</p>

在移动设备上，所有卡片都以 1 列渲染，并按照 YAML 配置中指示的顺序排列。

1. 要查看 YAML 配置，请在视图选项卡上选择 {% icon "mdi:pencil" %} 图标以打开编辑视图。
2. 在配置对话框中，选择三点 {% icon "mdi:dots-vertical" %} 菜单，然后选择 **Edit in YAML**。

<p class='img'>
<img src='/home-assistant/images/dashboards/view_edit_config.png' alt='显示在哪里编辑视图配置的截图'>
显示在哪里编辑视图配置的截图。
</p>

## 视图配置

{% configuration %}
type:
  required: true
  description: "`sidebar`"
  type: string
{% endconfiguration %}

## 卡片配置

{% configuration %}
view_layout.position:
  required: false
  description: "卡片的位置，`main` 或 `sidebar`"
  type: string
{% endconfiguration %}

### 示例

卡片的位置通过 `view_layout` 选项在 YAML 中配置：

```yaml
type: sidebar
cards:
  - type: entities
    entities: 
      - media_player.lounge_room
    view_layout:
      position: sidebar
```
