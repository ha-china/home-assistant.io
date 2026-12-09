---
type: card
title: "能源卡片"
sidebar_label: 能源卡片
description: "可用能源卡片和徽章的概览。"
related:
  - docs: /integrations/frontend/
    title: 主题
  - docs: /dashboards/cards/
    title: 仪表盘卡片
  - docs: /dashboards/badges/
    title: 仪表盘徽章
---

这是能源仪表盘中使用的所有卡片和徽章的列表。你也可以将它们放置在仪表盘中的任意位置。

你可以使用可视化卡片编辑器或直接编辑 YAML 来添加这些卡片。在可视化编辑器中，它们位于卡片选择器对话框的**能源卡片**部分。

你可以在 {% my config_energy title="能源配置页面" %} 上配置它们。

要在内置的能源仪表盘上显示或隐藏卡片，请参阅[自定义能源仪表盘](/home-assistant/docs/energy/#customizing-the-energy-dashboard)。

## 能源日期选择器

<p class='img'>
  <img src='/home-assistant/images/dashboards/energy/date-selection.png' alt='能源日期选择卡片的截图'>
  能源日期选择卡片的截图。
</p>

此卡片允许你选择要显示的数据。在此卡片中更改设置将影响所有其他卡片中的数据。
可以通过打开日期范围选择器来选择特定日期和范围，并且在查看单日时，显示的日期包含星期几。可以使用菜单中的比较数据选项将当前周期与前一个周期进行比较。
使用 `show_combine_sources` 时，菜单中还会有一个**合并来源**选项，用于链接到此日期选择器的能源卡片。当能源仪表盘的**电力**、**燃气**和**水**标签页具有两个或更多相同类型的来源时，会为其开启该选项。更多信息请参阅[合并相同类型的来源](/home-assistant/docs/energy/#combining-sources-of-the-same-type)。

### YAML 配置

以下 YAML 选项可用：

{% configuration %}
type:
  required: true
  description: "`energy-date-selection`"
  type: string
collection_key:
  required: false
  description: "卡片使用的集合键。这会将卡片链接到特定的能源仪表盘集合。如果未提供，则默认为当前仪表盘页面的 URL。"
  type: string
vertical_opening_direction:
  required: false
  description: "`up`、`down` 或 `auto`。决定日期范围选择器打开的垂直方向。`auto` 会根据屏幕大小自动更改。"
  type: string
  default: auto
opening_direction:
  required: false
  description: "`left`、`right`、`center` 或 `auto`。决定日期范围选择器打开的水平方向。`auto` 会根据屏幕大小自动更改。"
  type: string
  default: auto
disable_compare:
  required: false
  description: 当为 true 时，将禁用比较数据周期的选项。
  type: boolean
  default: false
show_combine_sources:
  required: false
  description: "当为 true 时，菜单中会有一个针对已链接能源卡片的**合并来源**选项。当至少有一种来源类型具有两个或更多来源时，该选项会显示。"
  type: boolean
  default: false
{% endconfiguration %}

### 示例

```yaml
type: energy-date-selection
```

## 能源比较提醒

<p class='img'>
  <img src='/home-assistant/images/dashboards/energy/energy-compare.png' alt='能源比较提醒卡片的截图'>
  能源比较提醒卡片的截图。
</p>

此卡片显示正在比较哪些日期范围，并提供在不同比较模式之间切换的选项。

该卡片仅在进行数据周期比较时可见，否则将被隐藏。

### YAML 配置

以下 YAML 选项可用：

{% configuration %}
type:
  required: true
  description: "`energy-compare-card`"
  type: string
collection_key:
  required: false
  description: "卡片使用的集合键。这会将卡片链接到特定的能源仪表盘集合。如果未提供，则默认为当前仪表盘页面的 URL。"
  type: string
{% endconfiguration %}

### 示例

```yaml
type: energy-compare-card
```

## 能源使用图表

<p class='img'>
  <img src='/home-assistant/images/dashboards/energy/usage-graph.png' alt='能源使用图表卡片的截图'>
  能源使用图表卡片的截图。
</p>

能源使用图表卡片显示你的房屋消耗的能源量，以及这些能源来自哪些来源。
它还会显示你回馈到电网的能源量。
图例允许你在图表中显示或隐藏各个组件，例如太阳能和电池，以便专注于电网使用情况。
当卡片具有标题且你的电网来源包含成本或输出补偿数据时，卡片标题还会在所选周期的总能耗旁边显示净电网成本（电网购电成本减去输出补偿）。

### YAML 配置

以下 YAML 选项可用：

{% configuration %}
type:
  required: true
  description: "`energy-usage-graph`"
  type: string
collection_key:
  required: false
  description: "卡片使用的集合键。这会将卡片链接到特定的能源仪表盘集合。如果未提供，则默认为当前仪表盘页面的 URL。"
  type: string
title:
  required: false
  description: 定义后，显示一个带有标题字符串的卡片标题、一个总能耗标签，以及（在配置了电网成本数据时）一个净电网成本标签。
  type: string
show_legend:
  required: false
  description: 显示或隐藏图例。你可以在图例中选择项目以显示或隐藏图表中的组件，例如太阳能和电池，以便更清晰地专注于电网使用情况。
  type: boolean
  default: true
expand_legend:
  required: false
  description: 卡片加载时显示所有图例项。默认情况下，较长的图例会折叠，你需要选择**更多**才能查看其余项目。
  type: boolean
  default: false
combine_sources:
  required: false
  description: "当为 true 时，将所有电网来源和所有电池显示为每个方向一个条目，例如一个**电网消耗**系列，而不是每个电网费率一个系列。如果未设置，一旦链接的[能源日期选择器](#energy-date-picker)显示**合并来源**选项，卡片将遵循该选项。只有单一来源的来源类型不会更改。"
  type: boolean
  default: false
{% endconfiguration %}

### 示例

```yaml
type: energy-usage-graph
```

## 太阳能发电图表

<p class='img'>
  <img src='/home-assistant/images/dashboards/energy/solar-graph.png' alt='太阳能图表卡片的截图'>
  太阳能发电图表卡片的截图。
</p>

太阳能发电图表卡片显示你的太阳能电池板每个来源产生的能源量，以及在已设置且可用的情况下显示太阳能发电预测。

### YAML 配置

以下 YAML 选项可用：

{% configuration %}
type:
  required: true
  description: "`energy-solar-graph`"
  type: string
collection_key:
  required: false
  description: "卡片使用的集合键。这会将卡片链接到特定的能源仪表盘集合。如果未提供，则默认为当前仪表盘页面的 URL。"
  type: string
title:
  required: false
  description: 定义后，显示一个带有标题字符串和太阳能总发电量标签的卡片标题。
  type: string
combine_sources:
  required: false
  description: "当为 true 时，将所有太阳能电池板显示为一个发电系列和一条预测线。如果未设置，一旦链接的[能源日期选择器](#energy-date-picker)显示**合并来源**选项，卡片将遵循该选项。只有单一来源的来源类型不会更改。"
  type: boolean
  default: false
{% endconfiguration %}

### 示例

```yaml
type: energy-solar-graph
```

## 燃气消耗图表

<p class='img'>
  <img src='/home-assistant/images/dashboards/energy/gas-graph.png' alt='燃气消耗图表卡片的截图'>
  燃气消耗图表卡片的截图。
</p>

燃气消耗图表卡片显示每个来源消耗的燃气量。

### YAML 配置

以下 YAML 选项可用：

{% configuration %}
type:
  required: true
  description: "`energy-gas-graph`"
  type: string
collection_key:
  required: false
  description: "卡片使用的集合键。这会将卡片链接到特定的能源仪表盘集合。如果未提供，则默认为当前仪表盘页面的 URL。"
  type: string
title:
  required: false
  description: 定义后，显示一个带有标题字符串和燃气总消耗量标签的卡片标题。
  type: string
combine_sources:
  required: false
  description: "当为 true 时，将所有燃气来源显示为一个系列。如果未设置，一旦链接的[能源日期选择器](#energy-date-picker)显示**合并来源**选项，卡片将遵循该选项。只有单一来源的来源类型不会更改。"
  type: boolean
  default: false
{% endconfiguration %}

### 示例

```yaml
type: energy-gas-graph
```

## 燃气桑基图

<p class='img'>
  <img src='/home-assistant/images/dashboards/energy/gas-sankey.png' alt='燃气桑基图卡片的截图'>
  燃气桑基图卡片的截图。
</p>

燃气桑基图显示你家中燃气消耗的流动。它将燃气如何从来源流向各个用气设备进行可视化。如果已配置楼层和区域，设备将按楼层和区域分组。合并到**其他**节点中的设备不属于任何楼层或区域。

此卡片根据从能源日期选择器中选择的日期范围显示历史燃气数据。

### YAML 配置

以下 YAML 选项可用：

{% configuration %}
type:
  required: true
  description: "`gas-sankey`"
  type: string
collection_key:
  required: false
  description: "卡片使用的集合键。这会将卡片链接到特定的能源仪表盘集合。如果未提供，则默认为当前仪表盘页面的 URL。"
  type: string
title:
  required: false
  description: 卡片的标题。
  type: string
layout:
  required: false
  description: "`vertical`、`horizontal` 或 `auto`。决定卡片的方向（流动方向）。`auto` 会根据屏幕大小自动更改。"
  type: string
  default: auto
group_by_area:
  required: false
  description: 是否按区域对设备进行分组
  type: boolean
  default: true
group_by_floor:
  required: false
  description: 是否按楼层对设备进行分组
  type: boolean
  default: true
max_devices:
  required: false
  description: 在你的住宅下以及每个上游设备下显示的最大设备数量。超出限制的设备会从小到大依次合并到一个**其他**节点中，因此它们的总量仍然包含在内。在设备能源图表上，`max_devices` 则是隐藏多余的设备。该限制适用于每个上游设备，而不是每个楼层或区域。
  type: integer
  default: 20
show_values:
  required: false
  description: 是否在每个节点上显示数值。
  type: boolean
  default: false
{% endconfiguration %}

### 示例

```yaml
type: gas-sankey
```

以下示例将流动方向设置为从左到右：

```yaml
type: gas-sankey
layout: horizontal
```

## 燃气流量桑基图

<p class='img'>
  <img src='/home-assistant/images/dashboards/energy/gas-sankey.png' alt='燃气流量桑基图卡片的截图'>
  燃气流量桑基图卡片的截图。
</p>

燃气流量桑基图显示你家中燃气的实时流动。与基于所选日期范围显示历史燃气数据的燃气桑基卡片不同，此卡片显示当前流量值，且不受日期选择器选择的影响。

要使用此卡片，请在 {% my config_energy title="能源配置页面" %} 上为要显示的每个来源或单个设备配置燃气流量传感器。仅靠累计燃气消耗传感器无法为此卡片提供数据。

它将燃气从来源到各个用气设备的瞬时流量进行可视化。如果已配置楼层和区域，设备将按楼层和区域分组。合并到**其他**节点中的设备不属于任何楼层或区域。

### YAML 配置

以下 YAML 选项可用：

{% configuration %}
type:
  required: true
  description: "`gas-flow-sankey`"
  type: string
collection_key:
  required: false
  description: "卡片使用的集合键。这会将卡片链接到特定的能源仪表盘集合。如果未提供，则默认为当前仪表盘页面的 URL。"
  type: string
title:
  required: false
  description: 卡片的标题。
  type: string
layout:
  required: false
  description: "`vertical`、`horizontal` 或 `auto`。决定卡片的方向（流动方向）。`auto` 会根据屏幕大小自动更改。"
  type: string
  default: auto
group_by_area:
  required: false
  description: 是否按区域对设备进行分组
  type: boolean
  default: true
group_by_floor:
  required: false
  description: 是否按楼层对设备进行分组
  type: boolean
  default: true
max_devices:
  required: false
  description: 在你的住宅下以及每个上游设备下显示的最大设备数量。超出限制的设备会从小到大依次合并到一个**其他**节点中，因此它们的总量仍然包含在内。在设备能源图表上，`max_devices` 则是隐藏多余的设备。该限制适用于每个上游设备，而不是每个楼层或区域。
  type: integer
  default: 20
show_values:
  required: false
  description: 是否在每个节点上显示数值。
  type: boolean
  default: false
{% endconfiguration %}

### 示例

```yaml
type: gas-flow-sankey
```

以下示例将流动方向设置为从左到右：

```yaml
type: gas-flow-sankey
layout: horizontal
```

## 用水消耗图表

<p class='img'>
  <img src='/home-assistant/images/dashboards/energy/water-graph.png' alt='用水消耗图表卡片的截图'>
  用水消耗图表卡片的截图。
</p>

用水消耗图表卡片显示每个来源消耗的水量。

### YAML 配置

以下 YAML 选项可用：

{% configuration %}
type:
  required: true
  description: "`energy-water-graph`"
  type: string
collection_key:
  required: false
  description: "卡片使用的集合键。这会将卡片链接到特定的能源仪表盘集合。如果未提供，则默认为当前仪表盘页面的 URL。"
  type: string
title:
  required: false
  description: 定义后，显示一个带有标题字符串和用水总消耗量标签的卡片标题。
  type: string
combine_sources:
  required: false
  description: "当为 true 时，将所有水源显示为一个系列。如果未设置，一旦链接的[能源日期选择器](#energy-date-picker)显示**合并来源**选项，卡片将遵循该选项。只有单一来源的来源类型不会更改。"
  type: boolean
  default: false
{% endconfiguration %}

### 示例
```yaml
type: energy-water-graph
```

## 用水桑基图

<p class='img'>
  <img src='/home-assistant/images/dashboards/energy/water-sankey.png' alt='Screenshot of the water Sankey graph card'>
  用水桑基图卡片截图。
</p>

用水桑基图显示您家中的用水消耗流向。它将水从水源到各个用水设备的流动可视化。如果已配置楼层和区域，设备将按楼层和区域分组。合并到**其他**节点中的设备不属于任何楼层或区域。

此卡片根据能源日期选择器中选定的日期范围显示历史用水数据。

### YAML 配置

以下 YAML 选项可用：

{% configuration %}
type:
  required: true
  description: "`water-sankey`"
  type: string
collection_key:
  required: false
  description: "卡片使用的集合键。这会将卡片链接到特定的能源仪表盘集合。如果未提供，则默认为当前仪表盘页面的 URL。"
  type: string
title:
  required: false
  description: 卡片的标题。
  type: string
layout:
  required: false
  description: "`vertical`、`horizontal` 或 `auto`。决定卡片的方向（流向）。`auto` 会根据屏幕大小自动改变。"
  type: string
  default: auto
group_by_area:
  required: false
  description: 是否按区域对设备分组
  type: boolean
  default: true
group_by_floor:
  required: false
  description: 是否按楼层对设备分组
  type: boolean
  default: true
max_devices:
  required: false
  description: 在您的住宅下方以及每个上游设备下方显示的最大设备数量。超出限制的设备会按从小到大的顺序合并到一个**其他**节点中，因此它们的总量仍会被计入。在设备能源图表中，`max_devices` 则是隐藏多余的设备。该限制按每个上游设备计算，而不是按楼层或区域计算。
  type: integer
  default: 20
show_values:
  required: false
  description: 是否在每个节点上显示数值。
  type: boolean
  default: false
combine_sources:
  required: false
  description: "为 true 时，将所有水源显示为一个**水**节点。如果未设置，一旦关联的[能源日期选择器](#energy-date-picker)显示**合并来源**选项，卡片将遵循该选项。只有一个来源的来源类型不会改变。"
  type: boolean
  default: false
{% endconfiguration %}

### 示例

```yaml
type: water-sankey
```

以下示例将流向设置为从左到右：

```yaml
type: water-sankey
layout: horizontal
```

## 水流桑基图

<p class='img'>
  <img src='/home-assistant/images/dashboards/energy/water-sankey.png' alt='Screenshot of the water flow Sankey graph card'>
  水流桑基图卡片截图。
</p>

水流桑基图显示您家中水的实时流量。与基于所选日期范围显示历史用水数据的用水桑基卡片不同，此卡片显示当前流量值，且不受日期选择器选择的影响。

它将水从水源到各个用水设备的瞬时流量可视化。如果已配置楼层和区域，设备将按楼层和区域分组。合并到**其他**节点中的设备不属于任何楼层或区域。

### YAML 配置

以下 YAML 选项可用：

{% configuration %}
type:
  required: true
  description: "`water-flow-sankey`"
  type: string
collection_key:
  required: false
  description: "卡片使用的集合键。这会将卡片链接到特定的能源仪表盘集合。如果未提供，则默认为当前仪表盘页面的 URL。"
  type: string
title:
  required: false
  description: 卡片的标题。
  type: string
layout:
  required: false
  description: "`vertical`、`horizontal` 或 `auto`。决定卡片的方向（流向）。`auto` 会根据屏幕大小自动改变。"
  type: string
  default: auto
group_by_area:
  required: false
  description: 是否按区域对设备分组
  type: boolean
  default: true
group_by_floor:
  required: false
  description: 是否按楼层对设备分组
  type: boolean
  default: true
max_devices:
  required: false
  description: 在您的住宅下方以及每个上游设备下方显示的最大设备数量。超出限制的设备会按从小到大的顺序合并到一个**其他**节点中，因此它们的总量仍会被计入。在设备能源图表中，`max_devices` 则是隐藏多余的设备。该限制按每个上游设备计算，而不是按楼层或区域计算。
  type: integer
  default: 20
show_values:
  required: false
  description: 是否在每个节点上显示数值。
  type: boolean
  default: false
combine_sources:
  required: false
  description: "为 true 时，将所有水源显示为一个**水**节点。如果未设置，一旦关联的[能源日期选择器](#energy-date-picker)显示**合并来源**选项，卡片将遵循该选项。只有一个来源的来源类型不会改变。"
  type: boolean
  default: false
{% endconfiguration %}

### 示例

```yaml
type: water-flow-sankey
```

以下示例将流向设置为从左到右：

```yaml
type: water-flow-sankey
layout: horizontal
```

## 能源分布

<p class='img'>
  <img src='/home-assistant/images/dashboards/energy/distribution.png' alt='Screenshot of the energy distribution card'>
  能源分布卡片截图。
</p>

能源分布卡片显示能源的流动情况：从电网到您的住宅、从太阳能电池板到您的住宅，以及/或回送到电网。

如果已设置，它还会告诉您从电网获取的能源中有多少 kWh 是在不使用化石燃料的情况下生产的。

如果您有家用电池，该卡片还会显示其能量的来源和去向。如果您的电池具有[每个方向的传感器](/home-assistant/docs/energy/battery/#sensors-for-each-direction)，则这些流动会被测量。否则，卡片会根据电池的总量进行估算。

该卡片不显示电池之间的流动。如果一个电池为另一个电池充电，卡片显示的内容取决于您的电池：

- 如果有每个方向的传感器，卡片会显示这些传感器测量的数据。例如，从第一个电池到您住宅的能量，以及从电网或太阳能进入第二个电池的能量。
- 如果只有总输入和总输出，充电和放电可能会相互抵消。此时卡片可能完全不会显示该传输。

### YAML 配置

以下 YAML 选项可用：

{% configuration %}
type:
  required: true
  description: "`energy-distribution`"
  type: string
collection_key:
  required: false
  description: "卡片使用的集合键。这会将卡片链接到特定的能源仪表盘集合。如果未提供，则默认为当前仪表盘页面的 URL。"
  type: string
title:
  required: false
  description: 卡片的标题。
  type: string
link_dashboard:
  required: false
  description: 是否包含指向能源仪表盘的链接。
  type: boolean
  default: false
{% endconfiguration %}

### 示例

```yaml
type: energy-distribution
link_dashboard: true
```

## 能源来源表格

<p class='img'>
  <img src='/home-assistant/images/dashboards/energy/sources-table.png' alt='Screenshot of the energy sources table card'>
  能源来源表格卡片截图。
</p>

能源来源表格卡片显示您所有的能源来源以及相应的能源量。
如果已设置，它还会显示每个来源的成本和补偿以及总计。
当关联的[能源日期选择器](#energy-date-picker)中启用了周期对比时，表格会保留其**来源**、**能源**和**成本**列，并在同一单元格中每个当前值的正下方显示上一周期的能源和成本。

### YAML 配置

以下 YAML 选项可用：

{% configuration %}
type:
  required: true
  description: "`energy-sources-table`"
  type: string
types:
  required: false
  description: "如果定义，表格仅显示列出的消耗类型。有效值为：`grid`、`solar`、`battery`、`gas` 和 `water`。"
  type: list
show_only_totals:
  required: false
  description: "以仅列出资源总量的汇总形式显示表格。"
  type: boolean
  default: false
combine_sources:
  required: false
  description: "为 true 时，每种类型和方向显示一行，而不是每个来源显示一行。如果未设置，一旦关联的[能源日期选择器](#energy-date-picker)显示**合并来源**选项，卡片将遵循该选项。只有一个来源的来源类型不会改变。"
  type: boolean
  default: false
{% endconfiguration %}

### 示例

```yaml
type: energy-sources-table
types:
  - gas
  - water
```

## 电网中和仪表

<p class='img'>
  <img src='/home-assistant/images/dashboards/energy/grid-neutrality-gauge.png' alt='Screenshot of the grid neutrality gauge card'>
  电网中和仪表卡片截图。
</p>

电网中和仪表卡片表示您的能源依赖程度。如果指针位于紫色区域，说明您回送到电网的能源多于从电网消耗的能源。如果指针位于蓝色区域，说明您从电网消耗的能源多于回送的能源。

### 示例

```yaml
type: energy-grid-neutrality-gauge
```

## 电网能源平衡

<p class='img'>
  <img src='/home-assistant/images/dashboards/energy/grid-balance.png' alt='Screenshot of the grid energy balance card'>
  电网能源平衡卡片截图。
</p>

电网能源平衡卡片以等式的形式显示您的净电网能源：输入能源减去输出能源。正值表示您从电网输入的能源多于输出的能源。负值表示您输出到电网的能源多于输入的能源。它包含一个可视化条形仪表，表示输入与输出能源之间的比例，条形从中心线向占主导的方向填充。

### 示例

```yaml
type: energy-grid-balance
```

## 太阳能消耗仪表

<p class='img'>
  <img src='/home-assistant/images/dashboards/energy/solar-consumed-gauge.png' alt='Screenshot of the solar consumed gauge card'>
  太阳能消耗仪表卡片截图。
</p>

太阳能消耗仪表表示您的住宅使用了多少太阳能，以及有多少未回送到电网。如果您经常回送大量太阳能，请尝试通过安装电池或购买电动汽车充电来节约这些能源。

### 示例

```yaml
type: energy-solar-consumed-gauge
```

## 碳消耗仪表

<p class='img'>
  <img src='/home-assistant/images/dashboards/energy/carbon-consumed-gauge.png' alt='Screenshot of the carbon consumed gauge card'>
  碳消耗仪表卡片截图。
</p>

碳消耗仪表卡片表示您的住宅消耗的能源中有多少是由太阳能、风能和核能等非化石燃料产生的。它包括您自己产生的太阳能。

### 示例

```yaml
type: energy-carbon-consumed-gauge
```

## 自给自足仪表

<p class='img'>
  <img src='/home-assistant/images/dashboards/energy/self-sufficiency-gauge.png' alt='Screenshot of the self-sufficiency gauge card'>
  自给自足仪表卡片截图。
</p>

自给自足仪表表示您住宅的自给自足程度。如果您依赖电网输入，该数值会降低。您可以通过增加更多太阳能容量或电池储能来提高该数值。

### 示例

```yaml
type: energy-self-sufficiency-gauge
```

## 设备能源图表

<p class='img'>
  <img src='/home-assistant/images/dashboards/energy/devices-graph.png' alt='Screenshot of the devices energy graph card'>
  设备能源图表卡片截图。
</p>

设备能源图表显示每个设备的能源使用情况。它按使用量排序。

### YAML 配置

以下 YAML 选项可用：

{% configuration %}
type:
  required: true
  description: "`energy-devices-graph`"
  type: string
title:
  required: false
  description: 卡片的标题。
  type: string
max_devices:
  required: false
  description: 默认情况下，此卡片将显示您的所有设备。可选地，可以通过添加 `max_devices` 选项并指定要显示的最大设备数量来限制设备数量。如果可用设备多于显示的设备，则显示能源使用量最高的设备。
  type: integer
hide_compound_stats:
  required: false
  description: 隐藏上游能源设备，例如断路器。这些是被设置为另一个设备的 `included_in_stat` 的设备。
  type: boolean
  default: false
expand_legend:
  required: false
  description: 卡片加载时显示所有图例项。这适用于饼图，长图例会被折叠，您需要选择**更多**才能查看其余项目。
  type: boolean
  default: false
{% endconfiguration %}

### 示例

```yaml
type: energy-devices-graph
```

以下示例将显示的设备数量限制为 5 个：

```yaml
type: energy-devices-graph
max_devices: 5
```

## 详细设备能源图表

<p class='img'>
  <img src='/home-assistant/images/dashboards/energy/devices-detail-graph.png' alt='Screenshot of the devices energy graph card'>
  详细设备能源图表卡片截图。
</p>

**详细设备能源图表**卡片与**设备能源图表**卡片类似，但在时间刻度上显示各个设备的使用情况。

### YAML 配置

以下 YAML 选项可用：

{% configuration %}
type:
  required: true
  description: "`energy-devices-detail-graph`"
  type: string
collection_key:
  required: false
  description: "卡片使用的集合键。这会将卡片链接到特定的能源仪表盘集合。如果未提供，则默认为当前仪表盘页面的 URL。"
  type: string
title:
  required: false
  description: 卡片的标题。
  type: string
max_devices:
  required: false
  description: 默认情况下，此卡片将显示您的所有设备。可选地，可以通过添加 `max_devices` 选项并指定要显示的最大设备数量来限制设备数量。如果可用设备多于显示的设备，则显示能源使用量最高的设备。
  type: integer
expand_legend:
  required: false
  description: 卡片加载时显示所有图例项。默认情况下，长图例会被折叠，您需要选择**更多**才能查看其余项目，这可能会隐藏诸如未追踪消耗之类的条目。
  type: boolean
  default: false
{% endconfiguration %}

### 示例
```yaml
type: energy-devices-detail-graph
```

以下示例将显示的设备数量限制为 5 个：

```yaml
type: energy-devices-detail-graph
max_devices: 5
```

## 桑基能量图

<p class='img'>
  <img src='/home-assistant/images/dashboards/energy/sankey.png' alt='桑基能量图卡片截图'>
  桑基能量图卡片的截图。
</p>

桑基能量图显示您家中的能量流动。它从各个能源开始，流向各个用能设备。如果已配置楼层和区域，设备将按楼层和区域分组。合并到**其他**节点中的设备不属于任何楼层或区域。

如果您的电池具有[每个方向的传感器](/home-assistant/docs/energy/battery/#sensors-for-each-direction)，则会测量流入和流出电池的能量。否则，卡片会根据电池的总量估算这些流动。

图中没有从一个电池到另一个电池的流动。如果一个电池为另一个电池充电，图表显示的内容取决于您的电池：

- 如果有每个方向的传感器，图表会显示这些传感器测量的内容。例如，从第一个电池到您家的能量，以及从电网或太阳能进入第二个电池的能量。
- 如果只有总输入和总输出，充电和放电可能会相互抵消。此时图表可能完全不会显示该传输。

### YAML 配置

以下 YAML 选项可用：

{% configuration %}
type:
  required: true
  description: "`energy-sankey`"
  type: string
title:
  required: false
  description: 卡片的标题。
  type: string
layout:
  required: false
  description: "`vertical`、`horizontal` 或 `auto`。决定卡片的方向（流动方向）。`auto` 会根据屏幕大小自动更改。"
  type: string
  default: auto
group_by_area:
  required: false
  description: 是否按区域对设备进行分组
  type: boolean
  default: true
group_by_floor:
  required: false
  description: 是否按楼层对设备进行分组
  type: boolean
  default: true
max_devices:
  required: false
  description: 在您的家庭以及每个上游设备下显示的最大设备数量。超出限制的设备会合并到一个**其他**节点中，从最小的开始，因此它们的总量仍然会被计入。在设备能量图中，`max_devices` 则会隐藏多余的设备。该限制适用于每个上游设备，而不是每个楼层或区域。
  type: integer
  default: 20
show_values:
  required: false
  description: 是否在每个节点上显示数值。
  type: boolean
  default: false
combine_sources:
  required: false
  description: "为 true 时，每种能源类型显示一个节点，例如为所有太阳能电池板显示一个**太阳能**节点。为 false 时，每种能源都有自己的节点。如果未设置，一旦链接的[能量日期选择器](#energy-date-picker)显示**合并能源**选项，卡片将遵循该选项。只有一种能源的能源类型不会更改。"
  type: boolean
  default: true
{% endconfiguration %}

### 示例

```yaml
type: energy-sankey
```

以下示例将流动方向设置为从上到下：

```yaml
type: energy-sankey
layout: vertical
```

## 功率桑基图

<p class='img'>
  <img src='/home-assistant/images/dashboards/energy/sankey.png' alt='功率桑基图卡片截图'>
  功率桑基图卡片的截图。
</p>

功率桑基图显示您家中实时的功率流动。与基于所选日期范围显示历史能量数据的能量桑基卡片不同，此卡片显示当前的功率值，且不受日期选择器选择的影响。

它将瞬时功率流动可视化，从能源（如电网、太阳能电池板和电池）流向您家中的用能设备。如果已配置楼层和区域，设备将按楼层和区域分组。合并到**其他**节点中的设备不属于任何楼层或区域。

对于具有[每个方向的传感器](/home-assistant/docs/energy/battery/#sensors-for-each-direction)的电池，卡片会显示电池的[功率传感器](/home-assistant/docs/energy/battery/#power-sensors-for-each-direction)测量的功率。没有功率传感器的方向计为 0 W。对于只有总输入和总输出的电池，卡片会根据电池的净功率估算这些流动。

图中没有从一个电池到另一个电池的流动。如果一个电池为另一个电池充电，图表显示的内容取决于您的电池：

- 如果每个方向都有功率传感器，图表会显示这些传感器测量的内容。例如，从第一个电池到您家的功率，以及从电网或太阳能进入第二个电池的功率。
- 如果只有总输入和总输出，充电和放电功率会相互抵消。此时图表可能完全不会显示该传输。

### YAML 配置

以下 YAML 选项可用：

{% configuration %}
type:
  required: true
  description: "`power-sankey`"
  type: string
collection_key:
  required: false
  description: "卡片使用的集合键。这会将卡片链接到特定的能量仪表盘集合。如果未提供，默认为当前仪表盘页面的 URL。"
  type: string
title:
  required: false
  description: 卡片的标题。
  type: string
layout:
  required: false
  description: "`vertical`、`horizontal` 或 `auto`。决定卡片的方向（流动方向）。`auto` 会根据屏幕大小自动更改。"
  type: string
  default: auto
group_by_area:
  required: false
  description: 是否按区域对设备进行分组
  type: boolean
  default: true
group_by_floor:
  required: false
  description: 是否按楼层对设备进行分组
  type: boolean
  default: true
max_devices:
  required: false
  description: 在您的家庭以及每个上游设备下显示的最大设备数量。超出限制的设备会合并到一个**其他**节点中，从最小的开始，因此它们的总量仍然会被计入。在设备能量图中，`max_devices` 则会隐藏多余的设备。该限制适用于每个上游设备，而不是每个楼层或区域。
  type: integer
  default: 20
show_values:
  required: false
  description: 是否在每个节点上显示数值。
  type: boolean
  default: false
combine_sources:
  required: false
  description: "为 true 时，每种能源类型显示一个节点，例如为所有太阳能电池板显示一个**太阳能**节点。为 false 时，每种能源都有自己的节点。如果未设置，一旦链接的[能量日期选择器](#energy-date-picker)显示**合并能源**选项，卡片将遵循该选项。只有一种能源的能源类型不会更改。"
  type: boolean
  default: true
{% endconfiguration %}

### 示例

```yaml
type: power-sankey
```

以下示例将流动方向设置为从左到右：

```yaml
type: power-sankey
layout: horizontal
```

<span id="power-sources-graph"></span>

## 功率概况图

<p class='img'>
  <img src='/home-assistant/images/dashboards/energy/power-sources.png' alt='功率概况图卡片截图'>
  功率概况图卡片的截图。
</p>

功率概况图显示历史功率数据。

### YAML 配置

以下 YAML 选项可用：

{% configuration %}
type:
  required: true
  description: "`power-sources-graph`"
  type: string
collection_key:
  required: false
  description: "卡片使用的集合键。这会将卡片链接到特定的能量仪表盘集合。如果未提供，默认为当前仪表盘页面的 URL。"
  type: string
title:
  required: false
  description: 卡片的标题。
  type: string
show_legend:
  required: false
  description: 显示或隐藏图例
  type: boolean
  default: true
expand_legend:
  required: false
  description: 卡片加载时显示所有图例项。默认情况下，较长的图例会折叠，您可以选择**更多**来查看其余项目。
  type: boolean
  default: false
combine_sources:
  required: false
  description: "为 true 时，每种能源类型显示一个区域，例如为所有太阳能电池板显示一个**太阳能**区域。为 false 时，每种能源都有自己的区域。如果未设置，一旦链接的[能量日期选择器](#energy-date-picker)显示**合并能源**选项，卡片将遵循该选项。只有一种能源的能源类型不会更改。"
  type: boolean
  default: true
{% endconfiguration %}

### 示例

```yaml
type: power-sources-graph
```

## 功率消耗徽章

<p class='img'>
  <img src='/home-assistant/images/dashboards/energy/power-total-badge.png' alt='功率消耗徽章截图'>
  功率消耗徽章的截图。
</p>

功率消耗徽章显示您家中当前的总功率消耗。它通过合并电网输入、太阳能和电池能源来计算总功率。

### YAML 配置

{% configuration %}
type:
  required: true
  description: "`power-total`"
  type: string
collection_key:
  required: false
  description: "徽章使用的集合键。这会将徽章链接到特定的能量仪表盘集合。默认为 `energy_dashboard`。"
  type: string
  default: energy_dashboard
{% endconfiguration %}

### 示例

```yaml
type: power-total
```

## 燃气流速徽章

<p class='img'>
  <img src='/home-assistant/images/dashboards/energy/gas-total-badge.png' alt='燃气流速徽章截图'>
  燃气流速徽章的截图。
</p>

燃气流速徽章显示所有已配置燃气来源的当前总燃气流速。

### YAML 配置

{% configuration %}
type:
  required: true
  description: "`gas-total`"
  type: string
collection_key:
  required: false
  description: "徽章使用的集合键。这会将徽章链接到特定的能量仪表盘集合。默认为 `energy_dashboard`。"
  type: string
  default: energy_dashboard
{% endconfiguration %}

### 示例

```yaml
type: gas-total
```

## 水流流速徽章

<p class='img'>
  <img src='/home-assistant/images/dashboards/energy/water-total-badge.png' alt='水流流速徽章截图'>
  水流流速徽章的截图。
</p>

水流流速徽章显示所有已配置水源的当前总水流流速。

### YAML 配置

{% configuration %}
type:
  required: true
  description: "`water-total`"
  type: string
collection_key:
  required: false
  description: "徽章使用的集合键。这会将徽章链接到特定的能量仪表盘集合。默认为 `energy_dashboard`。"
  type: string
  default: energy_dashboard
{% endconfiguration %}

### 示例

```yaml
type: water-total
```

## 使用多个集合

默认情况下，当前仪表盘上的所有能量卡片都相互关联。此仪表盘上的任何 `energy-date-selection` 卡片控制显示的数据。如果没有此类卡片，则使用默认日期（今天）。当您添加多个日期选择卡片时，它们始终显示相同的日期。其他仪表盘上的 `energy-date-selection` 卡片不会影响当前仪表盘上的能量卡片。

要在同一仪表盘上显示不同的日期，请使用 `collection_key` 选项将卡片链接到不同的集合。
所有能量卡片都支持 `collection_key`。
每个键以 `energy_` 开头，后跟您选择的任意文本，例如 `energy_2`。

- 在可视化编辑器中，**能量卡片集合键**字段已显示 `energy_`，因此只需输入其后的部分，例如 `2`。
- 在 YAML 中，输入完整的键，例如 `energy_2`。不以 `energy_` 开头的键会导致错误。

### 示例

包含多个集合的示例视图：

```yaml
type: masonry
path: example
cards:
  - type: energy-date-selection
  - type: energy-date-selection
    collection_key: energy_2

  # This card is linked to the first (default) date selection
  - type: energy-usage-graph

  # This card is linked to the second date selection
  - type: energy-usage-graph
    collection_key: energy_2
```
