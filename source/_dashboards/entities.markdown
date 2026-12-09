---
type: card
title: "实体卡片"
sidebar_label: 实体
description: "实体卡片是最常见的卡片类型。它将多个项目组合成列表。"
related:
  - docs: /dashboards/actions/
    title: 卡片操作
  - docs: /dashboards/header-footer/
    title: 卡片页眉和页脚
  - docs: /dashboards/cards/
    title: 仪表盘卡片
  - docs: /dashboards/naming/
    title: 实体和卡片命名
---

实体卡片是最常见的卡片类型。它将多个项目组合成列表。它可以用来显示实体的状态或属性，还可以包含按钮、网页链接等。

{% include dashboard/edit_dashboard.md %}

## YAML 配置

当您使用 YAML 模式，或者只是更喜欢在用户界面的代码编辑器中使用 YAML 时，可以使用以下 YAML 选项。

{% configuration %}
type:
  required: true
  description: "`entities`"
  type: string
entities:
  required: true
  description: "实体 ID 列表、`entity` 对象或特殊行对象（见下文）。"
  type: list
title:
  required: false
  description: 卡片标题。
  type: string
icon:
  required: false
  description: 显示在标题左侧的图标。
  type: string
show_header_toggle:
  required: false
  description: 用于打开/关闭所有实体的按钮。
  type: boolean
  default: true
theme:
  required: false
  description: 使用任何已加载的主题来覆盖此卡片使用的主题。有关主题的更多信息，请参阅[前端文档](/home-assistant/integrations/frontend/)。
  type: string
color:
  required: false
  description: 当实体处于活动状态时，为卡片中所有行设置图标颜色。默认情况下，颜色基于实体的 `state`、`domain` 和 `device_class`。要禁用着色，请设置为 `none`。它接受 `state`、`none`、[颜色标记（color token）](/home-assistant/dashboards/tile/#available-colors)或十六进制颜色代码。
  type: string
  default: state
header:
  required: false
  description: 要渲染的页眉组件。请参阅[页眉文档](/home-assistant/dashboards/header-footer/)。
  type: map
footer:
  required: false
  description: 要渲染的页脚组件。请参阅[页脚文档](/home-assistant/dashboards/header-footer/)。
  type: map
{% endconfiguration %}

## 实体的选项

如果您将实体定义为对象而不是字符串（通过在实体 ID 前添加 `entity:`），则可以添加更多的自定义和配置。

{% configuration %}
entity:
  required: true
  description: 实体 ID。
  type: string
type:
  required: false
  description: "设置自定义卡片类型：`custom:my-custom-card`。它还可以用于强制具有默认特殊行格式的实体渲染为简单状态。您可以通过设置类型 `simple-entity` 来实现。例如，这可以用来将带有可编辑控件的辅助元素（helper）替换为只读值。"
  type: string
name:
  required: false
  description: 覆盖实体的默认名称。可以是字符串或名称配置对象。请参阅[实体和卡片命名](/home-assistant/dashboards/naming/)。
  type: [string, map, list]
icon:
  required: false
  description: 覆盖图标或实体图片。
  type: string
image:
  required: false
  description: 覆盖实体图片。
  type: string
secondary_info:
  required: false
  description: >
    显示一条或多条附加信息。可以是包含单个项目的字符串，也可以是字符串列表。
    有效值：`entity-id`、`last_changed`、`last_updated`、`area_name`、`floor_name`、`device_name`、`state`，或实体的任何属性。
  type: [string, list]
time_format:
  required: false
  description: "时间戳状态应如何格式化。有效值为：`relative`、`total`、`date`、`time` 和 `datetime`。也可以定义为包含 `type` 键和可选 `style` 键（`long` 或 `short`）的映射。"
  type: [string, map]
action_name:
  required: false
  description: 按钮标签（仅适用于 `script` 和 `scene` 行）。
  type: string
color:
  required: false
  description: 当实体处于活动状态时设置图标颜色，覆盖此行的卡片 `color` 选项。它接受 `state`、`none`、[颜色标记（color token）](/home-assistant/dashboards/tile/#available-colors)或十六进制颜色代码。
  type: string
tap_action:
  required: false
  description: 点击行时执行的操作。请参阅[操作文档](/home-assistant/dashboards/actions/#tap-action)。
  type: map
hold_action:
  required: false
  description: 点击并按住行时执行的操作。请参阅[操作文档](/home-assistant/dashboards/actions/#hold-action)。
  type: map
double_tap_action:
  required: false
  description: 双击行时执行的操作。请参阅[操作文档](/home-assistant/dashboards/actions/#double-tap-action)。
  type: map
confirmation:
  required: false
  description: 对于在行中显示按钮元素的实体（例如按钮、锁、脚本），此选项会在按下按钮时添加确认对话框。配置选项请参阅[确认选项](/home-assistant/dashboards/actions/#options-for-confirmation)。
  type: map
{% endconfiguration %}

## 特殊行元素

实体卡片不仅支持将实体状态显示为文本输出，还支持多种特殊行，用于按钮、属性、网页链接、分隔线、分区等。

### 属性

{% configuration %}
type:
  required: true
  description: "`attribute`"
  type: string
entity:
  required: true
  description: 实体 ID。
  type: string
attribute:
  required: true
  description: 要从实体显示的属性。
  type: string
prefix:
  required: false
  description: 实体状态之前的文本。
  type: string
suffix:
  required: false
  description: 实体状态之后的文本。
  type: string
name:
  required: false
  description: 覆盖实体的默认名称。可以是字符串或名称配置对象。请参阅[实体和卡片命名](/home-assistant/dashboards/naming/)。
  type: [string, map, list]
icon:
  required: false
  description: 要使用的图标。默认为实体的图标。
  type: string
time_format:
  required: false
  description: "属性值应如何格式化。目前仅支持时间戳属性。有效值为：`relative`、`total`、`date`、`time` 和 `datetime`。也可以定义为包含 `type` 键和可选 `style` 键（`long` 或 `short`）的映射。"
  type: [string, map]
{% endconfiguration %}

### 按钮

带有（可选）图标、标签以及行末单个文本按钮的行，可以触发定义的操作。

{% configuration %}
type:
  required: true
  description: "`button`"
  type: string
entity:
  required: false
  description: "实体 ID。必须提供 `entity` 或 `name`（或两者）。"
  type: string
name:
  required: false
  description: "行标签。必须提供 `entity` 或 `name`（或两者）。"
  type: string
  default: "如果指定了 `entity`，则为其默认名称。"
icon:
  required: false
  description: 显示在主标签左侧的图标。
  type: string
action_name:
  required: false
  description: 按钮标签。
  type: string
  default: "`Run`"
tap_action:
  required: true
  description: 点击按钮时执行的操作。请参阅[操作文档](/home-assistant/dashboards/actions/#tap-action)。
  type: map
hold_action:
  required: false
  description: 点击并按住按钮时执行的操作。请参阅[操作文档](/home-assistant/dashboards/actions/#hold-action)。
  type: map
double_tap_action:
  required: false
  description: 双击按钮时执行的操作。请参阅[操作文档](/home-assistant/dashboards/actions/#double-tap-action)。
  type: map
{% endconfiguration %}

### 多按钮

在单行中并排显示的多个按钮。请参阅下文示例。

{% configuration %}
type:
  required: true
  description: "`buttons`"
  type: string
entities:
  required: true
  description: 要显示的实体列表。每个条目可以是实体 ID 或映射。
  type: list
  keys:
    entity:
      required: true
      description: 实体 ID。
      type: string
    icon:
      required: false
      description: 覆盖实体图标。
      type: string
    image:
      required: false
      description: 覆盖实体图片。
      type: string
    name:
      required: false
      description: 覆盖实体的默认名称。可以是字符串或名称配置对象。请参阅[实体和卡片命名](/home-assistant/dashboards/naming/)。
      type: [string, map, list]
      default: "[Default name of the entity](/home-assistant/dashboards/naming/#default-name)"
    show_name:
      required: false
      description: 如果为 false，则不显示按钮名称。
      type: boolean
      default: "false"
    show_icon:
      required: false
      description: 如果为 false，则不显示图标。
      type: boolean
      default: "true"
    tap_action:
      required: false
      description: 点击按钮时执行的操作。请参阅[操作文档](/home-assistant/dashboards/actions/#tap-action)。
      type: map
    hold_action:
      required: false
      description: 点击并按住按钮时执行的操作。请参阅[操作文档](/home-assistant/dashboards/actions/#hold-action)。
      type: map
    double_tap_action:
      required: false
      description: 双击按钮时执行的操作。请参阅[操作文档](/home-assistant/dashboards/actions/#double-tap-action)。
      type: map
{% endconfiguration %}

### Cast

用于启动 Home Assistant Cast 的特殊行。

{% configuration %}
type:
  required: true
  description: "`cast`"
  type: string
dashboard:
  required: false
  description: 需要显示的视图所在仪表盘的路径。
  type: string
view:
  required: true
  description: 需要显示的视图的路径。
  type: string
name:
  required: false
  description: 在行中显示的名称。
  type: string
  default: Home Assistant Cast
icon:
  required: false
  description: 要使用的图标。
  type: string
  default: "`hass:television`"
hide_if_unavailable:
  required: false
  description: 如果浏览器不支持投屏，则隐藏此行。
  type: boolean
  default: false
{% endconfiguration %}

### 条件

基于实体状态进行显示的特殊行。

{% configuration %}
type:
  required: true
  description: "`conditional`"
  type: string
conditions:
  required: true
  description: 要检查的条件列表。请参阅[可用条件](/home-assistant/dashboards/conditional/#card-conditions)。
  type: list
row:
  required: true
  description: 所有条件都满足时显示的行。可以是本页描述的各种受支持的行中的任意一种。
  type: map
{% endconfiguration %}

### 分隔线

{% configuration %}
type:
  required: true
  description: "`divider`"
  type: string
style:
  required: false
  description: 使用 CSS 设置元素样式。
  type: map
  default: "height: 1px, background-color: var(--divider-color)"
{% endconfiguration %}

### 分区

{% configuration %}
type:
  required: true
  description: "`section`"
  type: string
label:
  required: false
  description: 分区标签。
  type: string
{% endconfiguration %}

### 网页链接

{% configuration %}
type:
  required: true
  description: "`weblink`"
  type: string
url:
  required: true
  description: "网站 URL，或内部 URL，例如 `/hassio/dashboard` 或 `/panel_custom_name`。"
  type: string
name:
  required: false
  description: 链接标签。
  type: string
  default: URL 路径
icon:
  required: false
  description: "要显示的图标，例如 `mdi:home`。"
  type: string
  default: "`mdi:link`"
new_tab:
  required: false
  description: 在新标签页中打开链接。如果链接是外部 URL 或下载链接，这将自动为 true。如果希望在新标签页中打开内部 URL，请使用此选项。
  type: boolean
  default: false
download:
  required: false
  description: 链接是否为下载链接？
  type: boolean
  default: false
{% endconfiguration %}

### 示例

#### 实体行

```yaml
type: entities
title: Entities card sample
show_header_toggle: true
header:
  image: "https://www.home-assistant.io/images/dashboards/header-footer/balloons-header.png"
  type: picture
entities:
  - entity: alarm_control_panel.alarm
    name: Alarm Panel
  - device_tracker.demo_paulus
  # Shows only the entity name, or the device name if the entity has none
  - entity: switch.decorative_lights
    name:
      type: entity
  - light.home_lights
  - lock.home_locks
```

#### 多按钮行

分隔线上方是常规实体行，下方是 `buttons` 类型的行。请注意，常规实体行会自动显示实体名称，而对于多按钮，您必须显式指定标签/名称。

<p class='img'>
<img src='/home-assistant/images/dashboards/entity_row_buttons.jpg' alt='多按钮行截图'>
多按钮行截图。
</p>

```yaml
type: entities
entities:
  - entity: light.office_ceiling
  - entity: light.dining_ceiling
  - type: divider
  - type: buttons
    entities:
      - entity: light.office_ceiling
        name: Office Ceiling
      - entity: light.dining_ceiling
        name: Dining Ceiling
```

#### 其他特殊行

<p class='img'>
<img src='/home-assistant/images/dashboards/entity_row_special.jpg' alt='其他特殊行截图'>
其他特殊行截图。
</p>

```yaml
type: entities
title: Entities card sample
entities:
  - type: button
    icon: mdi:power
    name: Bed light transition
    action_name: Toggle light
    tap_action:
      action: perform-action
      perform_action: light.toggle
      data:
        entity_id: light.bed_light
        transition: 10
  - type: divider
  - type: attribute
    entity: sun.sun
    attribute: elevation
    name: Sun elevation
    prefix: "~"
    suffix: Units
  - type: conditional
    conditions:
      - entity: sun.sun
        state: above_horizon
    row:
      entity: sun.sun
      type: attribute
      attribute: azimuth
      icon: mdi:angle-acute
      name: Sun azimuth
  - type: section
    label: Section example
  - type: weblink
    name: Home Assistant
    url: https://www.home-assistant.io/
    icon: mdi:home-assistant
  - type: button
    name: Power cycle LibreELEC
    icon: mdi:power-cycle
    tap_action:
      action: perform-action
      confirmation:
        text: Are you sure you want to restart?
      perform_action: script.libreelec_power_cycle
```
