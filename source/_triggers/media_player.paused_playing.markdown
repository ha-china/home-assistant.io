---
title: "媒体播放器暂停播放"
trigger: media_player.paused_playing
domain: media_player
description: "当一个或多个媒体播放器暂停播放时触发。"
related_triggers:
  - media_player.started_playing
  - media_player.stopped_playing
---

**媒体播放器暂停播放**触发器（trigger）在媒体播放器暂停播放时触发。当你希望 Home Assistant 在播放暂停期间做出反应，而不必等到播放完全停止时，可以使用它。

使用**媒体播放器暂停播放**可以在某些内容被暂停一段时间后调亮灯光、降低背景噪音，或发送提醒。

{% include triggers/ui_header.md %}

要在自动化（automation）中使用**媒体播放器暂停播放**：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择要监控的对象。在**按目标**下（参见[目标](#targets)），选择要关注的媒体播放器。你也可以选择一个区域（area）、楼层、设备（device）或标签。
5. 在该目标显示的触发器中，选择**媒体播放器暂停播放**。
6. 在**触发条件**下（参见[行为](#behavior-with-multiple-targets)），选择多个目标媒体播放器的触发方式。默认为**每个**。
7. 在**至少持续**下，输入播放必须保持暂停多长时间后触发器才触发。默认为 `0`。
8. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Trigger when:
  description: |
    当目标为多个媒体播放器时，控制触发器的触发方式：

    - **每个**：任何一个目标媒体播放器暂停时都会触发（默认）。
    - **第一个**：第一个目标媒体播放器暂停时触发。
    - **全部**：所有目标媒体播放器都暂停时触发。
  required: false
For at least:
  description: 播放必须保持暂停多长时间后触发器才触发。默认为 `0`（立即触发）。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `media_player.paused_playing`。一个基本示例如下：

{% example %}
trigger: |
  trigger: media_player.paused_playing
  target:
    entity_id: media_player.living_room_tv
{% endexample %}

当客厅电视上的播放暂停时，此触发器会触发。

要等待播放保持暂停 15 分钟后才触发：

{% example %}
trigger: |
  trigger: media_player.paused_playing
  target:
    entity_id: media_player.kitchen_speaker
  options:
    for: "00:15:00"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
behavior:
  description: |
    当目标为多个媒体播放器时，控制触发器的触发方式：

    - `each`（默认）：任何一个目标媒体播放器暂停时都会触发。
    - `first`：第一个目标媒体播放器暂停时触发。
    - `all`：所有目标媒体播放器都暂停时触发。
  required: false
  type: string
  default: each
for:
  description: 播放必须保持暂停多长时间后触发器才触发。接受 `HH:MM:SS` 格式的时长字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 了解更多

- 此触发器针对暂停状态触发。如果播放完全停止，请改用[媒体播放器停止播放](/home-assistant/triggers/media_player.stopped_playing/)。
- 处于 `unavailable` 或 `unknown` 状态的媒体播放器，在重新报告受支持的播放状态之前，不会被视为已暂停。
- 如果你希望在播放重新开始时做出反应，请使用[媒体播放器开始播放](/home-assistant/triggers/media_player.started_playing/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：电视暂停时调亮灯光

当客厅电视暂停时，调亮房间灯光，方便走动。

- **触发器**：媒体播放器暂停播放
  - **目标**：客厅电视
- **动作**：打开灯
  - **目标**：客厅灯

{% details "播放暂停时调亮房间灯光的 YAML 示例" %}

{% example %}
automation: |
  alias: "Raise the lights when the TV is paused"
  triggers:
    - trigger: media_player.paused_playing
      target:
        entity_id: media_player.living_room_tv
  actions:
    - action: light.turn_on
      target:
        entity_id: light.living_room_lights
      data:
        brightness_pct: 70
{% endexample %}

{% enddetails %}

### 自动化：15 分钟后提醒你暂停的音频

如果厨房音箱保持暂停 15 分钟，则发送提醒，以便你决定是否继续播放。

- **触发器**：媒体播放器暂停播放
  - **目标**：厨房音箱
  - **至少持续**：00:15:00
- **动作**：发送通知消息
  - **目标**：My Device (`notify.my_device`)

{% details "暂停音频提醒的 YAML 示例" %}

{% example %}
automation: |
  alias: "Remind me about paused kitchen audio"
  triggers:
    - trigger: media_player.paused_playing
      target:
        entity_id: media_player.kitchen_speaker
      options:
        for: "00:15:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          Kitchen audio has been paused for 15 minutes.
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
