---
title: "媒体播放器停止播放"
trigger: media_player.stopped_playing
domain: media_player
description: "当一个或多个媒体播放器停止播放时触发。"
related_triggers:
  - media_player.paused_playing
  - media_player.started_playing
---

**媒体播放器停止播放**触发器在媒体播放器上的播放停止时触发。当您希望 Home Assistant 在收听或观看结束后做出反应时，可以使用它。

使用**媒体播放器停止播放**来关闭灯光、将房间恢复到正常状态，或仅在播放完全结束后启动另一个例程。

{% include triggers/ui_header.md %}

要在自动化中使用**媒体播放器停止播放**：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择您要监控的对象。在**按目标**下（参见[目标](#targets)），选择您要关注的媒体播放器。您也可以选择区域、楼层、设备或标签。
5. 在为该目标显示的触发器中，选择**媒体播放器停止播放**。
6. 在**触发条件**下（参见[行为](#behavior-with-multiple-targets)），选择多个目标媒体播放器应如何表现。默认值为**每个**。
7. 在**至少持续**下，输入播放必须保持停止多长时间后触发器才会触发。默认值为 `0`。
8. 选择**保存**。

### UI 中的选项

{% options_ui %}
Trigger when:
  description: |
    当目标为多个媒体播放器时，控制触发器如何触发：

    - **每个**：每当任一目标媒体播放器停止播放时触发（默认）。
    - **第一个**：当第一个目标媒体播放器停止播放时触发。
    - **全部**：当所有目标媒体播放器都停止播放时触发。
  required: false
For at least:
  description: 播放必须保持停止多长时间后触发器才会触发。默认值为 `0`（立即触发）。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `media_player.stopped_playing`。一个基本示例如下：

{% example %}
trigger: |
  trigger: media_player.stopped_playing
  target:
    entity_id: media_player.living_room_tv
{% endexample %}

当客厅电视上的播放停止时，此触发器会触发。

要等待所有目标媒体播放器保持停止状态 5 分钟：

{% example %}
trigger: |
  trigger: media_player.stopped_playing
  target:
    area_id: media_room
  options:
    behavior: all
    for: "00:05:00"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
behavior:
  description: |
    当目标为多个媒体播放器时，控制触发器如何触发：

    - `each`（默认）：每当任一目标媒体播放器停止播放时触发。
    - `first`：当第一个目标媒体播放器停止播放时触发。
    - `all`：当所有目标媒体播放器都停止播放时触发。
  required: false
  type: string
  default: each
for:
  description: 播放必须保持停止多长时间后触发器才会触发。接受 `HH:MM:SS` 格式的时长字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 背景知识

- 此触发器用于播放停止的情况。如果播放只是暂停，请改用[媒体播放器暂停播放](/home-assistant/triggers/media_player.paused_playing/)。
- 处于 `unavailable` 或 `unknown` 状态的媒体播放器在重新报告支持的播放状态之前，不会被视为已停止。
- 如果您想在播放开始时立即做出反应，请使用[媒体播放器开始播放](/home-assistant/triggers/media_player.started_playing/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：电视停止时关闭背景灯

当客厅电视停止播放时，关闭其背后的背景灯。

- **触发器**：媒体播放器停止播放
  - **目标**：客厅电视
- **动作**：关闭灯
  - **目标**：电视背景灯

{% details "YAML example for turning off a bias light when playback stops" %}

{% example %}
automation: |
  alias: "Turn off the bias light when the TV stops"
  triggers:
    - trigger: media_player.stopped_playing
      target:
        entity_id: media_player.living_room_tv
  actions:
    - action: light.turn_off
      target:
        entity_id: light.tv_bias_light
{% endexample %}

{% enddetails %}

### 自动化：音乐结束后恢复恒温器

当露台音箱停止播放时，将露台气候设备恢复到更舒适的温度。

- **触发器**：媒体播放器停止播放
  - **目标**：露台音箱
- **动作**：设置恒温器目标温度
  - **目标**：露台恒温器

{% details "YAML example for restoring temperature after playback stops" %}

{% example %}
automation: |
  alias: "Restore the patio temperature when music ends"
  triggers:
    - trigger: media_player.stopped_playing
      target:
        entity_id: media_player.patio_speakers
  actions:
    - action: climate.set_temperature
      target:
        entity_id: climate.patio
      data:
        temperature: 22
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
