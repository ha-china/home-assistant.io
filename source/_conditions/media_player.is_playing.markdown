---
title: "媒体播放器正在播放"
condition: media_player.is_playing
domain: media_player
description: "测试一个或多个媒体播放器是否正在播放。"
related_conditions:
  - media_player.is_not_playing
  - media_player.is_paused
---

当所选媒体播放器正在主动播放媒体时，**媒体播放器正在播放**条件通过。当自动化应仅在音频或视频正在播放时继续执行时，可使用此条件。

使用**媒体播放器正在播放**可以仅在节目播放时发送提醒、为观影调整灯光，或阻止其他例程打断播放。

{% include conditions/ui_header.md %}

要在自动化中使用**媒体播放器正在播放**：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 选择要检查的内容。在**按目标**下（参见[目标](#targets)），选择要评估的媒体播放器。你也可以选择区域、楼层、设备或标签。
5. 在该目标显示的条件中，选择**媒体播放器正在播放**。
6. 在**条件通过条件**下（参见[行为](#behavior-with-multiple-targets)），选择多个目标媒体播放器应如何组合判断。默认为**任意**。
7. 在**至少持续**下，输入播放必须保持活跃多长时间条件才通过。默认为 `0`。
8. 选择**保存**。

### 界面中的选项

{% options_ui %}
Condition passes if:
  description: |
    当目标为多个媒体播放器时，控制结果如何组合：

    - **任意**：只要至少一个目标媒体播放器正在播放即通过（默认）。
    - **全部**：仅当所有目标媒体播放器都在播放时才通过。
For at least:
  description: 播放必须保持活跃多长时间条件才通过。默认为 `0`（立即通过）。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `media_player.is_playing`。基本示例如下：

{% example %}
condition: |
  condition: media_player.is_playing
  target:
    entity_id: media_player.bedroom_speaker
{% endexample %}

当卧室音箱正在播放时，此条件通过。

若要求所有目标媒体播放器保持播放状态 2 分钟：

{% example %}
condition: |
  condition: media_player.is_playing
  target:
    area_id: downstairs
  options:
    behavior: all
    for: "00:02:00"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
behavior:
  description: |
    当目标为多个媒体播放器时，控制结果如何组合：

    - `any`（界面中的**任意**，默认）：只要至少一个目标媒体播放器正在播放即通过。
    - `all`（界面中的**全部**）：仅当所有目标媒体播放器都在播放时才通过。
  required: false
  type: string
  default: any
for:
  description: 播放必须保持活跃多长时间条件才通过。接受 `HH:MM:SS` 格式的时长字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 了解更多

- 此条件检查的是正在进行的播放。如果设备已开启但处于空闲状态，条件不会通过。
{% include conditions/unavailable_targets.md entities="media players" %}
- 如果需要相反的测试，请使用[媒体播放器未在播放](/home-assistant/conditions/media_player.is_not_playing/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：如果卧室音箱仍在播放，则发送就寝提醒

在就寝时间，仅当卧室音箱仍在播放时发送通知。

- **触发器**：时间：23:00
- **条件**：媒体播放器正在播放
  - **目标**：卧室音箱
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "YAML example for a bedtime playback reminder" %}

{% example %}
automation: |
  alias: "Remind me when bedroom audio is still playing at bedtime"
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

### 自动化：仅当房间内所有媒体播放器都在播放时才调暗灯光

当观影场景启动时，仅当媒体室中所有目标媒体播放器都已在播放时才调暗房间灯光。

- **触发器**：状态改变
  - **实体**：观影场景按钮辅助元素
- **条件**：媒体播放器正在播放
  - **目标**：媒体室
  - **条件通过条件**：全部
- **动作**：打开灯
  - **目标**：媒体室灯光

{% details "YAML example for dimming the room only when playback is active" %}

{% example %}
automation: |
  alias: "Dim the room only when all media room players are playing"
  triggers:
    - trigger: state
      entity_id: input_button.movie_scene
  conditions:
    - condition: media_player.is_playing
      target:
        area_id: media_room
      options:
        behavior: all
  actions:
    - action: light.turn_on
      target:
        entity_id: light.media_room_lights
      data:
        brightness_pct: 20
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
