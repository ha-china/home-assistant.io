---
title: "媒体播放器开始播放"
trigger: media_player.started_playing
domain: media_player
description: "当一个或多个媒体播放器开始播放时触发。"
related_triggers:
  - media_player.paused_playing
  - media_player.stopped_playing
---

**媒体播放器开始播放**触发器在媒体播放器开始播放时触发。当您希望 Home Assistant 在音乐、视频或广播一开始播放时就做出反应时，可以使用它。

使用**媒体播放器开始播放**来调暗灯光、关闭百叶窗，或启动另一个应在音频或视频播放期间运行的设备。

{% include triggers/ui_header.md %}

要在自动化中使用**媒体播放器开始播放**：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择您要监控的对象。在**按目标**下（参见[目标](#targets)），选择您要关注的媒体播放器。您也可以选择区域、楼层、设备或标签。
5. 从该目标显示的触发器中，选择**媒体播放器开始播放**。
6. 在**触发条件**下（参见[行为](#behavior-with-multiple-targets)），选择多个目标媒体播放器应如何表现。默认为**每个**。
7. 在**至少持续**下，输入触发器触发前播放必须持续的时长。默认为 `0`。
8. 选择**保存**。

### 界面中的选项

{% options_ui %}
Trigger when:
  description: |
    当目标为多个媒体播放器时，控制触发器如何触发：

    - **每个**：任何目标媒体播放器开始播放时都会触发（默认）。
    - **第一个**：当第一个目标媒体播放器开始播放时触发。
    - **全部**：当所有目标媒体播放器都开始播放时触发。
  required: false
For at least:
  description: 触发器触发前播放必须持续的时长。默认为 `0`（立即触发）。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `media_player.started_playing`。基本示例如下：

{% example %}
trigger: |
  trigger: media_player.started_playing
  target:
    entity_id: media_player.living_room_tv
{% endexample %}

当客厅电视开始播放时触发。

要等待所有目标音箱都播放了 30 秒：

{% example %}
trigger: |
  trigger: media_player.started_playing
  target:
    area_id: downstairs
  options:
    behavior: all
    for: "00:00:30"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
behavior:
  description: |
    当目标为多个媒体播放器时，控制触发器如何触发：

    - `each`（默认）：任何目标媒体播放器开始播放时都会触发。
    - `first`：当第一个目标媒体播放器开始播放时触发。
    - `all`：当所有目标媒体播放器都开始播放时触发。
  required: false
  type: string
  default: each
for:
  description: 触发器触发前播放必须持续的时长。接受 `HH:MM:SS` 格式的时长字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 背景知识

- 此触发器在播放开始时触发。如果您只想在音量变化后做出反应，请改用[媒体播放器音量变化](/home-assistant/triggers/media_player.volume_changed/)。
- 处于 `unavailable` 或 `unknown` 状态的媒体播放器，在其重新报告支持的播放状态之前，不会被视为正在播放。
- 如果您想在播放暂停时做出反应，请使用[媒体播放器暂停播放](/home-assistant/triggers/media_player.paused_playing/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：电视开始播放时调暗房间灯光

当客厅电视开始播放电影时，调暗灯光以获得更舒适的观看体验。

- **触发器**：媒体播放器开始播放
  - **目标**：客厅电视
- **动作**：打开灯
  - **目标**：客厅灯

{% details "电视开始播放时调暗房间灯光的 YAML 示例" %}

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

### 自动化：影音室开始播放音频时关闭百叶窗

当影音室媒体播放器在下午开始播放时，关闭百叶窗以减少眩光。

- **触发器**：媒体播放器开始播放
  - **目标**：影音室媒体播放器
- **动作**：关闭遮罩
  - **目标**：影音室百叶窗

{% details "播放开始时关闭百叶窗的 YAML 示例" %}

{% example %}
automation: |
  alias: "Close the den blinds when playback starts"
  triggers:
    - trigger: media_player.started_playing
      target:
        entity_id: media_player.den_receiver
  actions:
    - action: cover.close_cover
      target:
        entity_id: cover.den_blinds
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
