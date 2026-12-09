---
type: card
title: "媒体控制卡片"
sidebar_label: 媒体控制
description: "媒体控制卡片用于在界面上显示媒体播放器实体，并提供易于使用的控制功能。"
related:
  - docs: /integrations/frontend/
    title: 主题
  - docs: /dashboards/cards/
    title: 仪表盘卡片
  - docs: /dashboards/naming/
    title: 实体和卡片命名
---

媒体控制卡片用于在界面上显示[媒体播放器](/home-assistant/integrations/#media-player)实体，并提供易于使用的控制功能。

<p class='img'>
<img src='/home-assistant/images/dashboards/mediaplayer.png' alt='媒体播放器控制卡片的截图'>
媒体控制卡片的截图。
</p>

{% include dashboard/edit_dashboard.md %}

## YAML 配置

当您使用 YAML 模式，或者只是更喜欢在 UI 的代码编辑器中使用 YAML 时，可以使用以下 YAML 选项。

{% configuration %}
type:
  required: true
  description: "`media-control`"
  type: string
entity:
  required: true
  description: "`media_player` 域的实体 ID。"
  type: string
name:
  required: false
  description: 覆盖实体的默认名称。可以是字符串，也可以是名称配置对象。请参阅[实体和卡片命名](/home-assistant/dashboards/naming/)。
  type: [string, map, list]
  default: 实体名称
theme:
  required: false
  description: 使用任何已加载的主题覆盖此卡片使用的主题。有关主题的更多信息，请参阅[前端文档](/home-assistant/integrations/frontend/)。
  type: string
{% endconfiguration %}

### 示例

基本示例：

```yaml
type: media-control
entity: media_player.lounge_room
```
