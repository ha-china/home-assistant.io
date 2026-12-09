---
type: card
title: "分布卡片"
sidebar_label: 分布
description: "分布卡片将多个实体的值显示为分段条。"
related:
  - docs: /integrations/frontend/
    title: 主题
  - docs: /dashboards/cards/
    title: 仪表盘卡片
  - docs: /dashboards/naming/
    title: 实体和卡片命名
---

分布卡片将多个实体（entity）的值显示为分段条。每个实体显示为一个彩色分段，并在条形图下方的图例中列出。

使用此卡片可以比较相关实体的当前值，例如来自不同电源或负载的功率传感器。

<p class='img'>
<img src='/home-assistant/images/blog/2026-02/distribution-card.png' alt='分布卡片的截图'>
分布卡片的截图。
</p>

在条形图中选择一个分段会打开该实体的{% term "more info dialog" %}。您也可以选择图例项来隐藏或显示各个分段。

{% include dashboard/edit_dashboard.md %}

## YAML 配置

当您使用 YAML 模式，或者只是更喜欢在 UI 的代码编辑器中使用 YAML 时，可以使用以下 YAML 选项。

{% configuration %}
type:
  required: true
  description: distribution
  type: string
entities:
  required: true
  description: "实体 ID 或 `entity` 对象的列表，见下文。"
  type: list
title:
  required: false
  description: 卡片标题。
  type: string
expand_legend:
  required: false
  description: 卡片加载时显示所有图例项。默认情况下，较长的图例会折叠，您可以选择**更多**来查看其余项目。
  type: boolean
  default: false
{% endconfiguration %}

### 实体的选项

如果您将实体定义为对象而不是字符串，则可以添加更多自定义和配置：

{% configuration %}
entity:
  required: true
  description: 实体 ID。
  type: string
name:
  required: false
  description: 覆盖实体的默认名称。可以是字符串，也可以是名称配置对象。参见[实体和卡片命名](/home-assistant/dashboards/naming/)。
  type: [string, map, list]
color:
  required: false
  description: 覆盖实体分段和图例标记的颜色。
  type: string
{% endconfiguration %}

### 示例

基本示例：

```yaml
type: distribution
entities:
  - sensor.grid_power
  - sensor.solar_power
  - sensor.home_battery_power
```

使用自定义名称和颜色：

```yaml
type: distribution
title: Power distribution
entities:
  - entity: sensor.grid_power
    name: Grid
    color: blue
  - entity: sensor.solar_power
    name: Solar
    color: "#ff9800"
  - entity: sensor.home_battery_power
    name: Battery
    color: "#4caf50"
```
