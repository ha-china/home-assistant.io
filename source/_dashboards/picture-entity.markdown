---
type: card
title: 实体图片卡片
sidebar_label: 实体图片
description: 实体图片卡片以图片的形式显示实体。除了显示来自 URL 的图片外，它还可以显示摄像头（camera）实体的画面。
related:
  - docs: /dashboards/actions/
    title: 卡片动作
  - docs: /integrations/frontend/
    title: 主题
  - docs: /dashboards/cards/
    title: 仪表盘卡片
  - docs: /dashboards/naming/
    title: 实体和卡片命名
---

实体图片卡片以图片的形式显示实体。除了显示来自 URL 的图片外，它还可以显示 `camera` 实体的画面。

<p class='img'>
  <img src='/home-assistant/images/dashboards/picture_entity.gif' alt='实体图片卡片'>
  背景会根据实体状态而变化。
</p>

{% include dashboard/add_picture_to_card.md %}

## YAML 配置

当您使用 YAML 模式，或者只是更喜欢在 UI 的代码编辑器中使用 YAML 时，可以使用以下 YAML 选项。

{% configuration %}
type:
  required: true
  description: "`picture-entity`"
  type: string
entity:
  required: true
  description: "要显示的实体。摄像头、图像和人员实体默认以图片形式显示。"
  type: string
show_entity_picture:
  required: false
  description: "使用实体的 `entity_picture` 属性作为图片。"
  type: boolean
  default: false
camera_image:
  required: false
  description: "要使用的摄像头 `entity_id`。（如果 `entity` 已经是摄像头实体，则不需要）。"
  type: string
camera_view:
  required: false
  description: '"live" 将在启用 `stream` 时显示实时画面。'
  default: auto
  type: string
image:
  required: false
  description: 图片的 URL。要使用本地托管的图片，请参阅[托管](/home-assistant/integrations/http#hosting-files)，或使用 `media-source://` URL 来显示媒体内容。
  type: string
state_image:
  required: false
  description: "将实体状态映射到图片（`state: image URL`，请查看下面的示例）。"
  type: map
state_filter:
  required: false
  description: '[基于状态的 CSS 滤镜](#how-to-use-state_filter)'
  type: map
aspect_ratio:
  required: false
  description: '强制图片的高度为宽度的比例。有效格式：高度百分比值（`23%`）或使用冒号或 "x" 分隔符表示的比例（`16:9` 或 `16x9`）。对于比例，第二个元素可以省略，默认为 "1"（`1.78` 等于 `1.78:1`）。'
  type: string
fit_mode:
  required: false
  description: '定义图片拉伸/裁剪以适应卡片区域的方式。`cover`：图片保持其宽高比并填满给定尺寸，图片将被裁剪以适应。`contain`：图片保持其宽高比，但会调整大小以适应给定尺寸。`fill`：图片被调整大小以填满给定尺寸，如有必要，图片将被拉伸或压缩以适应。'
  type: string
  default: cover
name:
  required: false
  description: 覆盖实体的默认名称。可以是字符串，也可以是名称配置对象。请参阅[实体和卡片命名](/home-assistant/dashboards/naming/)。
  type: [string, map, list]
show_name:
  required: false
  description: 在页脚显示名称。
  type: boolean
  default: true
show_state:
  required: false
  description: 在页脚显示状态。
  type: boolean
  default: true
theme:
  required: false
  description: 使用任何已加载的主题覆盖此卡片使用的主题。有关主题的更多信息，请参阅[前端文档](/home-assistant/integrations/frontend/)。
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

### 如何使用 state_filter

指定不同的 [CSS 滤镜](https://developer.mozilla.org/en-US/docs/Web/CSS/filter)

```yaml
state_filter:
  "on": brightness(110%) saturate(1.2)
  "off": brightness(50%) hue-rotate(45deg)
```

### 示例

基本示例：

```yaml
type: picture-entity
entity: light.bed_light
image: /local/bed_light.png
```

使用实体的 `entity_picture` 属性来显示实体提供的图片，例如显示组件徽标的更新实体：

```yaml
type: picture-entity
entity: update.home_assistant_core_update
show_entity_picture: true
show_state: true
show_name: true
```

为每个状态显示不同的图片（支持本地、网络或 `media-source://` URL）：

```yaml
type: picture-entity
entity: light.bed_light
state_image:
  "on": /local/bed_light_on.png
  "off": https://demo.home-assistant.io/stub_config/bedroom.png
  "unavailable": media-source://image_upload/123456789
```

显示 FFmpeg 摄像头的实时画面：


```yaml
type: picture-entity
entity: camera.backdoor
camera_view: live
tap_action:
  action: perform-action
  perform_action: camera.snapshot
  data:
    entity_id: camera.backdoor
    filename: '/shared/backdoor-{{ now().strftime("%Y-%m-%d-%H%M%S") }}.jpg'
```


文件名需要是您系统中 Home Assistant 可写入的路径。您可能需要配置 `allowlist_external_dirs`（[文档](/home-assistant/integrations/homeassistant/#allowlist_external_dirs)）。
