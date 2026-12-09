---
title: "媒体播放器已静音"
condition: media_player.is_muted
domain: media_player
description: "测试一个或多个媒体播放器是否已静音。"
related_conditions:
  - media_player.is_unmuted
  - media_player.is_volume
---

当所选媒体播放器处于静音状态时，**媒体播放器已静音**条件通过。当自动化只应在声音当前被静音时继续执行，可以使用它。

使用**媒体播放器已静音**可以避免向已静音的扬声器发送语音播报，只在安静聆听时改变灯光，或在电视静音时分支到不同的动作。

{% include conditions/ui_header.md %}

要在自动化中使用**媒体播放器已静音**：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 选择要检查的内容。在**按目标**下（参见[目标](#targets)），选择要评估的媒体播放器。你也可以选择区域、楼层、设备或标签。
5. 在该目标显示的条件中，选择**媒体播放器已静音**。
6. 在**条件通过条件**下（参见[行为](#behavior-with-multiple-targets)），选择多个目标媒体播放器应如何表现。默认为**任意**。
7. 在**至少持续**下，输入媒体播放器必须保持静音多长时间条件才通过。默认为 `0`。
8. 选择**保存**。

### UI 中的选项

{% options_ui %}
Condition passes if:
  description: |
    当目标为多个媒体播放器时，控制结果如何组合：

    - **任意**：只要至少一个目标媒体播放器已静音即通过（默认）。
    - **全部**：只有当所有目标媒体播放器都已静音时才通过。
For at least:
  description: 媒体播放器必须保持静音多长时间条件才通过。默认为 `0`（立即通过）。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `media_player.is_muted`。一个基本示例如下：

{% example %}
condition: |
  condition: media_player.is_muted
  target:
    entity_id: media_player.office_speaker
{% endexample %}

当办公室扬声器已静音时，此条件通过。

要要求所有目标媒体播放器保持静音 5 分钟：

{% example %}
condition: |
  condition: media_player.is_muted
  target:
    area_id: upstairs
  options:
    behavior: all
    for: "00:05:00"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
behavior:
  description: |
    当目标为多个媒体播放器时，控制结果如何组合：

    - `any`（UI 中为**任意**，默认）：只要至少一个目标媒体播放器已静音即通过。
    - `all`（UI 中为**全部**）：只有当所有目标媒体播放器都已静音时才通过。
  required: false
  type: string
  default: any
for:
  description: 媒体播放器必须保持静音多长时间条件才通过。接受 `HH:MM:SS` 格式的时长字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 良好须知

- 此条件依赖于媒体播放器报告其静音状态。
{% include conditions/unavailable_targets.md entities="media players" %}
- 如果你想要相反的测试，请使用[媒体播放器未静音](/home-assistant/conditions/media_player.is_unmuted/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅在电视静音时发送文本提醒

当门铃响起时，仅当客厅电视已静音时才发送移动通知。

- **触发器**：状态改变
  - **实体**：前门门铃传感器
  - **到**：On
- **条件**：媒体播放器已静音
  - **目标**：客厅电视
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "YAML example for a notification that checks whether the TV is muted" %}

{% example %}
automation: |
  alias: "Notify me when the doorbell rings and the TV is muted"
  triggers:
    - trigger: state
      entity_id: binary_sensor.front_doorbell
      to: "on"
  conditions:
    - condition: media_player.is_muted
      target:
        entity_id: media_player.living_room_tv
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          Someone is at the front door.
{% endexample %}

{% enddetails %}

### 自动化：仅当所有卧室扬声器都静音时设置安静场景

在就寝时间，仅当所有卧室扬声器都已静音时才关闭阅读灯。

- **触发器**：时间：22:30
- **条件**：媒体播放器已静音
  - **目标**：卧室区域
  - **条件通过条件**：全部
- **动作**：关闭灯
  - **目标**：阅读灯

{% details "YAML example for a quiet bedtime scene" %}

{% example %}
automation: |
  alias: "Turn off the reading light when all bedroom speakers are muted"
  triggers:
    - trigger: time
      at: "22:30:00"
  conditions:
    - condition: media_player.is_muted
      target:
        area_id: bedroom
      options:
        behavior: all
  actions:
    - action: light.turn_off
      target:
        entity_id: light.reading_light
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
