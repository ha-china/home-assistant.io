---
description: 在 Home Assistant 中控制和自动化您的电视、扬声器和其他媒体播放器。
ha_release: 0.7
ha_categories:
  - media_entertainment
ha_domain: media_player
related:
  - docs: /docs/configuration/customizing-entities/
    title: 自定义设备
  - docs: /dashboards/
    title: 仪表盘
  - docs: /integrations/media_source/
    title: 媒体源
---

**媒体播放器**（Media player）{% term integration %} 提供 Home Assistant 中的媒体播放器实体（entity），例如电视、扬声器和接收器。其他集成会创建这些实体，例如 [Sonos](/home-assistant/integrations/sonos/) 或 [Google Cast](/home-assistant/integrations/cast/)。您可以在仪表盘中控制媒体播放器，并在自动化中使用它们。

{% include integrations/building_block_integration.md %}

## 媒体播放器状态

媒体播放器可以具有以下状态。每一项都显示了您在 Home Assistant 界面中看到的标签，其后是 Home Assistant 存储的状态。如果您编写模板或在 YAML 中编辑自动化，请使用存储的状态。

- **关闭**（`off`）：媒体播放器已关闭，在重新打开之前不接受任何命令。
- **开启**（`on`）：媒体播放器已开启，但目前尚不清楚其状态的详细信息。
- **空闲**（`idle`）：媒体播放器已开启并接受命令，但未播放任何媒体。例如，它可能显示主屏幕。
- **播放中**（`playing`）：媒体播放器当前正在播放媒体。
- **已暂停**（`paused`）：媒体播放器已加载媒体并处于暂停状态。
- **缓冲中**（`buffering`）：媒体播放器正在准备开始播放媒体。
- **不可用**（`unavailable`）：实体当前不可用。
- **未知**（`unknown`）：状态尚不清楚。

## 从媒体浏览器播放媒体

您可以在媒体浏览器中浏览您的媒体，并在媒体播放器（如扬声器或电视）上播放。要选择媒体播放器，请打开媒体浏览器右下角的播放器列表。该列表仅显示支持浏览媒体的媒体播放器。

- 有关操作步骤，请参阅[浏览您的媒体](/home-assistant/integrations/media_source/#browsing-your-media)。
- 如果列表中缺少某个媒体播放器或其显示为灰色，请参阅[故障排除](/home-assistant/integrations/media_source/#troubleshooting)。

{% include integrations/triggers.md %}

{% include integrations/conditions.md %}

{% include integrations/actions.md %}

## 媒体播放器自动化示例

以下是一些在自动化中使用媒体播放器触发器和条件的示例。

{% include docs/paste_yaml_tip.md %}

### 自动化：电影开始时调暗房间灯光

当客厅电视开始播放时，调暗灯光，让房间适合观影。

- **触发器**：媒体播放器开始播放
  - **目标**：客厅电视
- **动作**：打开灯
  - **目标**：客厅的灯
  - **亮度**：25%

{% details "YAML example for dimming the room when a movie starts" %}

{% example %}
automation: |
  alias: "Dim the room when the TV starts playing"
  triggers:
    - trigger: media_player.started_playing
      target:
        entity_id: media_player.living_room_tv
  actions:
    - action: light.turn_on
      target:
        entity_id: light.living_room_lights
      data:
        brightness_pct: 25
{% endexample %}

{% enddetails %}

### 自动化：音频仍在播放时发送就寝提醒

在就寝时间，检查卧室扬声器是否仍在播放，如果是，则发送通知。

- **触发器**：时间：23:00
- **条件**：媒体播放器正在播放
  - **目标**：卧室扬声器
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "YAML example for a bedtime playback reminder" %}

{% example %}
automation: |
  alias: "Remind me when audio is still playing at bedtime"
  triggers:
    - trigger: time
      at: "23:00:00"
  conditions:
    - condition: media_player.is_playing
      target:
        entity_id: media_player.bedroom_speaker
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          Bedroom audio is still playing.
{% endexample %}

{% enddetails %}

## 设备类别

设备类别（device class）告诉 Home Assistant 实体是哪种类型的媒体播放器，例如电视或扬声器。Home Assistant 使用设备类别来选择图标。Google Home、Alexa 和 Apple Home 使用设备类别来决定显示哪种类型的设备。

提供媒体播放器的集成会设置设备类别。

### 自动化和模板中的设备类别

- 自动化：设备类别不会改变媒体播放器在自动化中的工作方式。
- 模板：设备类别是实体的 `device_class` 属性。请使用存储的值，例如 `tv`。例如，您可以[按设备类别查找实体](/home-assistant/docs/templating/patterns/#finding-entities-by-device-class)。

### 可用设备类别列表

没有设备类别的媒体播放器是通用媒体播放器，默认显示 {% icon "mdi:cast" %}。

每一项都显示了您在 Home Assistant 界面中看到的名称，其后是 Home Assistant 存储的设备类别。

- {% icon "mdi:television" %} **电视**（`tv`）：电视机。
- {% icon "mdi:speaker" %} **扬声器**（`speaker`）：扬声器。
- {% icon "mdi:audio-video" %} **接收器**（`receiver`）：接收音频和视频输入并将其输出到扬声器和显示器的设备。
- {% icon "mdi:projector" %} **投影仪**（`projector`）：投影仪。
