---
type: card
title: "图片元素卡片"
sidebar_label: 图片元素
description: "图片元素卡片是最通用的卡片类型之一。此类卡片允许你基于坐标在图片上放置图标、文本甚至按钮！"
related:
  - docs: /dashboards/actions/
    title: 卡片动作
  - docs: /integrations/frontend/
    title: 主题
  - docs: /dashboards/cards/
    title: 仪表盘卡片
---

图片元素卡片是最通用的卡片类型之一。

<p class='img'>
  <img src='/home-assistant/images/dashboards/picture_elements.gif' alt='一个由图片元素驱动的可交互平面图'>
  一个由图片元素驱动的可交互平面图。
</p>

此类卡片允许你基于坐标在图片上放置图标、文本甚至按钮。想象一下平面图，想象一下没有限制的[图片概览](/home-assistant/dashboards/picture-glance/)！

{% include dashboard/edit_dashboard.md %}

## 在卡片编辑器中定位元素

在卡片配置对话框的预览中，你可以直接在图片上移动元素，而无需输入它们的位置：

- 要打开某个元素的设置，请选中它。选中的元素会显示轮廓。
- 要移动元素，请拖动它。覆盖图片一半以上面积的元素（例如平面图叠加层）只能先选中才能拖动。这样可以避免意外移动它们。
- 要将选中的元素移动到特定位置，请在图片上点选该位置。

移动时，元素的中心点会保持在图片上。**样式**中的位置会以百分比更新，并四舍五入到一位小数：

- 如果元素使用 `right` 或 `bottom` 从图片的右侧或底部边缘定位，则会更新这些值。这在从右到左书写的语言的仪表盘中很常见。
- 否则，会更新 `left` 和 `top` 值。新元素也使用 `left` 和 `top`。

如果元素的样式符合以下情况，则无法在预览中移动它：

- 同时设置了 `left` 和 `right`，或同时设置了 `top` 和 `bottom`
- 使用了 `inset`
- 其 `left`、`right`、`top` 或 `bottom` 值不是百分比，例如 `20px` 或 `calc()` 值
- 使用了 `absolute` 以外的 `position`

其他样式属性，例如 `font-size: 20px` 或 `color`，不会影响你移动元素。

你同样无法在预览中移动[条件元素](#conditional-element)。要移动其中的元素，请在 YAML 中修改它们的样式。

## YAML 配置

当你使用 YAML 模式，或只是喜欢在 UI 的代码编辑器中使用 YAML 时，可以使用以下 YAML 选项。

{% configuration %}
type:
  required: true
  description: "`picture-elements`"
  type: string
image:
  required: true
  description: 图片的 URL。<br/>要使用本地托管的图片，请参阅[托管](/home-assistant/integrations/http#hosting-files)，或对媒体内容使用 `media-source://` URL。
  type: string
image_entity:
  required: false
  description: 要显示的图像或人员实体。
  type: string
camera_image:
  required: false
  description: 一个摄像头实体。
  type: string
camera_view:
  required: false
  description: '"live" 将在启用 `stream` 时显示实时视图。'
  default: auto
  type: string
elements:
  required: true
  description: 元素列表。
  type: list
title:
  required: false
  description: 卡片标题。
  type: string
state_filter:
  required: false
  description: '[基于状态的 CSS 滤镜](#how-to-use-state_filter)'
  type: map
theme:
  required: false
  description: 使用任意已加载的主题覆盖此卡片所用的主题。有关主题的更多信息，请参阅[前端文档](/home-assistant/integrations/frontend/)。
  type: string
dark_mode_image:
  required: false
  description: 当深色模式启用且未设置状态图像时使用此图片。<br/>要使用本地托管的图片，请参阅[托管](/home-assistant/integrations/http#hosting-files)，或对媒体内容使用 `media-source://` URL。
  type: string
dark_mode_filter:
  required: false
  description: "当深色模式启用时使用此 CSS 滤镜。"
  type: string
{% endconfiguration %}

## 元素

元素是叠加在图片上的活动组件（图标、徽章、按钮、文本等）。

可以向图片元素卡片添加多种不同的元素类型：

- [状态徽章](#state-badge)
- [状态图标](#state-icon)
- [状态标签](#state-label)
- [执行操作按钮](#perform-action-button)
- [图标](#icon-element)
- [图像](#image-element)
- [条件](#conditional-element)
- [自定义](#custom-elements)

### 状态徽章

此元素会创建一个表示实体状态的徽章。

{% configuration %}
type:
  required: true
  description: "`state-badge`"
  type: string
entity:
  required: true
  description: 实体 ID。
  type: string
style:
  required: true
  description: '[使用 CSS 定位和设置元素样式](#how-to-use-the-style-object)。'
  type: map
  default: "position: absolute, transform: translate(-50%, -50%)"
name:
  required: false
  description: 显示在状态徽章下方的可选替代名称。如果未提供，则默认为实体名称。设置为 null 可隐藏。
  type: string
title:
  required: false
  description: 状态徽章的工具提示。如果未提供，则默认为实体名称。设置为 null 可隐藏。
  type: string
tap_action:
  required: false
  description: 点击卡片时执行的动作。请参阅[动作文档](/home-assistant/dashboards/actions/#tap-action)。
  type: map
hold_action:
  required: false
  description: 点击并按住卡片时执行的动作。请参阅[动作文档](/home-assistant/dashboards/actions/#hold-action)。
  type: map
double_tap_action:
  required: false
  description: 双击卡片时执行的动作。请参阅[动作文档](/home-assistant/dashboards/actions/#double-tap-action)。
  type: map
{% endconfiguration %}

### 状态图标

此元素使用图标来表示实体状态。

{% configuration %}
type:
  required: true
  description: "`state-icon`"
  type: string
entity:
  required: true
  description: 要使用的实体 ID。
  type: string
icon:
  required: false
  description: 覆盖图标。
  type: string
title:
  required: false
  description: 图标的工具提示。设置为 null 可隐藏。
  type: string
state_color:
  required: false
  description: 设置为 `true` 可在实体处于活动状态时为图标着色。
  type: boolean
  default: true
tap_action:
  required: false
  description: 点击卡片时执行的动作。请参阅[动作文档](/home-assistant/dashboards/actions/#tap-action)。
  type: map
hold_action:
  required: false
  description: 点击并按住卡片时执行的动作。请参阅[动作文档](/home-assistant/dashboards/actions/#hold-action)。
  type: map
double_tap_action:
  required: false
  description: 双击卡片时执行的动作。请参阅[动作文档](/home-assistant/dashboards/actions/#double-tap-action)。
  type: map
style:
  required: true
  description: '[使用 CSS 定位和设置元素样式](#how-to-use-the-style-object)。'
  type: string
  default: "position: absolute, transform: translate(-50%, -50%)"
{% endconfiguration %}

### 状态标签

此元素通过文本表示实体的状态。

{% configuration %}
type:
  required: true
  description: "`state-label`"
  type: string
entity:
  required: true
  description: 实体 ID。
  type: string
attribute:
  required: false
  description: 如果指定，将显示对应的属性，而不是实体的状态。
  type: string
prefix:
  required: false
  description: 实体状态之前的文本。
  type: string
suffix:
  required: false
  description: 实体状态之后的文本。
  type: string
title:
  required: false
  description: 标签的工具提示。设置为 null 可隐藏。
  type: string
tap_action:
  required: false
  description: 点击卡片时执行的动作。请参阅[动作文档](/home-assistant/dashboards/actions/#tap-action)。
  type: map
hold_action:
  required: false
  description: 点击并按住卡片时执行的动作。请参阅[动作文档](/home-assistant/dashboards/actions/#hold-action)。
  type: map
double_tap_action:
  required: false
  description: 双击卡片时执行的动作。请参阅[动作文档](/home-assistant/dashboards/actions/#double-tap-action)。
  type: map
style:
  required: true
  description: '[使用 CSS 定位和设置元素样式](#how-to-use-the-style-object)。'
  type: string
  default: "position: absolute, transform: translate(-50%, -50%)"
{% endconfiguration %}

### 执行操作按钮

此元素会创建一个按钮（可包含任意文本），可用于执行操作。

{% configuration %}
type:
  required: true
  description: "`action-button`"
  type: string
title:
  required: true
  description: 按钮标签。
  type: string
action:
  required: true
  description: "`light.turn_on`"
  type: string
target:
  required: false
  description: 用于该操作的目标。
  type: map
data:
  required: false
  description: 用于该操作的数据。
  type: map
style:
  required: true
  description: '[使用 CSS 定位和设置元素样式](#how-to-use-the-style-object)。'
  type: string
  default: "position: absolute, transform: translate(-50%, -50%)"
{% endconfiguration %}

### 图标元素

此元素会创建一个静态图标，它不与任何实体的状态关联。

{% configuration %}
type:
  required: true
  description: "`icon`"
  type: string
icon:
  required: true
  description: "要显示的图标，例如 `mdi:home`。"
  type: string
title:
  required: false
  description: 图标的工具提示。设置为 null 可隐藏。
  type: string
entity:
  required: false
  description: 用于更多信息/切换的实体。
  type: string
tap_action:
  required: false
  description: 点击卡片时执行的动作。请参阅[动作文档](/home-assistant/dashboards/actions/#tap-action)。
  type: map
hold_action:
  required: false
  description: 点击并按住卡片时执行的动作。请参阅[动作文档](/home-assistant/dashboards/actions/#hold-action)。
  type: map
double_tap_action:
  required: false
  description: 双击卡片时执行的动作。请参阅[动作文档](/home-assistant/dashboards/actions/#double-tap-action)。
  type: map
style:
  required: true
  description: '[使用 CSS 定位和设置元素样式](#how-to-use-the-style-object)。'
  type: string
  default: "position: absolute, transform: translate(-50%, -50%)"
{% endconfiguration %}

### 图像元素

此元素会创建一个叠加在背景图片之上的图像元素。

{% configuration %}
type:
  required: true
  description: "`image`"
  type: string
entity:
  required: false
  description: "用于 `state_image` 和 `state_filter` 的实体，同时也是动作的目标。"
  type: string
title:
  required: false
  description: 图像的工具提示。设置为 null 可隐藏。
  type: string
tap_action:
  required: false
  description: 点击卡片时执行的动作。请参阅[动作文档](/home-assistant/dashboards/actions/#tap-action)。
  type: map
hold_action:
  required: false
  description: 点击并按住卡片时执行的动作。请参阅[动作文档](/home-assistant/dashboards/actions/#hold-action)。
  type: map
double_tap_action:
  required: false
  description: 双击卡片时执行的动作。请参阅[动作文档](/home-assistant/dashboards/actions/#double-tap-action)。
  type: map
image:
  required: false
  description: 要显示的图像。<br/>要使用本地托管的图片，请参阅[托管](/home-assistant/integrations/http#hosting-files)，或对媒体内容使用 `media-source://` URL。
  type: string
camera_image:
  required: false
  description: 一个摄像头实体。
  type: string
camera_view:
  required: false
  description: '"live" 将在启用 `stream` 时显示实时视图。'
  default: auto
  type: string
state_image:
  required: false
  description: '[基于状态的图像](#how-to-use-state_image)'
  type: map
filter:
  required: false
  description: "默认值：当实体状态为 `off` 时为 `grayscale(100%)`。设置为 `none` 可移除此效果。"
  type: string
state_filter:
  required: false
  description: '[基于状态的 CSS 滤镜](#how-to-use-state_filter)'
  type: map
aspect_ratio:
  required: false
  description: '强制图像的高度为宽度的一个比例。有效格式：高度百分比值（`23%`）或用冒号或"x"分隔的比例（`16:9` 或 `16x9`）。对于比例，第二个元素可以省略，默认为"1"（`1.78` 等于 `1.78:1`）。'
  type: string
  default: "50%"
style:
  required: true
  description: '[使用 CSS 定位和设置元素样式](#how-to-use-the-style-object)。'
  type: string
  default: "position: absolute, transform: translate(-50%, -50%)"
{% endconfiguration %}

### 条件元素

与条件卡片非常相似，此元素允许你根据实体状态显示其子元素。

{% configuration %}
type:
  required: true
  description: "`conditional`"
  type: string
conditions:
  required: true
  description: 实体 ID 及其匹配状态的列表。
  type: list
  keys:
    entity:
      required: true
      description: 实体 ID。
      type: string
    state:
      required: false
      description: 实体状态等于此值。*
      type: string
    state_not:
      required: false
      description: 实体状态不等于此值。*
      type: string
elements:
  required: true
  description: 当条件满足时要显示的一个或多个[所列类型](#elements)的元素。示例见下文。
  type: list
{% endconfiguration %}

### 自定义元素

创建和引用自定义元素的过程与自定义卡片相同。
更多信息请参阅[开发者文档](https://contributors.home-assistant.io/frontend/custom-ui/card/)。

{% configuration %}
type:
  required: true
  description: '带有 `custom:` 前缀的卡片名称，例如 `custom:my-custom-card`。'
  type: string
style:
  required: true
  description: '[使用 CSS 定位和设置元素样式](#how-to-use-the-style-object)。'
  type: string
  default: "position: absolute, transform: translate(-50%, -50%)"
{% endconfiguration %}

## 关于元素属性的说明

### 如何使用 style 对象

使用 [CSS](https://developer.mozilla.org/en-US/docs/Web/CSS) 定位和设置元素样式。也可以使用更多/其他键。
请注意，大多数元素的默认样式包含 [translate](https://developer.mozilla.org/en-US/docs/Web/CSS/transform-function/translate)(-50%, -50%)，这意味着你提供的坐标将设置元素中心点的位置。使用 `transform: none` 可禁用此行为。

```yaml
style:
  # Positioning of the element
  left: 50%
  top: 50%
```

### 如何使用 state_image

根据实体的状态指定要显示的不同图像（支持本地、Web 或 `media-source://` URL）：

```yaml
state_image:
  "on": /local/bed_light_on.png
  "off": https://demo.home-assistant.io/stub_config/bedroom.png
  "unavailable": media-source://image_upload/123456789
```

### 如何使用 state_filter

指定不同的 [CSS 滤镜](https://developer.mozilla.org/en-US/docs/Web/CSS/filter)

```yaml
state_filter:
  "on": brightness(110%) saturate(1.2)
  "off": brightness(50%) hue-rotate(45deg)
```

### 如何使用点击并按住

如果指定了 `hold_action` 选项，则在点击并按住实体半秒或更长时间时执行该动作。

```yaml
tap_action:
  action: toggle
hold_action:
  action: perform-action
  perform_action: light.turn_on
  data:
    entity_id: light.bed_light
    brightness_pct: 100
```

## 示例

### 图标、标签和按钮示例

```yaml
type: picture-elements
image: /local/floorplan.png
elements:
  - type: state-icon
    tap_action:
      action: toggle
    entity: light.ceiling_lights
    style:
      top: 47%
      left: 42%
  - type: state-icon
    tap_action:
      action: toggle
    entity: light.kitchen_lights
    style:
      top: 30%
      left: 15%
  - type: state-label
    entity: sensor.outside_temperature
    style:
      top: 82%
      left: 79%
  - type: state-label
    entity: climate.kitchen
    attribute: current_temperature
    suffix: "°C"
    style:
      top: 33%
      left: 15%
  - type: action-button
    title: Turn lights off
    style:
      top: 95%
      left: 60%
    action: homeassistant.turn_off
    target:
      entity_id: light.home_lights
  - type: icon
    icon: mdi:home
    tap_action:
      action: navigate
      navigation_path: /lovelace/0
    style:
      top: 10%
      left: 10%
```

### 图像示例

```yaml
type: picture-elements
image: /local/floorplan.png
elements:
  # state_image & state_filter - toggle on click
  - type: image
    entity: light.living_room
    tap_action:
      action: toggle
    image: /local/living_room.png
    state_image:
      "off": /local/living_room_off.png
    filter: saturate(.8)
    state_filter:
      "on": brightness(120%) saturate(1.2)
    style:
      top: 25%
      left: 75%
      width: 15%
  # Camera, red border, rounded-rectangle - show more-info on click
  - type: image
    entity: camera.driveway_camera
    camera_image: camera.driveway_camera
    style:
      top: 5%
      left: 10%
      width: 10%
      border: 2px solid red
      border-radius: 10%
  # Single image, state_filter - perform action on click
  - type: image
    entity: media_player.living_room
    tap_action:
      action: perform-action
      perform_action: media_player.media_play_pause
      target:
        entity_id: media_player.living_room
    image: /local/television.jpg
    filter: brightness(5%)
    state_filter:
      playing: brightness(100%)
    style:
      top: 40%
      left: 75%
      width: 5%
```

### 条件示例

```yaml
type: picture-elements
image: /local/House.png
elements:
  # conditionally show TV off button shortcut when dad's away and daughter is home
  - type: conditional
    conditions:
      - entity: sensor.presence_daughter
        state: "home"
      - entity: sensor.presence_dad
        state: "not_home"
    elements:
      - type: state-icon
        entity: switch.tv
        tap_action:
          action: toggle
        style:
          top: 47%
          left: 42%
```
