---
type: card
title: "仪表盘卡片（Gauge card）"
sidebar_label: 仪表盘
description: "仪表盘卡片（gauge card）是一种基础卡片，可用于直观地查看传感器数据。"
related:
  - docs: /integrations/frontend/
    title: 主题
  - docs: /dashboards/cards/
    title: 仪表盘卡片
  - docs: /dashboards/naming/
    title: 实体和卡片命名
---

仪表盘卡片是一种基础卡片，可用于直观地查看传感器数据。

<p class='img'>
<img src='/home-assistant/images/dashboards/gauge_card.gif' alt='仪表盘卡片截图'>
仪表盘卡片截图。
</p>

<p class='img'>
<img src='/home-assistant/images/dashboards/gauge_needle_card.png' alt='指针模式下的仪表盘卡片截图'>
指针模式下的仪表盘卡片截图。
</p>

此卡片的所有选项都可以通过用户界面进行配置。

{% include dashboard/edit_dashboard.md %}

## 仪表盘的颜色

在卡片编辑器中，使用 **颜色模式** 选择仪表盘的着色方式：

- **单一颜色**：仪表盘始终使用相同的颜色。选择一种颜色，或保留默认的 **信息颜色**。
- **严重程度**：仪表盘根据数值显示为绿色、黄色或红色。输入每种颜色开始时的数值。
- **分段**：定义您自己的范围。对于每个分段，输入其起始数值 **从**，选择一种 **颜色**，并可选择输入一个 **标签**。

如果开启了 **显示为指针式仪表盘**，严重程度颜色或分段将显示为沿仪表盘的彩色条带，指针指向该数值。否则，整个仪表盘将采用该数值所在范围的颜色。

诸如 `red`、`green` 或 `amber` 之类的颜色名称是主题颜色，会跟随您的主题。若要使用精确的颜色，请输入十六进制颜色代码，例如 `#FF0000`。

## YAML 配置

当您使用 YAML 模式，或者只是更喜欢在 UI 的代码编辑器中使用 YAML 时，可以使用以下 YAML 选项。

{% configuration %}
type:
  required: true
  description: "`gauge`"
  type: string
entity:
  required: true
  description: 要显示的实体 ID。
  type: string
attribute:
  required: false
  description: 要显示的所选实体的属性
  type: string
name:
  required: false
  description: 覆盖实体的默认名称。可以是字符串，也可以是名称配置对象。参见 [实体和卡片命名](/home-assistant/dashboards/naming/)。
  type: [string, map, list]
  default: "[Default name of the entity](/home-assistant/dashboards/naming/#default-name)"
unit:
  required: false
  description: 数据的计量单位。
  type: string
  default: 实体给定的计量单位
theme:
  required: false
  description: 使用任何已加载的主题覆盖此卡片使用的主题。有关主题的更多信息，请参阅 [前端文档](/home-assistant/integrations/frontend/)。
  type: string
min:
  required: false
  description: 图表的最小值。
  type: integer
  default: 0
max:
  required: false
  description: 图表的最大值。
  type: integer
  default: 100
needle:
  required: false
  description: 将仪表盘显示为指针式仪表盘。严重程度颜色和分段将显示为沿仪表盘的彩色条带。
  type: boolean
  default: false
severity:
  required: false
  description: 根据数值将仪表盘着色为绿色、黄色或红色。提供分段时将被忽略。当 `needle` 设置为 `true` 时，颜色显示为沿仪表盘的条带。否则，整个仪表盘将采用该数值所在范围的颜色。
  type: map
  keys:
    green:
      required: true
      description: 绿色开始时的数值。
      type: integer
    yellow:
      required: true
      description: 黄色开始时的数值。
      type: integer
    red:
      required: true
      description: 红色开始时的数值。
      type: integer
segments:
  required: false
  description: 颜色及其对应起始数值的列表。分段会覆盖严重程度设置。
  type: list
  keys:
    from:
      required: true
      description: 颜色开始时的数值。
      type: integer
    color:
      required: true
      description: "分段的颜色。可以是跟随您主题的主题颜色（如 `red`），也可以是任何 CSS 颜色，例如 `#0000FF` 或 `rgb(255, 120, 0)`。"
      type: string
    label:
      required: false
      description: 分段的标签。将显示该标签而不是数值。
      type: string
color:
  required: false
  description: "仪表盘的颜色。提供严重程度或分段时将被忽略。可以是跟随您主题的主题颜色（如 `red`），也可以是任何 CSS 颜色，例如 `#0000FF` 或 `rgb(255, 120, 0)`。"
  type: string
  default: 您主题的信息颜色
tap_action:
  required: false
  description: 点击卡片时执行的动作。参见 [动作文档](/home-assistant/dashboards/actions/#tap-action)。
  type: map
hold_action:
  required: false
  description: 点击并按住卡片时执行的动作。参见 [动作文档](/home-assistant/dashboards/actions/#hold-action)。
  type: map
double_tap_action:
  required: false
  description: 双击卡片时执行的动作。参见 [动作文档](/home-assistant/dashboards/actions/#double-tap-action)。
  type: map
{% endconfiguration %}

### 示例

标题和计量单位：

```yaml
type: gauge
name: CPU Usage
unit: '%'
entity: sensor.cpu_usage
```

<p class='img'>
<img src='/home-assistant/images/dashboards/gauge_card.gif' alt='带有自定义标题和计量单位的仪表盘卡片截图'>
带有自定义标题和计量单位的仪表盘卡片截图。
</p>

定义严重程度映射：

```yaml
type: gauge
name: With Severity
unit: '%'
entity: sensor.cpu_usage
severity:
  green: 0
  yellow: 45
  red: 85
```

多个分段：

<p class='img'>
<img src='/home-assistant/images/dashboards/gauge_segments.png' alt='带有多个彩色分段的仪表盘卡片截图。'>
带有多个彩色分段的仪表盘卡片截图。
</p>

```yaml
type: gauge
entity: sensor.kitchen_humidity
needle: true
min: 20
max: 80
segments:
  - from: 0
    color: '#db4437'
  - from: 35
    color: '#ffa600'
  - from: 40
    color: '#43a047'
  - from: 60
    color: '#ffa600'
  - from: 65
    color: '#db4437'
```

默认仪表盘分段颜色可以使用 CSS 变量（代替 CSS 的 '#rrggbb'）：

- `var(--success-color)` 表示绿色
- `var(--warning-color)` 表示黄色
- `var(--error-color)` 表示红色
- `var(--info-color)` 表示蓝色

因此，前面的示例也可以定义为：

```yaml
type: gauge
entity: sensor.kitchen_humidity
needle: true
min: 20
max: 80
segments:
  - from: 0
    color: var(--error-color)
  - from: 35
    color: var(--warning-color)
  - from: 40
    color: var(--success-color)
  - from: 60
    color: var(--warning-color)
  - from: 65
    color: var(--error-color)
```

显示实体的属性而不是其状态：

```yaml
type: gauge
entity: sensor.back_door_info
attribute: battery_level
unit: '%'
max: 100
```
在此示例中，卡片显示 `sensor.back_door_info` 实体的 `battery_level` 属性。
