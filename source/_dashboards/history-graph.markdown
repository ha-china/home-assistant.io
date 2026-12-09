---
type: card
title: "历史图表卡片"
sidebar_label: 历史图表
description: "历史图表卡片允许您为列出的每个实体显示一个图表。"
related:
  - docs: /integrations/frontend/
    title: 主题
  - docs: /dashboards/cards/
    title: 仪表盘卡片
  - docs: /dashboards/naming/
    title: 实体和卡片命名
---

历史图表卡片允许您为最多八个实体中的每个实体显示一个图表。

<p class='img'>
<img src='/home-assistant/images/dashboards/history_graph.png' alt='Screenshot of the history graph card for entities without a unit_of_measurement'>
当传感器未定义 `unit_of_measurement` 时的历史图表卡片截图。
</p>

<p class='img'>
<img src='/home-assistant/images/dashboards/history_graph_lines.png' alt='Screenshot of the history graph card for entities with a unit_of_measurement'>
当传感器定义了 `unit_of_measurement` 时的历史图表卡片截图。
</p>

您可以在卡片编辑器中配置此卡片的所有选项。要选择实体名称的显示位置，请开启**显示实体名称**。然后，在**标签位置**下，选择**图表旁边**或**每个条形下方**。仅当至少有一个实体以条形图显示时，才会出现**标签位置**选项。

{% include dashboard/edit_dashboard.md %}

## YAML 配置

当您使用 YAML 模式或只是更喜欢在 UI 的代码编辑器中使用 YAML 时，可以使用以下 YAML 选项。

{% configuration %}
type:
  required: true
  description: history-graph
  type: string
entities:
  required: true
  description: "实体 ID 或 `entity` 对象的列表，见下文。"
  type: list
hours_to_show:
  required: false
  description: 图表中显示的小时数。最小值为 1 小时。较大的值可能导致渲染延迟，尤其是当所选实体有大量状态变化时。
  type: integer
  default: 24
title:
  required: false
  description: 卡片标题。
  type: string
show_names:
  required: false
  description: 如果为 false，卡片中不显示实体名称。
  type: boolean
  default: true
label_position:
  required: false
  description: "时间线图表中实体名称的位置。可以是 `side` 或 `below`。使用 `side` 时，名称显示在时间线旁边的一列中。使用 `below` 时，每个名称显示在其条形下方，类似于**历史**面板，并且每行占用更多空间。如果您[调整了卡片大小](/home-assistant/dashboards/cards/#resizing-a-card)，可能需要为其分配更多行。当 `show_names` 为 `false` 时无效。"
  type: string
  default: side
logarithmic_scale:
  required: false
  description: 如果为 true，Y 轴上的数值将以对数刻度显示。
  type: boolean
  default: false
min_y_axis:
  required: false
  description: Y 轴范围的下限。
  type: float
max_y_axis:
  required: false
  description: Y 轴范围的上限。
  type: float
fit_y_data:
  required: false
  description: 如果为 true，配置的 Y 轴边界将自动扩展（但不会缩小）以适应数据。
  type: boolean
  default: false
expand_legend:
  required: false
  description: 如果为 true，图例初始将显示所有项目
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
  description: 自定义颜色。可以定义为 `red`（命名颜色）、`'#ff0000'`（十六进制格式）、`rgb(255, 0, 0)`（RGB 格式）。
  type: string
{% endconfiguration %}

### 长期统计

如果实体具有 measurement、total 或 total_increasing 的 state_class，Home Assistant 会为传感器保存长期统计。对于长期统计，会从传感器历史中存储每小时聚合数据。长期统计永远不会被清除。

在历史图表卡片中，如果“显示小时数”变量设置为高于记录器（recorder）保留期的数值，长期统计将回填历史图表中较旧的部分，而记录器中较新的实际传感器值将以粗体显示。

### 示例

```yaml
type: history-graph
title: 'My Graph'
entities:
  - sensor.outside_temperature
  - entity: media_player.lounge_room
    name: Main player
```

或者在更长时间范围和多个实体（只要它们共享相同的 unit_of_measurement）的情况下，在同一个图表中显示：

```yaml
type: history-graph
title: "Temperatures in the last 48 hours"
hours_to_show: 48
entities:
  - sensor.outside_temperature
  - entity: sensor.lounge_temperature
    name: "Lounge"
  - entity: sensor.attic_temperature
    name: "Attic"
```

您无需为每个实体输入名称，可以使用[名称对象](/home-assistant/dashboards/naming/#name-object)从区域、设备或实体构建名称。此示例在图例中显示每个传感器的区域，而不是以设备名称开头的默认名称。如果您以后重命名区域，图例会自动更新。

```yaml
type: history-graph
title: "Humidity per room"
entities:
  - entity: sensor.living_room_sensor_humidity
    name:
      type: area
  - entity: sensor.bedroom_sensor_humidity
    name:
      type: area
```
