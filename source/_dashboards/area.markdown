---
type: card
title: "区域卡片"
sidebar_label: 区域
description: "区域卡片可让您控制指定区域中的实体。"
related:
  - docs: /dashboards/actions/
    title: 卡片操作
  - docs: /dashboards/cards/
    title: Dashboard cards
  - docs: /dashboards/dashboards/#overview-dashboard
    title: Overview dashboard
  - docs: /docs/organizing/areas/
    title: 关于区域
---

区域卡片可让您控制和监控单个{% term area %}。

<p class='img'>
  <img src='/home-assistant/images/dashboards/area-cards.png' alt='区域卡片的截图'>
  区域卡片的截图。
</p>

此卡片的所有选项都可以通过用户界面进行配置。

如区域卡片的截图所示，它们可以显示您分配到该区域的实体和设备的数值与按钮，例如：

- 卡片所在区域内风扇、灯具和开关等{% term entities %}的按钮。
- 传感器的测量值，前提是该传感器位于卡片所在区域内，或者该传感器已在{% my areas title="**设置** > **区域、标签与地理位置区域**" %}中分配到该区域。
- 温度传感器测量值的中位数，前提是卡片所在区域内有多个温度传感器。
- 湿度传感器测量值的中位数，前提是卡片所在区域内有多个湿度传感器。
- 卡片左上角的运动传感器，前提是卡片所在区域内有运动传感器。
- 摄像头画面代替区域图片，前提是卡片所在{% term area %}中添加了摄像头。

{% note %}
如果您之前已[将区域分配给设备](/home-assistant/voice_control/assign_areas_floors/#to-assign-an-area-to-a-device)，则该设备位于该区域内。
{% endnote %}

{% include dashboard/edit_dashboard.md %}

## 在区域卡片上添加按钮以控制设备

您可以在区域卡片上添加按钮，以便控制该区域中的不同设备。

1. 根据您的目标，执行以下操作之一：
   - 按照[将区域分配给设备](/home-assistant/voice_control/assign_areas_floors/#to-assign-an-area-to-a-device)中的步骤，将卡片的区域分配给设备。
   - 按照[将区域分配给多个项目](/home-assistant/docs/organizing/areas/#assigning-an-area-to-multiple-items)中的步骤，将卡片的区域分配给一组设备。
2. 转到您的仪表盘，在右上角选择{% icon "mdi:pencil" %}按钮。
3. 在您之前创建的区域卡片上，选择**编辑**。
4. 展开**功能**部分，选择**添加功能** > **区域控制**。
5. 您还可以：
   - 通过选择**底部**或**内联**来定义**功能位置**。
   - 自定义控件，例如为每个设备或实体添加一个按钮。
     1. 选择**区域控制**旁边的{% icon "mdi:pencil" %}按钮。
     2. 打开**自定义控件**。
     3. 选择**控件**，然后从列表中选择实体。
     4. 选择**保存**。

如果您只想控制分配到某个区域的部分设备，仍然可以使用区域卡片。[创建一个新区域](/home-assistant/docs/organizing/areas/#creating-an-area)，然后使用新区域按照上述步骤操作。

## YAML 配置

当您使用 YAML 模式或只是更喜欢在 UI 的代码编辑器中使用 YAML 时，可以使用以下 YAML 选项。

{% configuration %}
type:
  required: true
  description: "`area`"
  type: string
area:
  required: true
  description: "`area` 的 ID。"
  type: string
color:
  required: false
  description: 设置图标以及悬停/聚焦状态的颜色。接受[颜色令牌](/home-assistant/dashboards/area/#available-colors)或十六进制颜色代码。
  type: string
display_type:
  required: false
  description: 定义卡片的显示样式。选项包括 `compact`（极简布局）、`icon`（显示区域图标）、`picture`（显示区域图片）或 `camera`（显示实时摄像头画面）。
  type: string
  default: "picture"
camera_view:
  required: false
  description: '如果显示摄像头，当启用了 `stream` 时，`live` 将显示实时画面。'
  default: auto
  type: string
aspect_ratio:
  required: false
  description: '强制图片的高度为宽度的比例。有效格式：高度百分比值（`23%`）或使用冒号或 "x" 分隔符表示的比例（`16:9` 或 `16x9`）。对于比例，第二个元素可以省略，默认为 "1"（`1.78` 等于 `1.78:1`）。'
  default: "16:9"
  type: string
tap_action:
  required: false
  description: 点击卡片时执行的操作。请参阅[操作文档](/home-assistant/dashboards/actions/#tap-action)。
  type: map
  default: none
image_tap_action:
  required: false
  description: 点击图片时执行的操作（仅在 `display_type` 为 `icon`、`picture` 或 `camera` 时可用）。未配置时，图片点击将使用卡片的 `tap_action`。请参阅[操作文档](/home-assistant/dashboards/actions/#tap-action)。
  type: map
  default: "`more-info` for camera display type, `none` otherwise"
alert_classes:
  required: false
  type: list
  default: "moisture, motion"
  description: "[二进制传感器设备类](/home-assistant/integrations/binary_sensor/#device-class)列表，当状态为开启时会在卡片中显示警报图标。如果显示类型设置为 `compact`，则仅显示第一个警报图标。"
sensor_classes:
  required: false
  type: list
  default: "temperature, humidity"
  description: 要为该区域显示的[传感器设备类](/home-assistant/integrations/sensor/#device-class)列表。大多数类（如温度、湿度或气压）在存在多个传感器时显示中位数值。表示累积测量值的传感器（如功率、能耗、燃气或水）则显示总和。
features:
  required: false
  description: 用于控制区域内实体的附加小部件。请参阅[可用功能](/home-assistant/dashboards/features)。
  type: list
features_position:
  required: false
  description: 功能在区域卡片上的位置。可以是 `bottom` 或 `inline`。当该选项设置为 `inline` 时，仅显示第一个功能。
  type: string
  default: bottom
exclude_entities:
  required: false
  description: 将从卡片中排除的实体列表。它会影响 sensor_classes、alert_classes 和 features。
  type: list
{% endconfiguration %}

### 示例

基本示例：

```yaml
type: area
area: bedroom
```

复杂示例

```yaml
type: area
area: bedroom
display_type: picture
tap_action:
  action: navigate
  navigation_path: /lovelace/my_bedroom
sensor_classes:
  - temperature
  - humidity
alert_classes:
  - moisture
  - motion
features:
  - type: area-controls
```

## 可用颜色

以下颜色可用于为区域卡片着色：`primary`、`accent`、`disabled`、`red`、`pink`、`purple`、`deep-purple`、`indigo`、`blue`、`light-blue`、`cyan`、`teal`、`green`、`light-green`、`lime`、`yellow`、`amber`、`orange`、`deep-orange`、`brown`、`grey`、`blue-grey`、`black`、`white`，或任何十六进制颜色代码（例如 `#93c47d`）。
