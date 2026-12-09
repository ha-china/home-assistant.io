---
title: "徽章"
description: "徽章在仪表盘视图顶部显示实体状态。了解如何在 Home Assistant 中添加、配置和筛选徽章。"
related:
  - docs: /dashboards/
    title: 仪表盘简介
  - docs: /dashboards/views/
    title: 仪表盘视图
  - docs: /dashboards/actions/
    title: 徽章动作
  - docs: /dashboards/naming/
    title: 实体和卡片命名
  - docs: /dashboards/cards/#showing-or-hiding-a-card-or-badge-conditionally
    title: 有条件地显示或隐藏徽章
  - docs: /dashboards/heading/#heading-badges
    title: 标题卡片徽章
---

徽章是位于仪表盘视图顶部、所有卡片上方的小组件。它们让您一目了然地掌握实体状态。这非常适合显示温度、打开的窗户或谁在家等信息。

<p class="img">
  <img src="/home-assistant/images/dashboards/badges.png" alt="Badges">
  面板顶部的徽章。
</p>

## 向仪表盘添加徽章

1. 前往 {% my lovelace_dashboards title="**Settings** > **Dashboards**" %}。
2. 如果您有多个[视图](/home-assistant/dashboards/views/)，请打开要向其添加徽章的视图。
3. 在屏幕右上角，选择编辑 {% icon "mdi:edit" %} 按钮。
4. 要添加徽章，请选择加号 {% icon "mdi:plus" %} 按钮。

   ![Screenshot showing how to add a badge](/home-assistant/images/dashboards/badge_add.png)

5. 选择要为其显示徽章的实体。
6. 配置您的徽章。
   - 可用的选项取决于实体。
   - 添加您想要查看的状态。
   - 如果需要，可以添加一个**名称**。

   ![Screenshot showing how to configure a badge](/home-assistant/images/dashboards/badge_configure.png)
7. 在**交互**下，您可以定义点击行为。
8. 如果您希望此徽章仅对特定用户可见或在特定条件下可见，请打开**可见性**选项卡以[定义这些条件](/home-assistant/dashboards/cards/#showing-or-hiding-a-card-or-badge-conditionally)。
   - [可用的条件](/home-assistant/dashboards/conditional/#conditions-options)与条件卡片所用的条件相同。
9. 选择**保存**。

<p class="img">
  <img src="/home-assistant/images/dashboards/adding_a_badge_to_a_dashboard.webp" alt="screencast showing how to add a badge to a dashboard">
  向仪表盘添加徽章。
</p>

## 移除徽章

1. 前往仪表盘，并按照[添加徽章](#adding-a-badge-to-your-dashboard)中的步骤 1–3 操作。
2. 将鼠标悬停在徽章上以显示三个点 {% icon "mdi:dots-vertical" %} 菜单。
    ![Screenshot showing edit buttons](/home-assistant/images/dashboards/edit_badge.png)
3. 选择三个点 {% icon "mdi:dots-vertical" %} 菜单，然后选择**删除**。

    ![Screenshot showing the three dots menu](/home-assistant/images/dashboards/edit_badge_menu.png)

## 实体徽章

实体徽章允许您显示实体的状态。此徽章支持[动作](/home-assistant/dashboards/actions/)。

```yaml
type: entity
entity: light.living_room
```

{% configuration entity %}
type:
  required: true
  description: "`entity`"
  type: string
entity:
  required: true
  description: 实体 ID。
  type: string
name:
  required: false
  description: 覆盖实体的默认名称。可以是字符串，也可以是名称配置对象。请参阅[实体和卡片命名](/home-assistant/dashboards/naming/)。
  type: [string, map, list]
icon:
  required: false
  description: 覆盖实体图标。
  type: string
color:
  required: false
  description: 设置实体处于活动状态时的颜色。默认情况下，颜色基于实体的 `state`、`domain` 和 `device_class`。它接受[颜色令牌](/home-assistant/dashboards/tile/#available-colors)或十六进制颜色代码。
  type: string
  default: state
show_entity_picture:
  required: false
  description: 如果您的实体有图片，它将替换图标。
  type: boolean
  default: false
show_name:
  required: false
  description: 显示名称。
  type: boolean
  default: "false"
show_icon:
  required: false
  description: 显示图标。
  type: boolean
  default: "true"
show_state:
  required: false
  description: 显示状态。
  type: boolean
  default: "true"
state_content:
  required: false
  description: >
    要显示的状态内容。可以是 `state`、`last_changed`、`last_updated` 或实体的任何属性。可以是包含单个项目的字符串，也可以是字符串项目列表。默认值取决于实体域。
  type: [string, list]
time_format:
  required: false
  description: >
    控制 `state_content` 中时间戳的格式。有效值为 `relative`、`total`、`date`、`time` 和 `datetime`。也可以定义为包含 `type` 键和可选 `style` 键（`long` 或 `short`）的映射。
  type: [string, map]
tap_action:
  required: false
  description: 点击卡片时执行的动作。请参阅[动作文档](/home-assistant/dashboards/actions/#tap-action)。默认情况下，它将显示更多信息对话框。
  type: map
hold_action:
  required: false
  description: 长按时执行的动作。请参阅[动作文档](/home-assistant/dashboards/actions/#hold-action)。
  type: map
double_tap_action:
  required: false
  description: 双击时执行的动作。请参阅[动作文档](/home-assistant/dashboards/actions/#double-tap-action)。
  type: map
{% endconfiguration %}

## 警报徽章

警报徽章是[警报卡片](/home-assistant/dashboards/alert/)的徽章版本。它突出显示需要关注的实体，在可以脉动以吸引眼球的彩色背景上显示其名称和状态。默认情况下，选择该徽章会打开 {% term "more info dialog" %}。此徽章支持[动作](/home-assistant/dashboards/actions/)。

与卡片一样，它支持警报控制面板、二进制传感器、卷帘和锁实体，并且仅在实体处于[警报状态](/home-assistant/dashboards/alert/)时才显示其颜色和脉动效果。其余时间，它会使用您设置的无警报颜色（如果已设置）。要在没有需要关注的事项时隐藏徽章，请为实体的状态添加[可见性条件](/home-assistant/dashboards/cards/#showing-or-hiding-a-card-or-badge-conditionally)。

<p class="img">
  <img src="/home-assistant/images/dashboards/alert_badge.png" alt="Screenshot of alert badges">
  红色、橙色、琥珀色和无颜色的警报徽章。
</p>

```yaml
type: alert
entity: binary_sensor.kitchen_leak
clear_color: green
```

{% configuration alert %}
type:
  required: true
  description: "`alert`"
  type: string
entity:
  required: true
  description: 警报控制面板、二进制传感器、卷帘或锁的实体 ID。
  type: string
name:
  required: false
  description: 覆盖实体的默认名称。可以是字符串，也可以是名称配置对象。请参阅[实体和卡片命名](/home-assistant/dashboards/naming/)。
  type: [string, map, list]
icon:
  required: false
  description: 覆盖实体图标。
  type: string
alert_color:
  required: false
  description: 实体处于警报状态时图标和背景的颜色。接受 `state`、[颜色令牌](/home-assistant/dashboards/tile/#available-colors)或十六进制颜色代码。设置为 `none` 表示无颜色。
  type: string
  default: state
clear_color:
  required: false
  description: 实体不处于警报状态时图标和背景的颜色。接受与 `alert_color` 相同的值。
  type: string
  default: none
pulse:
  required: false
  description: 当实体处于警报状态时，为彩色背景添加动画。当系统设置中开启了减弱动态效果时，背景将保持着色而不是脉动。
  type: boolean
  default: false
show_name:
  required: false
  description: 显示名称。
  type: boolean
  default: "true"
show_icon:
  required: false
  description: 显示图标。
  type: boolean
  default: "true"
show_state:
  required: false
  description: 显示状态。
  type: boolean
  default: "true"
tap_action:
  required: false
  description: 点击徽章时执行的动作。请参阅[动作文档](/home-assistant/dashboards/actions/#tap-action)。默认情况下，它将显示更多信息对话框。
  type: map
hold_action:
  required: false
  description: 长按时执行的动作。请参阅[动作文档](/home-assistant/dashboards/actions/#hold-action)。
  type: map
double_tap_action:
  required: false
  description: 双击时执行的动作。请参阅[动作文档](/home-assistant/dashboards/actions/#double-tap-action)。
  type: map
{% endconfiguration %}

## 快捷方式徽章

快捷方式徽章为您提供了一种从仪表盘快速触发动作的方法。您可以使用它导航到另一个页面、打开 URL、启动语音助手或执行动作。

标签、图标和颜色会根据您配置的动作自动解析。例如，如果您导航到某个仪表盘视图，快捷方式会自动获取该视图的标题和图标。如果您想要不同的内容，可以覆盖这些值中的任何一个。

```yaml
type: shortcut
tap_action:
  action: navigate
  navigation_path: "/lovelace/kitchen"
```

{% configuration shortcut %}
type:
  required: true
  description: "`shortcut`"
  type: string
text:
  required: false
  description: 徽章上显示的文本。如果未设置，文本将根据配置的 `tap_action` 自动解析。
  type: string
icon:
  required: false
  description: 徽章上显示的图标。如果未设置，图标将根据配置的 `tap_action` 自动解析。
  type: string
color:
  required: false
  description: 图标和背景强调色。接受[颜色令牌](/home-assistant/dashboards/tile/#available-colors)或十六进制颜色代码。
  type: string
  default: primary
tap_action:
  required: true
  description: 点击徽章时执行的动作。更多信息请参阅[动作文档](/home-assistant/dashboards/actions/#tap-action)。
  type: map
hold_action:
  required: false
  description: 长按徽章时执行的动作。更多信息请参阅[动作文档](/home-assistant/dashboards/actions/#hold-action)。
  type: map
double_tap_action:
  required: false
  description: 双击徽章时执行的动作。更多信息请参阅[动作文档](/home-assistant/dashboards/actions/#double-tap-action)。
  type: map
{% endconfiguration %}

### 示例

使用自定义标签和图标打开外部 URL：

```yaml
type: shortcut
text: "Home Assistant docs"
icon: mdi:book-open-variant
tap_action:
  action: url
  url_path: "https://www.home-assistant.io"
```

启动语音助手：

```yaml
type: shortcut
tap_action:
  action: assist
```

使用自定义颜色执行动作：

```yaml
type: shortcut
text: "Good night"
color: indigo
tap_action:
  action: perform-action
  perform_action: script.good_night
```

## 实体筛选徽章

此徽章允许您定义一个实体列表，仅在它们处于特定状态时进行跟踪。它非常适合显示您忘记关闭的灯，或仅在人们在家时显示他们。

{% configuration filter_badge %}
type:
  required: true
  description: "`entity-filter`"
  type: string
entities:
  required: true
  description: 实体 ID 或 `entity` 对象的列表，见下文。
  type: list
conditions:
  required: false
  description: 要检查的条件列表。请参阅[可用条件](#conditions-options)。*
  type: list
state_filter:
  required: false
  description: （旧版）表示状态或要检查的筛选器的字符串列表。请参阅[可用的旧版筛选器](#legacy-state-filters)。*
  type: list
{% endconfiguration %}

*必须提供其中一个（`conditions` 或 `state_filter`）

### 实体的选项

如果您将实体定义为对象而不是字符串（通过在实体 ID 前添加 `entity:`），则可以添加更多自定义和配置：

{% configuration entities %}
type:
  required: false
  description: "设置自定义徽章类型：`custom:my-custom-badge`"
  type: string
entity:
  required: true
  description: 实体 ID。
  type: string
name:
  required: false
  description: 覆盖实体的默认名称。可以是字符串，也可以是名称配置对象。请参阅[实体和卡片命名](/home-assistant/dashboards/naming/)。
  type: [string, map, list]
icon:
  required: false
  description: 覆盖图标或实体图片。您可以使用 [Material Design Icons (MDI)](https://pictogrammers.com/library/mdi/) 中的任何图标。在图标名称前加上 `mdi:` 前缀，例如 `mdi:home`。
  type: string
image:
  required: false
  description: 用于替代图标显示的图片 URL。
  type: string
conditions:
  required: false
  description: 要检查的条件列表。请参阅[可用条件](#conditions-options)。*
  type: list
state_filter:
  required: false
  description: （旧版）表示状态或要检查的筛选器的字符串列表。请参阅[可用的旧版筛选器](#legacy-state-filters)。*
  type: list
{% endconfiguration %}

*仅应用一个筛选器：如果不存在 `conditions`，则为 `conditions` 或 `state_filter`

您还可以向实体添加所选徽章类型支持的任何其他配置选项（如果未选择类型，则为 `Entity` 徽章类型）。

## 条件选项

您可以指定多个 `conditions`，在这种情况下，实体只有在匹配所有条件时才会显示。

### 状态

测试实体是否具有指定的状态。

```yaml
type: entity-filter
entities:
  - climate.thermostat_living_room
  - climate.thermostat_bed_room
conditions:
  - condition: state
    state: heat
```

```yaml
type: entity-filter
entities:
  - climate.thermostat_living_room
  - climate.thermostat_bed_room
conditions:
  - condition: state
    state_not: "off"
```

```yaml
type: entity-filter
entities:
  - sensor.gas_station_1
  - sensor.gas_station_2
  - sensor.gas_station_3
conditions:
  - condition: state
    state: sensor.gas_station_lowest_price
```

{% configuration condition_state %}
condition:
  required: true
  description: "`state`"
  type: string
state:
  required: false
  description: 等于此值的实体状态或 ID。可以包含状态数组。*
  type: [list, string]
state_not:
  required: false
  description: 不等于此值的实体状态或 ID。可以包含状态数组。*
  type: [list, string]
{% endconfiguration %}

*必须提供其中一个（`state` 或 `state_not`）

### 数值状态

测试实体状态是否匹配阈值。

```yaml
type: entity-filter
entities:
  - sensor.outside_temperature
  - sensor.living_room_temperature
  - sensor.bed_room_temperature
conditions:
  - condition: numeric_state
    above: 10
    below: 20
```

{% configuration condition_numeric_state %}
condition:
  required: true
  description: "`numeric_state`"
  type: string
above:
  required: false
  description: 高于此值的实体状态或 ID。*
  type: string
below:
  required: false
  description: 低于此值的实体状态或 ID。*
  type: string
{% endconfiguration %}

*至少需要提供其中一个（`above` 或 `below`），也可以同时提供两者以表示介于两者之间的值。

### 屏幕

按屏幕尺寸指定实体的可见性。UI 中提供了一些屏幕尺寸预设，但在 YAML 中您可以使用任何想要的 CSS 媒体查询。

```yaml
type: entity-filter
entities:
  - sensor.outside_temperature
  - sensor.living_room_temperature
  - sensor.bed_room_temperature
conditions:
  - condition: screen
    media_query: "(min-width: 1280px)"
```

{% configuration condition_screen %}
condition:
  required: true
  description: "`screen`"
  type: string
media_query:
  required: true
  description: 用于检查允许显示实体的屏幕尺寸的媒体查询。
  type: string
{% endconfiguration %}

### 用户

按用户指定实体的可见性。

```yaml
type: entity-filter
entities:
  - sensor.outside_temperature
  - sensor.living_room_temperature
  - sensor.bed_room_temperature
conditions:
  - condition: user
    users:
      - 581fca7fdc014b8b894519cc531f9a04
```

{% configuration condition_user %}
condition:
  required: true
  description: "`user`"
  type: string
users:
  required: true
  description: 可以看到该实体的用户 ID（在用户配置页面找到的唯一十六进制值）。
  type: list
{% endconfiguration %}

### 与

指定必须同时满足两个条件。

```yaml
type: entity-filter
entities:
  - sensor.outside_temperature
  - sensor.living_room_temperature
  - sensor.bed_room_temperature
conditions:
  - condition: and
    conditions:
      - condition: numeric_state
        above: 0
      - condition: user
        users:
          - 581fca7fdc014b8b894519cc531f9a04
```

{% configuration condition_and %}
condition:
  required: true
  description: "`and`"
  type: string
conditions:
  required: false
  description: 要检查的条件列表。请参阅[可用条件](#conditions-options)。
  type: list
{% endconfiguration %}

### 或

指定至少满足其中一个条件。

```yaml
type: entity-filter
entities:
  - sensor.outside_temperature
  - sensor.living_room_temperature
  - sensor.bed_room_temperature
conditions:
  - condition: or
    conditions:
      - condition: numeric_state
        above: 0
      - condition: user
        users:
          - 581fca7fdc014b8b894519cc531f9a04
```

{% configuration condition_or %}
condition:
  required: true
  description: "`or`"
  type: string
conditions:
  required: false
  description: 要检查的条件列表。请参阅[可用条件](#conditions-options)。
  type: list
{% endconfiguration %}

## 旧版状态筛选器

### 字符串筛选器

仅显示家中处于活动状态的开关或灯。

```yaml
type: entity-filter
entities:
  - entity: light.bed_light
    name: Bed
  - light.kitchen_lights
  - light.ceiling_lights
state_filter:
  - "on"
```

您还可以指定多个 `state_filter` 条件，在这种情况下，实体只要匹配任一条件就会显示。

如果您将 `state_filter` 定义为对象而不是字符串，则可以为筛选器添加更多自定义，如下所述。

### 运算符筛选器

测试实体状态是否与所应用的 `operator` 相符。

{% configuration condition_operator %}
value:
  required: true
  description: 表示状态的字符串。
  type: string
operator:
  required: true
  description: 比较中使用的运算符。可以是 `==`、`<=`、`<`、`>=`、`>`、`!=`、`in`、`not in` 或 `regex`。
  type: string
attribute:
  required: false
  description: 用于替代状态的实体属性。
  type: string
{% endconfiguration %}

#### 示例

显示所有在家或在工作的人。

```yaml
type: entity-filter
entities:
  - device_tracker.demo_paulus
  - device_tracker.demo_anne_therese
  - device_tracker.demo_home_boy
state_filter:
  - operator: "=="
    value: home
  - operator: "=="
    value: work
```

您还可以为单个实体指定筛选器。

```yaml
type: entity-filter
state_filter:
  - "on"
  - operator: ">"
    value: 90
entities:
  - sensor.water_leak
  - sensor.outside_temp
  - entity: sensor.humidity_and_temp
    state_filter:
      - operator: ">"
        value: 50
        attribute: humidity
```

您还可以对实体属性使用正则表达式筛选器。下面的示例查找长度为 1 位数字且数值在 0–7 之间的表达式。这将在实体筛选徽章中显示今天或未来 7 天内发生的节假日作为实体。

```yaml
type: entity-filter
state_filter:
  - operator: regex
    value: "^([0-7]{1})$"
    attribute: eta
entities:
  - entity: sensor.upcoming_ical_holidays_0
  - entity: sensor.upcoming_ical_holidays_1
  - entity: sensor.upcoming_ical_holidays_2
  - entity: sensor.upcoming_ical_holidays_3
  - entity: sensor.upcoming_ical_holidays_4
```
