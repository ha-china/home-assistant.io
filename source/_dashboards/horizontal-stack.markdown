---
type: card
title: "水平堆叠卡片"
sidebar_label: 水平堆叠
description: "水平堆叠卡片允许您将多张卡片堆叠在一起，使它们始终在一列的空间中并排显示。"
related:
  - docs: /dashboards/cards/
    title: 仪表盘卡片
---

水平堆叠卡片允许您将多张卡片堆叠在一起，使它们始终在一列的空间中并排显示。

{% include dashboard/edit_dashboard.md %}

## YAML 配置

当您使用 YAML 模式，或者只是更喜欢在用户界面的代码编辑器中使用 YAML 时，可以使用以下 YAML 选项。

{% configuration %}
type:
  required: true
  description: "`horizontal-stack`"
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

```yaml
type: horizontal-stack
title: Lights
cards:
  - type: picture-entity
    image: /local/bed_1.png
    entity: light.ceiling_lights
  - type: picture-entity
    image: /local/bed_2.png
    entity: light.bed_light
```

<p class='img'>
  <img src='/home-assistant/images/dashboards/horizontal_stack.png' alt='水平堆叠卡片中的两张图片卡片'>
  水平堆叠卡片中的两张图片卡片。
</p>
