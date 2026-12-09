---
title: "媒体播放器音量变化"
trigger: media_player.volume_changed
domain: media_player
description: "当一个或多个媒体播放器的音量发生变化时触发。"
related_triggers:
  - media_player.volume_crossed_threshold
  - media_player.started_playing
---

**媒体播放器音量变化**（Media player volume changed）触发器在媒体播放器的音量发生变化且新值符合你设置的条件规则时触发。当你想要对新的音量级别做出反应，而不仅仅是播放开始或停止时，可以使用它。

使用**媒体播放器音量变化**可以在音量过高时调节灯光、在音量过低时发送通知，或对任何变化做出反应以进行日志记录和其他例行操作。

{% include triggers/ui_header.md %}

要在自动化中使用**媒体播放器音量变化**：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择要监控的对象。在**按目标**下（参见[目标](#targets)），选择你想要关注的媒体播放器。你也可以选择一个区域、楼层、设备或标签。
5. 从该目标显示的触发器中，选择**媒体播放器音量变化**。
6. 在**条件**下，设置何种音量变化应触发该触发器：
   - 选择**任意变化**以在任何音量变化时触发。
   - 选择**高于**或**低于**以在新音量高于或低于某个阈值时触发。
   - 选择**在范围内**或**在范围外**以在新音量落在范围内或范围外时触发。
   - 对于每个选项，你可以输入 0 到 100 之间的固定百分比，或使用以 `%` 为单位的 `input_number`、`number` 或 `sensor` 实体。
7. 选择**保存**。

### UI 中的选项

{% options_ui %}
Threshold:
  description: |
    控制哪些音量变化会触发该触发器：

    - **任意变化**：在任何音量变化时触发。
    - **高于**或**低于**（不含边界）：仅在新音量严格高于或低于阈值时触发。
    - **在范围内**（含边界）：在新音量介于下限和上限之间，或等于其中之一时触发。
    - **在范围外**（不含边界）：在新音量超出任一边界时触发。

    使用 0 到 100 之间的固定百分比，或使用以 `%` 为单位的 `input_number`、`number` 或 `sensor` 实体。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器被称为 `media_player.volume_changed`。一个基本示例如下：

{% example %}
trigger: |
  trigger: media_player.volume_changed
  target:
    entity_id: media_player.living_room_receiver
  options:
    threshold:
      type: above
      value:
        number: 60
{% endexample %}

当接收器的音量变化到高于 60% 的值时触发。

要使用你单独创建的 {% term helper %} 作为动态阈值：

{% example %}
trigger: |
  trigger: media_player.volume_changed
  target:
    entity_id: media_player.living_room_receiver
  options:
    threshold:
      type: above
      value:
        entity: input_number.media_volume_limit
{% endexample %}

### YAML 中的选项

{% options_yaml %}
threshold:
  description: |
    定义哪些音量变化会触发该触发器的映射：

    - `type: any`：在任何音量变化时触发。
    - `type: above`（不含边界）：在新音量严格高于 `value` 时触发。
    - `type: below`（不含边界）：在新音量严格低于 `value` 时触发。
    - `type: between`（含边界）：在新音量介于 `value_min` 和 `value_max` 之间，或等于其中之一时触发。
    - `type: outside`（不含边界）：在新音量低于 `value_min` 或高于 `value_max` 时触发。

    对于固定阈值，使用 `number` 并指定 0 到 100 之间的百分比。对于动态阈值，使用 `entity` 并指定一个以 `%` 为单位的 `input_number`、`number` 或 `sensor` 实体。
  required: true
  type: map
{% endoptions_yaml %}

{% include triggers/targets.md %}

## 背景知识

- 此触发器在新音量符合条件规则时触发。如果你只想在音量跨越某个级别时做出反应，请使用[媒体播放器音量跨越阈值](/home-assistant/triggers/media_player.volume_crossed_threshold/)。
- 阈值辅助元素（helper）实体必须以 `%` 为单位。如果你想从 UI 中调整限制，请先单独创建一个 {% term helper %}。
- 处于 `unavailable` 或 `unknown` 状态的媒体播放器在重新报告受支持的状态之前，不会提供可用的音量值。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：电影音量过高时调暗灯光

当接收器音量变化到高于 60% 时，将房间调暗一些。

- **触发器**：媒体播放器音量变化
  - **目标**：客厅接收器
  - **条件**：高于 60%
- **动作**：打开灯
  - **目标**：客厅灯

{% details "音量过高时调暗灯光的 YAML 示例" %}

{% example %}
automation: |
  alias: "Dim the lights when volume goes high"
  triggers:
    - trigger: media_player.volume_changed
      target:
        entity_id: media_player.living_room_receiver
      options:
        threshold:
          type: above
          value:
            number: 60
  actions:
    - action: light.turn_on
      target:
        entity_id: light.living_room_lights
      data:
        brightness_pct: 20
{% endexample %}

{% enddetails %}

### 自动化：音乐音量过低时提醒你

当厨房音箱音量变化到低于 15% 时，发送通知，让你知道为什么声音变小了。

- **触发器**：媒体播放器音量变化
  - **目标**：厨房音箱
  - **条件**：低于 15%
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "低音量提醒的 YAML 示例" %}

{% example %}
automation: |
  alias: "Remind me when the kitchen speaker volume is low"
  triggers:
    - trigger: media_player.volume_changed
      target:
        entity_id: media_player.kitchen_speaker
      options:
        threshold:
          type: below
          value:
            number: 15
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          The kitchen speaker volume is below 15%.
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
