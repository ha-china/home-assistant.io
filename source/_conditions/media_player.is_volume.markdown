---
title: "媒体播放器音量"
condition: media_player.is_volume
domain: media_player
description: "测试一个或多个媒体播放器的音量。"
related_conditions:
  - media_player.is_muted
  - media_player.is_playing
---

当媒体播放器的音量符合您定义的阈值规则时，**媒体播放器音量**条件通过。当自动化（automation）只应在音量高于、低于、处于某个范围内或超出某个范围时才继续执行时，可以使用它。

使用**媒体播放器音量**来保护安静时段，只在房间已经足够吵闹时才允许执行某个例程，或者根据当前的收听音量进行分支处理。

{% include conditions/ui_header.md %}

要在自动化中使用**媒体播放器音量**：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 选择您要检查的内容。在**按目标**下（参见[目标](#targets)），选择您要评估的媒体播放器。您也可以选择区域（area）、楼层、设备或标签。
5. 在该目标显示的条件中，选择**媒体播放器音量**。
6. 在**阈值**下，设置条件应检查的音量级别或范围。
7. 在**条件通过条件**下（参见[行为](#behavior-with-multiple-targets)），选择多个目标媒体播放器应如何表现。默认为**任意**。
8. 在**至少持续**下，输入音量必须满足阈值多长时间后条件才通过。默认为 `0`。
9. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Threshold:
  description: |
    条件检查的音量级别或范围。您可以使用 0 到 100 的固定百分比，也可以使用以 `%` 为单位的 `input_number`、`number` 或 `sensor` 实体（entity）。
Condition passes if:
  description: |
    当目标为多个媒体播放器时，控制结果如何组合：

    - **任意**：只要至少一个目标媒体播放器满足阈值即通过（默认）。
    - **全部**：只有当所有目标媒体播放器都满足阈值时才通过。
For at least:
  description: 音量必须满足阈值多长时间后条件才通过。默认为 `0`（立即通过）。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `media_player.is_volume`。一个基本示例如下：

{% example %}
condition: |
  condition: media_player.is_volume
  target:
    entity_id: media_player.living_room_receiver
  options:
    threshold:
      type: below
      value:
        number: 35
{% endexample %}

当接收机音量低于 35% 时，此条件通过。

要使用您单独创建的 {% term helper %} 作为动态阈值：

{% example %}
condition: |
  condition: media_player.is_volume
  target:
    entity_id: media_player.living_room_receiver
  options:
    threshold:
      type: below
      value:
        entity: input_number.quiet_hours_volume
{% endexample %}

### YAML 中的选项

{% options_yaml %}
threshold:
  description: |
    条件检查的音量级别或范围：

    - `type: above`（不含边界）：当音量严格高于 `value` 时通过。
    - `type: below`（不含边界）：当音量严格低于 `value` 时通过。
    - `type: between`（含边界）：当音量介于 `value_min` 和 `value_max` 之间，或等于其中之一时通过。
    - `type: outside`（不含边界）：当音量低于 `value_min` 或高于 `value_max` 时通过。

    对于固定阈值，使用 `number` 并指定 0 到 100 的百分比。对于动态阈值，使用 `entity` 并指定一个以 `%` 为单位的 `input_number`、`number` 或 `sensor` 实体。
  required: true
  type: map
behavior:
  description: |
    当目标为多个媒体播放器时，控制结果如何组合：

    - `any`（用户界面中为**任意**，默认）：只要至少一个目标媒体播放器满足阈值即通过。
    - `all`（用户界面中为**全部**）：只有当所有目标媒体播放器都满足阈值时才通过。
  required: false
  type: string
  default: any
for:
  description: 音量必须满足阈值多长时间后条件才通过。接受 `HH:MM:SS` 格式的时长字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 须知

- 阈值辅助元素（helper）实体必须以 `%` 为单位。如果您想从用户界面调整限制，请先单独创建一个 {% term helper %}。
{% include conditions/unavailable_targets.md entities="media players" %}
- 如果您想在音量越过限制的那一刻做出反应，请使用[媒体播放器音量越过阈值](/home-assistant/triggers/media_player.volume_crossed_threshold/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅当接收机足够安静时才发送语音消息

当洗衣机完成时，仅当接收机音量低于 35% 时才发送语音播报。

- **触发器**：状态改变
  - **实体**：洗衣机完成传感器
  - **到**：开启
- **条件**：媒体播放器音量
  - **目标**：客厅接收机
  - **阈值**：低于 35%
- **动作**：播放媒体
  - **目标**：客厅接收机

{% details "安静时段语音播报的 YAML 示例" %}

{% example %}
automation: |
  alias: "Send a voice message only when the receiver is quiet enough"
  triggers:
    - trigger: state
      entity_id: binary_sensor.washer_finished
      to: "on"
  conditions:
    - condition: media_player.is_volume
      target:
        entity_id: media_player.living_room_receiver
      options:
        threshold:
          type: below
          value:
            number: 35
  actions:
    - action: media_player.play_media
      target:
        entity_id: media_player.living_room_receiver
      data:
        media_content_id: "media-source://tts/washer-finished"
        media_content_type: "music"
{% endexample %}

{% enddetails %}

### 自动化：仅当每个播放器都低于音量限制时才启动清扫机器人

当 Alex 离家时，仅当楼下每个目标媒体播放器的音量都低于 20% 时才启动扫地机器人。

- **触发器**：离开地理位置区域（zone）
  - **目标**：Alex
  - **地理位置区域**：家
- **条件**：媒体播放器音量
  - **目标**：楼下
  - **阈值**：低于 20%
  - **条件通过条件**：全部
- **动作**：启动吸尘器
  - **目标**：扫地机器人

{% details "启动扫地机器人前检查房间音量的 YAML 示例" %}

{% example %}
automation: |
  alias: "Start the vacuum only when every player is quiet"
  triggers:
    - trigger: zone.left
      target:
        entity_id: person.alex
      options:
        zone: zone.home
  conditions:
    - condition: media_player.is_volume
      target:
        area_id: downstairs
      options:
        threshold:
          type: below
          value:
            number: 20
        behavior: all
  actions:
    - action: vacuum.start
      target:
        entity_id: vacuum.main_floor
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
