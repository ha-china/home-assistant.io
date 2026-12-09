---
type: card
title: "统计图表卡片"
sidebar_label: 统计图表
description: "统计图表卡片允许您为列出的每个实体显示一个包含统计数据图表。"
related:
  - docs: /integrations/frontend/
    title: 主题
  - docs: /dashboards/cards/
    title: 仪表盘卡片
  - docs: /dashboards/naming/
    title: 实体和卡片命名
---

统计图表卡片允许您为列出的每个实体显示一个统计数据图表。

<p class='img'>
<img src='/home-assistant/images/dashboards/statistics_graph_line.png' alt='Screenshot of the statistics graph card for power entities'>
无计量实体且 `chart_type` 为 `line` 时的统计图表卡片截图。
</p>

<p class='img'>
<img src='/home-assistant/images/dashboards/statistics_graph_bar.png' alt='Screenshot of the statistics graph card for energy entities'>
有一个计量实体且 `chart_type` 为 `bar` 时的统计图表卡片截图。
</p>

<p class='img'>
<img src='/home-assistant/images/dashboards/statistics_graph_bar_stack.png' alt='Screenshot of the statistics graph card as a bar chart with stacked values'>
使用 `chart_type` `bar-stack` 将数值堆叠显示的统计图表卡片截图。
</p>

对于 state_class 为 measurement、total 或 total_increasing 的传感器，统计数据每 5 分钟收集一次，同时也会每小时收集一次。5 分钟统计数据将按照[记录器配置](/home-assistant/integrations/recorder/#purge_keep_days)中设置的时长保留，而每小时统计数据将无限期保留。对于特定小时，它会保留传感器数值的 <abbr title="Minimum">`min`</abbr>（最小值）、<abbr title="Maximum">`max`</abbr>（最大值）和 <abbr title="Average">`mean`</abbr>（平均值），或者对于计量实体保留 <abbr title="Total">`sum`</abbr>（总和）。

如果您的传感器无法使用统计数据，请查看[此页面](/home-assistant/more-info/statistics/)。

此卡片的所有选项都可以通过用户界面进行配置。

{% include dashboard/edit_dashboard.md %}

## YAML 配置

当您使用 YAML 模式或只是更喜欢在 UI 的代码编辑器中使用 YAML 时，可以使用以下 YAML 选项。

{% configuration %}
type:
  required: true
  description: statistics-graph
  type: string
entities:
  required: true
  description: "实体 ID 或 `entity` 对象（见下文）的列表，或外部统计 ID"
  type: list
days_to_show:
  required: false
  description: 图表中显示的天数。最小为 1 天。
  type: integer
  default: 30
chart_type:
  required: false
  description: 图表应渲染为 `bar` 还是 `line` 图表。或者，使用 `bar-stack` 或 `line-stack` 选择堆叠版本的图表。
  type: string
stat_types:
  required: false
  description: 要渲染的统计类型。`min`、`max`、`mean`、`sum`、`state`、`change`。使用堆叠图表时，建议只选择一个选项。
  type: list
title:
  required: false
  description: 卡片标题。
  type: string
period:
  required: false
  description: 渲染图表的周期。`5minute`、`hour`、`day`、`week`、`month` 或 `year`。如果 `energy_date_selection` 为 true，且 `period` 未定义或设置为 `auto`，图表周期将根据所选日期范围在月/日/小时之间自动选择。
  type: string  
hide_legend:
  required: false
  description: 如果为 true，则隐藏图例。
  type: boolean  
  default: false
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
energy_date_selection:
  required: false
  description: 如果为 true，图表日期范围将跟随同一视图上 `energy-date-selection` 卡片所选的日期，类似于能量卡片。
  type: boolean  
  default: false
collection_key:
  required: false
  description: 如果使用 `energy_date_selection`，您可以设置一个自定义键来匹配 `energy-date-selection` 卡片的可选键。这通常不是必需的，但在同一视图上使用多个日期选择卡片时可能会很有用。  
  type: string
{% endconfiguration %}

### 实体选项

如果您将实体定义为对象而不是字符串，则可以添加更多自定义和配置：

{% configuration %}
entity:
  required: true
  description: 实体 ID。
  type: string
name:
  required: false
  description: 覆盖实体的默认名称。可以是字符串或名称配置对象。参见[实体和卡片命名](/home-assistant/dashboards/naming/)。
  type: [string, map, list]
color:
  required: false
  description: 自定义颜色。可以定义为 `red`（命名颜色）、`'#ff0000'`（十六进制格式）、`rgb(255, 0, 0)`（RGB 格式）。
  type: string
{% endconfiguration %}

### 示例

```yaml
type: statistics-graph
title: 'My Graph'
entities:
  - sensor.outside_temperature
  - entity: sensor.inside_temperature
    name: Inside
```
