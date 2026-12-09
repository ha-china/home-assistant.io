---
type: card
title: "传感器卡片"
sidebar_label: 传感器
description: "传感器卡片可让你快速概览传感器的状态，并可通过可选图表将以时间变化可视化。"
related:
  - docs: /integrations/frontend/
    title: 主题
  - docs: /dashboards/cards/
    title: 仪表盘卡片
  - docs: /dashboards/naming/
    title: 实体和卡片命名
---

传感器卡片可让你快速概览传感器的状态，并可通过可选图表将以时间变化可视化。

<p class='img'>
  <img src='/home-assistant/images/dashboards/sensor.png' alt='传感器卡片的屏幕截图'>
  传感器卡片的屏幕截图。
</p>

此卡片的所有选项均可通过用户界面进行配置。

{% include dashboard/edit_dashboard.md %}

## YAML 配置

当你使用 YAML 模式，或只是更倾向于在 UI 的代码编辑器中使用 YAML 时，可使用以下 YAML 选项。

{% configuration %}
type:
  required: true
  description: "`sensor`"
  type: string
entity:
  required: true
  description: "`sensor` 域的实体 ID。"
  type: string
icon:
  required: false
  description: 卡片图标。
  type: string
name:
  required: false
  description: 覆盖实体的默认名称。可以是字符串，也可以是名称配置对象。请参阅[实体和卡片命名](/home-assistant/dashboards/naming/)。
  type: [string, map, list]
color: 
  required: false 
  description: 实体处于活动状态时图标和图表颜色。可以是主题颜色名称（例如 `primary`、`red` 或 `teal`），也可以是任意 CSS 颜色代码。
  type: string 
  default: state
graph:
  required: false
  description: 图表类型（`none` 或 `line`）。
  type: string
unit:
  required: false
  description: 计量单位。
  type: string
detail:
  required: false
  description: 图表细节 `1` 或 `2`（`1` = 每小时一个点，`2` = 每小时六个点）。
  type: integer
  default: 1
hours_to_show:
  required: false
  description: 图表中显示的小时数。最小为 1 小时。数值较大会导致渲染延迟，尤其是所选实体的状态变化较多时。
  type: integer
  default: 24
limits:
  required: false
  description: 图表 Y 轴的限值。
  type: map
  keys:
    min:
      description: 图表 Y 轴的最小值。
      type: float
      required: false
      default: 所显示值中的最小样本。
    max:
      description: 图表 Y 轴的最大值。
      type: float
      required: false
      default: 所显示值中的最大样本。
theme:
  required: false
  description: 使用任意已加载的主题覆盖此卡片所用的主题。有关主题的详细信息，请参阅[前端文档](/home-assistant/integrations/frontend/)。
  type: string
{% endconfiguration %}

{% note %}
`hours_to_show` 选项控制图表中显示的历史数据的时间范围。可用历史数据的数量取决于 Recorder 的 `purge_keep_days` 设置。默认情况下，Recorder 会清除超过 10 天的数据。有关详细信息，请参阅 [Recorder 集成文档](/home-assistant/integrations/recorder/#purge_keep_days)。
{% endnote %}

### 示例

基本传感器卡片：

```yaml
type: sensor
entity: sensor.illumination
name: Illumination
```

带历史数据图表的传感器卡片：

```yaml
type: sensor
entity: sensor.my_temperature
graph: line
hours_to_show: 720 # shows 30 days of history only if history exists for this sensor
```
