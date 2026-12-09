---
title: "媒体播放器未静音"
condition: media_player.is_unmuted
domain: media_player
description: "测试一个或多个媒体播放器是否未静音。"
related_conditions:
  - media_player.is_muted
  - media_player.is_playing
---

当所选媒体播放器未静音时，**媒体播放器未静音**条件通过。当自动化（automation）只应在音频可用时继续运行，可以使用此条件。

使用**媒体播放器未静音**来发送语音播报、启动与音频相关的例程，或避免依赖当前已静音的扬声器。

{% include conditions/ui_header.md %}

要在自动化中使用**媒体播放器未静音**：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 选择要检查的内容。在**按目标**下（参见[目标](#targets)），选择要评估的媒体播放器。你也可以选择区域、楼层、设备或标签。
5. 在该目标显示的条件中，选择**媒体播放器未静音**。
6. 在**条件通过条件**下（参见[行为](#behavior-with-multiple-targets)），选择多个目标媒体播放器应如何表现。默认为**任意**。
7. 在**至少持续**下，输入媒体播放器必须保持未静音多长时间条件才通过。默认为 `0`。
8. 选择**保存**。

### 界面中的选项

{% options_ui %}
Condition passes if:
  description: |
    当目标为多个媒体播放器时，控制结果如何组合：

    - **任意**：如果至少一个目标媒体播放器未静音则通过（默认）。
    - **全部**：仅当所有目标媒体播放器都未静音时才通过。
For at least:
  description: 媒体播放器必须保持未静音多长时间条件才通过。默认为 `0`（立即通过）。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `media_player.is_unmuted`。一个基本示例如下：

{% example %}
condition: |
  condition: media_player.is_unmuted
  target:
    entity_id: media_player.kitchen_speaker
{% endexample %}

当厨房扬声器未静音时，此条件通过。

若要求所有目标媒体播放器保持未静音 1 分钟：

{% example %}
condition: |
  condition: media_player.is_unmuted
  target:
    area_id: downstairs
  options:
    behavior: all
    for: "00:01:00"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
behavior:
  description: |
    当目标为多个媒体播放器时，控制结果如何组合：

    - `any`（界面中的**任意**，默认）：如果至少一个目标媒体播放器未静音则通过。
    - `all`（界面中的**全部**）：仅当所有目标媒体播放器都未静音时才通过。
  required: false
  type: string
  default: any
for:
  description: 媒体播放器必须保持未静音多长时间条件才通过。接受 `HH:MM:SS` 格式的时长字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 了解更多

- 此条件依赖于媒体播放器报告其未静音。
{% include conditions/unavailable_targets.md entities="media players" %}
- 如果需要相反的测试，请使用[媒体播放器已静音](/home-assistant/conditions/media_player.is_muted/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅当厨房扬声器未静音时播报洗衣机状态

当洗衣机完成时，仅当厨房扬声器未静音时才发送语音消息。

- **触发器**：状态改变
  - **实体**：洗衣机完成传感器
  - **到**：开启
- **条件**：媒体播放器未静音
  - **目标**：厨房扬声器
- **动作**：播放媒体
  - **目标**：厨房扬声器

{% details "洗衣机语音播报的 YAML 示例" %}

{% example %}
automation: |
  alias: "Announce the washer only when the speaker is not muted"
  triggers:
    - trigger: state
      entity_id: binary_sensor.washer_finished
      to: "on"
  conditions:
    - condition: media_player.is_unmuted
      target:
        entity_id: media_player.kitchen_speaker
  actions:
    - action: media_player.play_media
      target:
        entity_id: media_player.kitchen_speaker
      data:
        media_content_id: "media-source://tts/washer-finished"
        media_content_type: "music"
{% endexample %}

{% enddetails %}

### 自动化：仅当所有房间扬声器未静音时启动晨间播放列表

在 07:00，仅当楼下所有目标扬声器未静音时才启动脚本。

- **触发器**：时间：07:00
- **条件**：媒体播放器未静音
  - **目标**：楼下
  - **条件通过条件**：全部
- **动作**：开启脚本
  - **目标**：晨间播放列表

{% details "仅在扬声器就绪时启动播放列表的 YAML 示例" %}

{% example %}
automation: |
  alias: "Start the morning playlist only when speakers are not muted"
  triggers:
    - trigger: time
      at: "07:00:00"
  conditions:
    - condition: media_player.is_unmuted
      target:
        area_id: downstairs
      options:
        behavior: all
  actions:
    - action: script.turn_on
      target:
        entity_id: script.morning_playlist
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
