---
type: card
title: 条件卡片
sidebar_label: 条件
description: 条件卡片根据条件显示另一张卡片。
related:
  - docs: /dashboards/cards/
    title: 仪表盘卡片
  - docs: /dashboards/cards/#showing-or-hiding-a-card-or-badge-conditionally
    title: 卡片可见性选项卡上的条件设置
---

条件卡片根据条件显示另一张卡片。

![条件卡片截图](/home-assistant/images/dashboards/conditional_card.gif)

此卡片的大多数选项都可以通过用户界面进行配置。

{% include dashboard/edit_dashboard.md %}
请注意，在编辑仪表盘时，卡片始终会显示，因此请务必退出编辑模式以测试条件。

条件卡片仍然可以使用。不过，现在可以直接在每种卡片类型的[可见性](/home-assistant/dashboards/cards/#showing-or-hiding-a-card-or-badge-conditionally)选项卡上定义设置，以有条件地显示或隐藏卡片。

## YAML 配置

当您使用 YAML 模式，或者只是更喜欢在用户界面的代码编辑器中使用 YAML 时，可以使用以下 YAML 选项。

{% configuration %}
type:
  required: true
  description: conditional
  type: string
conditions:
  required: true
  description: 要检查的条件列表。请参阅[可用条件](#conditions-options)。
  type: list
card:
  required: true
  description: 当所有条件都满足时要显示的卡片。
  type: map
{% endconfiguration %}

## 示例

仅当所有条件都满足时才显示：

```yaml
type: conditional
conditions:
  - condition: state
    entity: light.bed_light
    state: "on"
  - condition: state
    entity: light.bed_light
    state_not: "off"
  - condition: user
    users:
      - 581fca7fdc014b8b894519cc531f9a04
card:
  type: entities
  entities:
    - device_tracker.demo_paulus
    - cover.kitchen_window
    - light.kitchen_lights
    - lock.kitchen_door
    - light.bed_light
```

只需满足其中一个条件即可显示的条件示例：

```yaml
type: conditional
conditions:
  - condition: or
    conditions:
      - condition: state
        entity: binary_sensor.co_alert
        state: 'on'
      - condition: state
        entity: binary_sensor.rookmelder
        state: 'on'
card:
  type: entities
  entities:
    - binary_sensor.co_alert
    - binary_sensor.rookmelder
```

## 条件选项

您可以使用与查看仪表盘的用户及其设备相关的条件，例如**用户**、**屏幕**、**位置**和**时间**。您也可以使用与自动化中相同的条件，例如**实体状态**、**实体数值状态**、**模板**、**太阳**、**地理位置区域**和**设备**。

当您在用户界面中添加或更改**实体状态**或**实体数值状态**条件时，它会以与自动化中相同的格式保存，使用 `entity_id` 而不是 `entity`。本节描述的格式仍然有效。

### 状态

测试实体是否具有指定的状态。

```yaml
condition: state
entity: climate.thermostat
state: heat
```

```yaml
condition: state
entity: climate.thermostat
state_not: "off"
```

{% configuration %}
condition:
  required: true
  description: "`state`"
  type: string
entity:
  required: true
  description: 实体 ID。
  type: string
state:
  required: false
  description: 实体状态或 ID 等于此值。可以包含一个状态数组。*
  type: [list, string]
state_not:
  required: false
  description: 实体状态或 ID 不等于此值。可以包含一个状态数组。*
  type: [list, string]
{% endconfiguration %}

*必须提供其中一个（`state` 或 `state_not`）

### 数值状态

测试实体状态是否匹配阈值。

```yaml
condition: numeric_state
entity: sensor.outside_temperature
above: 10
below: 20
```

{% configuration %}
condition:
  required: true
  description: "`numeric_state`"
  type: string
entity:
  required: true
  description: 实体 ID。
  type: string
above:
  required: false
  description: 实体状态或 ID 高于此值。*
  type: string
below:
  required: false
  description: 实体状态或 ID 低于此值。*
  type: string
{% endconfiguration %}

*至少需要提供其中一个（`above` 或 `below`），两者也可以同时使用，以匹配介于两者之间的值。

### 屏幕

按屏幕尺寸指定卡片的可见性。用户界面中提供了一些屏幕尺寸预设，但在 YAML 中您可以使用任何想要的 CSS 媒体查询。

```yaml
condition: screen
media_query: "(min-width: 1280px)"
```

{% configuration %}
condition:
  required: true
  description: "`screen`"
  type: string
media_query:
  required: true
  description: 用于检查哪些屏幕尺寸允许显示卡片的媒体查询。
  type: string
{% endconfiguration %}

### 用户

按用户指定卡片的可见性。

```yaml
condition: user
users:
  - 581fca7fdc014b8b894519cc531f9a04
```

{% configuration %}
condition:
  required: true
  description: "`user`"
  type: string
users:
  required: true
  description: 可以看到该卡片的用户 ID（在用户配置页面找到的唯一十六进制值）。
  type: list
{% endconfiguration %}

### 位置

根据当前用户的位置指定卡片的可见性。位置基于与当前用户关联的 `person` 实体。如果当前用户没有 `person` 实体，则此条件将始终为 false。

可以直接选择地理位置区域，也可以通过标签、区域或楼层选择。默认情况下，当人员位于任何所选地理位置区域中时，卡片可见。这会匹配 `person` 实体的 `in_zones` 属性，该属性列出了人员所在的每个地理位置区域，包括被动地理位置区域和包含较小地理位置区域的地理位置区域。设置 `match_mode: active_zone` 可改为仅匹配显示为人员状态的地理位置区域。一些较旧的设备跟踪器不会报告人员所在的地理位置区域（Home 除外）。对于这些情况，两种匹配模式都会将人员的状态与所选地理位置区域的名称进行比较。设置 `away: true` 可在人员离开（状态为 `not_home`）时也显示卡片。被动地理位置区域不会改变人员的状态，因此仅位于被动地理位置区域中的人员被视为离开。

在仪表盘编辑器中，**位置**条件具有以下选项。

{% options_ui %}
Zones:
  description: 要匹配的地理位置区域。您可以直接选择地理位置区域，也可以通过标签、区域或楼层选择。
  required: false
Match:
  description: "地理位置区域的匹配方式。**他们所在的任何地理位置区域**在人员位于任何所选地理位置区域（包括被动地理位置区域）时为 true。**显示为其状态的地理位置区域**仅当其中一个所选地理位置区域显示为人员的状态时才为 true，因此被动地理位置区域永远不会匹配。默认：**他们所在的任何地理位置区域**。"
  required: false
Away:
  description: "在人员离开时也显示卡片，包括他们仅位于被动地理位置区域中的情况。默认：关闭。"
  required: false
{% endoptions_ui %}

在 YAML 中，这些选项是 `target`、`match_mode` 和 `away`。

```yaml
condition: location
target:
  label_id: grocery_stores
away: true
```

在此示例中，当您位于任何带有 `grocery_stores` 标签的地理位置区域中时，或者当您离开时，卡片会显示。
{% configuration %}
condition:
  required: true
  description: "`location`"
  type: string
target:
  required: false
  description: 要匹配的地理位置区域。您可以直接选择地理位置区域，也可以通过标签、区域或楼层选择。
  type: map
  keys:
    entity_id:
      required: false
      description: 一个或多个地理位置区域实体 ID，例如 `zone.home`。
      type: [string, list]
    label_id:
      required: false
      description: 一个或多个标签 ID。带有这些标签之一的每个地理位置区域都会被匹配。
      type: [string, list]
    area_id:
      required: false
      description: 一个或多个区域 ID。这些区域之一中的每个地理位置区域都会被匹配。
      type: [string, list]
    floor_id:
      required: false
      description: 一个或多个楼层 ID。位于这些楼层之一的区域中的每个地理位置区域都会被匹配。
      type: [string, list]
match_mode:
  required: false
  description: "地理位置区域的匹配方式。`any_zone` 在人员位于任何地理位置区域（包括被动地理位置区域）时为 true。`active_zone` 仅当其中一个地理位置区域显示为人员的状态时才为 true，即他们所处的最小非被动地理位置区域，因此被动地理位置区域永远不会匹配。"
  type: string
  default: any_zone
away:
  required: false
  description: 在人员离开（状态为 `not_home`）时也显示卡片，包括他们仅位于被动地理位置区域中的情况。
  type: boolean
  default: false
locations:
  required: false
  description: "旧格式：地理位置区域名称列表，如果其中任何一个与 `person` 的当前状态匹配，则此条件为 true。使用 `home` 表示 Home 地理位置区域，使用 `not_home` 表示离开。"
  type: list
{% endconfiguration %}

必须至少使用 `target`、`away: true` 或 `locations` 之一，此条件才有效。`target` 和 `away` 可以组合使用；只要其中任何一个匹配，条件即为 true。`locations` 可以与 `away` 组合使用，但不能与 `target` 或 `match_mode` 组合使用。

使用 `locations` 的条件仍然有效。当您在仪表盘编辑器中打开其中一个时，编辑器会将其显示为选择了**显示为其状态的地理位置区域**的地理位置区域，因此其匹配方式与之前相同。每个地理位置区域名称都显示为具有该名称的每个地理位置区域，`home` 显示为 Home 地理位置区域，`not_home` 显示为**离开**。未匹配到任何地理位置区域的名称会被保留并显示为未找到，以便您可以删除它们。

打开条件不会更改您的配置。它会继续使用 `locations`，直到您对其中的内容进行更改。当您进行更改时，它会保存为带有 `match_mode: active_zone` 的 `target`。

### 时间

根据当前时间和星期几指定卡片的可见性。

```yaml
condition: time
after: "08:00"
before: "17:00"
weekdays:
  - mon
  - tue
  - wed
  - thu
  - fri
```

{% configuration %}
condition:
  required: true
  description: "`time`"
  type: string
after:
  required: false
  description: 卡片应在此时间（24 小时制，HH:MM）之后可见。*
  type: string
before:
  required: false
  description: 卡片应在此时间（24 小时制，HH:MM）之前可见。*
  type: string
weekdays:
  required: false
  description: 卡片应在其上可见的星期几列表。有效值为 `mon`、`tue`、`wed`、`thu`、`fri`、`sat`、`sun`。
  type: list
{% endconfiguration %}

必须至少使用 `after` 或 `before` 之一，此条件才有效。两者也可以一起使用，如上面的示例那样定义一个时间范围。

### 模板

测试模板是否渲染为 `true`。此条件的工作方式与自动化中的[模板条件](/home-assistant/conditions/template/)相同，并使用相同的选项。

### 太阳

测试太阳的位置，例如是否已过日落。此条件的工作方式与自动化中的[太阳条件](/home-assistant/conditions/sun/)相同，并使用相同的选项。

### 地理位置区域

测试人员或设备跟踪器是否位于某个地理位置区域中。此条件的工作方式与自动化中的[地理位置区域条件](/home-assistant/conditions/zone/)相同，并使用相同的选项。

### 设备

测试设备提供的条件，例如灯是否打开。此条件的工作方式与自动化中的[设备条件](/home-assistant/conditions/device/)相同。请在用户界面中进行设置，因为选项取决于设备。

### And

指定必须满足所有条件。

```yaml
condition: and
conditions:
  - condition: numeric_state
    above: 0
  - condition: user
    users:
      - 581fca7fdc014b8b894519cc531f9a04
```

{% configuration %}
condition:
  required: true
  description: "`and`"
  type: string
conditions:
  required: false
  description: 要检查的条件列表。请参阅[可用条件](#conditions-options)。
  type: list
{% endconfiguration %}

### Or

指定必须至少满足其中一个条件。

```yaml
condition: or
conditions:
  - condition: numeric_state
    above: 0
  - condition: user
    users:
      - 581fca7fdc014b8b894519cc531f9a04
```

{% configuration %}
condition:
  required: true
  description: "`or`"
  type: string
conditions:
  required: false
  description: 要检查的条件列表。请参阅[可用条件](#conditions-options)。
  type: list
{% endconfiguration %}

### Not

指定必须至少有一个条件不满足。

```yaml
condition: not
conditions:
  - condition: numeric_state
    above: 0
  - condition: user
    users:
      - 581fca7fdc014b8b894519cc531f9a04
```

{% configuration %}
condition:
  required: true
  description: "`not`"
  type: string
conditions:
  required: false
  description: 要检查的条件列表。请参阅[可用条件](#conditions-options)。
  type: list
{% endconfiguration %}
