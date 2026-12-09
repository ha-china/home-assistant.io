---
title: "媒体播放器音量越过阈值"
trigger: media_player.volume_crossed_threshold
domain: media_player
description: "当一个或多个媒体播放器的音量越过某个阈值时触发。"
related_triggers:
  - media_player.volume_changed
  - media_player.muted
---

**媒体播放器音量越过阈值**触发器在音量越过您定义的阈值时触发。当您关心的是越过这个动作本身（例如升高超过某个限制或降低低于某个限制），而不是每一次音量更新时，可以使用它。

使用**媒体播放器音量越过阈值**可以在收听音量过大、背景音乐变得过小，或音量进入或离开某个范围时做出响应。

{% include triggers/ui_header.md %}

要在自动化中使用**媒体播放器音量越过阈值**：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择您要监控的对象。在**按目标**下（参见[目标](#targets)），选择您要关注的媒体播放器。您也可以选择一个区域、楼层、设备或标签。
5. 在该目标显示的触发器中，选择**媒体播放器音量越过阈值**。
6. 在**阈值**下，设置必须被越过的音量级别或范围。
7. 在**触发条件**下（参见[行为](#behavior-with-multiple-targets)），选择多个目标媒体播放器应如何表现。默认为**每个**。
8. 在**至少持续**下，输入越过状态必须保持为真的时长，触发器才会触发。默认为 `0`。
9. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Threshold:
  description: |
    必须被越过的音量级别或范围。您可以使用 0 到 100 之间的固定百分比，也可以使用以 `%` 为单位的 `input_number`、`number` 或 `sensor` 实体。
Trigger when:
  description: |
    当目标为多个媒体播放器时，控制触发器的触发方式：

    - **每个**：任何目标媒体播放器越过阈值时都会触发（默认）。
    - **第一个**：当第一个目标媒体播放器越过阈值时触发。
    - **全部**：当所有目标媒体播放器都越过阈值时触发。
  required: false
For at least:
  description: 越过状态必须保持为真的时长，触发器才会触发。默认为 `0`（立即触发）。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器称为 `media_player.volume_crossed_threshold`。一个基本示例如下：

{% example %}
trigger: |
  trigger: media_player.volume_crossed_threshold
  target:
    entity_id: media_player.living_room_receiver
  options:
    threshold:
      type: above
      value:
        number: 65
{% endexample %}

当接收器音量越过 65% 以上时触发。

要使用您单独创建的 {% term helper %} 作为动态阈值：

{% example %}
trigger: |
  trigger: media_player.volume_crossed_threshold
  target:
    entity_id: media_player.living_room_receiver
  options:
    threshold:
      type: above
      value:
        entity: input_number.media_volume_limit
    for: "00:00:30"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
threshold:
  description: |
    定义哪种阈值越过会触发触发器的映射：

    - `type: above`：当音量越过 `value` 以上时触发。
    - `type: below`：当音量越过 `value` 以下时触发。
    - `type: between`（包含边界）：当音量越过进入 `value_min` 和 `value_max` 之间的范围时触发。等于任一边界的音量都在范围内。
    - `type: outside`（不包含边界）：当音量越过离开该范围，低于 `value_min` 或高于 `value_max` 时触发。等于任一边界的音量仍被视为在范围内。

    对于固定阈值，请使用 `number` 并指定 0 到 100 之间的百分比。对于动态阈值，请使用 `entity`，并指定一个以 `%` 为单位的 `input_number`、`number` 或 `sensor` 实体。
  required: true
  type: map
behavior:
  description: |
    当目标为多个媒体播放器时，控制触发器的触发方式：

    - `each`（默认）：任何目标媒体播放器越过阈值时都会触发。
    - `first`：当第一个目标媒体播放器越过阈值时触发。
    - `all`：当所有目标媒体播放器都越过阈值时触发。
  required: false
  type: string
  default: each
for:
  description: 越过状态必须保持为真的时长，触发器才会触发。接受 `HH:MM:SS` 格式的时长字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 良好须知

- 此触发器仅在音量越过阈值时触发。如果音量再次变化但未越过阈值，触发器不会触发。
- 阈值辅助元素（helper）实体必须使用 `%` 作为单位。如果您想从用户界面调整限制，请先单独创建一个 {% term helper %}。
- 处于 `unavailable` 或 `unknown` 状态的媒体播放器在重新报告受支持的状态之前，不会提供可用的音量值。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：当音量越过 65% 以上时调暗灯光

当接收器音量越过 65% 以上时，调暗房间灯光，营造影院般的场景。

- **触发器**：媒体播放器音量越过阈值
  - **目标**：客厅接收器
  - **阈值**：高于 65%
- **动作**：打开灯
  - **目标**：客厅灯光

{% details "当音量越过限制时调暗灯光的 YAML 示例" %}

{% example %}
automation: |
  alias: "Dim the lights when receiver volume crosses 65%"
  triggers:
    - trigger: media_player.volume_crossed_threshold
      target:
        entity_id: media_player.living_room_receiver
      options:
        threshold:
          type: above
          value:
            number: 65
  actions:
    - action: light.turn_on
      target:
        entity_id: light.living_room_lights
      data:
        brightness_pct: 15
{% endexample %}

{% enddetails %}

### 自动化：当育儿室音量低于 20% 时发送通知

当育儿室扬声器的音量低于 20% 时，发送通知，以便您在需要时将其调回。

- **触发器**：媒体播放器音量越过阈值
  - **目标**：育儿室扬声器
  - **阈值**：低于 20%
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "育儿室低音量通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify me when nursery audio drops below 20%"
  triggers:
    - trigger: media_player.volume_crossed_threshold
      target:
        entity_id: media_player.nursery_speaker
      options:
        threshold:
          type: below
          value:
            number: 20
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          Nursery audio dropped below 20% volume.
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
