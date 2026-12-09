---
title: "媒体播放器静音"
trigger: media_player.muted
domain: media_player
description: "当一个或多个媒体播放器被静音时触发。"
related_triggers:
  - media_player.unmuted
  - media_player.volume_changed
---

**媒体播放器静音**触发器（trigger）在媒体播放器被静音时触发。当您希望 Home Assistant 在有人将电视、音箱或接收器静音时做出反应，可以使用它。

使用**媒体播放器静音**可以在安静聆听时调整附近的灯光、暂停另一个依赖音频的例程，或在共享媒体播放器被静音时发送通知。

{% include triggers/ui_header.md %}

要在自动化（automation）中使用**媒体播放器静音**：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择您要监控的对象。在**按目标**下（参见[目标](#targets)），选择您要关注的媒体播放器。您也可以选择区域（area）、楼层、设备（device）或标签。
5. 从该目标显示的触发器中，选择**媒体播放器静音**。
6. 在**触发条件**下（参见[行为](#behavior-with-multiple-targets)），选择多个目标媒体播放器应如何表现。默认为**每个**。
7. 在**至少持续**下，输入媒体播放器必须保持静音多长时间后触发器才会触发。默认为 `0`。
8. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Trigger when:
  description: |
    当目标为多个媒体播放器时，控制触发器如何触发：

    - **每个**：每当任一目标媒体播放器被静音时触发（默认）。
    - **第一个**：当第一个目标媒体播放器被静音时触发。
    - **全部**：当所有目标媒体播放器都被静音时触发。
  required: false
For at least:
  description: 媒体播放器必须保持静音多长时间后触发器才会触发。默认为 `0`（立即触发）。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器称为 `media_player.muted`。一个基本示例如下：

{% example %}
trigger: |
  trigger: media_player.muted
  target:
    entity_id: media_player.office_speaker
{% endexample %}

当办公室音箱被静音时触发。

要等待所有目标媒体播放器保持静音 2 分钟后才触发：

{% example %}
trigger: |
  trigger: media_player.muted
  target:
    area_id: living_room
  options:
    behavior: all
    for: "00:02:00"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
behavior:
  description: |
    当目标为多个媒体播放器时，控制触发器如何触发：

    - `each`（默认）：每当任一目标媒体播放器被静音时触发。
    - `first`：当第一个目标媒体播放器被静音时触发。
    - `all`：当所有目标媒体播放器都被静音时触发。
  required: false
  type: string
  default: each
for:
  description: 媒体播放器必须保持静音多长时间后触发器才会触发。接受 `HH:MM:SS` 格式的时长字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 背景知识

- 此触发器在媒体播放器报告其已静音时生效。如果集成（integration）不公开静音状态变化，此触发器将不会触发。
- 处于 `unavailable` 或 `unknown` 状态的媒体播放器在重新报告受支持的状态之前，不会被计为已静音。
- 如果您想在声音恢复时做出反应，请使用[媒体播放器取消静音](/home-assistant/triggers/media_player.unmuted/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：音箱静音时打开状态灯

当办公室音箱在通话期间被静音时，打开书桌灯，让房间仍有视觉提示。

- **触发器**：媒体播放器静音
  - **目标**：办公室音箱
- **动作**：打开灯
  - **目标**：书桌灯

{% details "静音状态灯的 YAML 示例" %}

{% example %}
automation: |
  alias: "Show a mute status light"
  triggers:
    - trigger: media_player.muted
      target:
        entity_id: media_player.office_speaker
  actions:
    - action: light.turn_on
      target:
        entity_id: light.office_desk
      data:
        color_name: "red"
        brightness_pct: 50
{% endexample %}

{% enddetails %}

### 自动化：电视静音一段时间后暂停风扇例程

如果客厅电视保持静音 10 分钟，则关闭嘈杂的风扇，让房间保持安静。

- **触发器**：媒体播放器静音
  - **目标**：客厅电视
  - **至少持续**：00:10:00
- **动作**：关闭开关
  - **目标**：风扇插座

{% details "电视静音后关闭风扇的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn off the fan when the TV stays muted"
  triggers:
    - trigger: media_player.muted
      target:
        entity_id: media_player.living_room_tv
      options:
        for: "00:10:00"
  actions:
    - action: switch.turn_off
      target:
        entity_id: switch.fan_plug
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
