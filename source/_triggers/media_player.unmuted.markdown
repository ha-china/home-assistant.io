---
title: "媒体播放器取消静音"
trigger: media_player.unmuted
domain: media_player
description: "当一个或多个媒体播放器取消静音时触发。"
related_triggers:
  - media_player.muted
  - media_player.started_playing
---

当媒体播放器停止静音时，**媒体播放器取消静音**（Media player unmuted）触发器会被触发。当你希望 Home Assistant 在声音恢复可用时立即做出反应，可以使用它。

使用**媒体播放器取消静音**来恢复灯光、继续依赖音频的日常流程，或在共享媒体播放器准备好再次播放声音时发送通知。

{% include triggers/ui_header.md %}

要在自动化中使用**媒体播放器取消静音**：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择要监控的对象。在**按目标**下（参见[目标](#targets)），选择要关注的媒体播放器。你也可以选择区域、楼层、设备或标签。
5. 在该目标显示的触发器中，选择**媒体播放器取消静音**。
6. 在**触发条件**下（参见[行为](#behavior-with-multiple-targets)），选择多个目标媒体播放器应如何表现。默认为**每个**。
7. 在**至少持续**下，输入触发器触发前媒体播放器必须保持取消静音的时长。默认为 `0`。
8. 选择**保存**。

### 界面中的选项

{% options_ui %}
Trigger when:
  description: |
    当目标为多个媒体播放器时，控制触发器如何触发：

    - **每个**：任意一个目标媒体播放器取消静音时都会触发（默认）。
    - **第一个**：第一个目标媒体播放器取消静音时触发。
    - **全部**：所有目标媒体播放器都取消静音时触发。
  required: false
For at least:
  description: 触发器触发前媒体播放器必须保持取消静音的时长。默认为 `0`（立即触发）。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `media_player.unmuted`。一个基本示例如下：

{% example %}
trigger: |
  trigger: media_player.unmuted
  target:
    entity_id: media_player.office_speaker
{% endexample %}

当办公室音箱取消静音时触发。

要等待所有目标媒体播放器保持取消静音 1 分钟后才触发：

{% example %}
trigger: |
  trigger: media_player.unmuted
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
    当目标为多个媒体播放器时，控制触发器如何触发：

    - `each`（默认）：任意一个目标媒体播放器取消静音时都会触发。
    - `first`：第一个目标媒体播放器取消静音时触发。
    - `all`：所有目标媒体播放器都取消静音时触发。
  required: false
  type: string
  default: each
for:
  description: 触发器触发前媒体播放器必须保持取消静音的时长。接受 `HH:MM:SS` 格式的时长字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 了解更多

- 此触发器在媒体播放器报告其不再静音时生效。
- 处于 `unavailable` 或 `unknown` 状态的媒体播放器，在重新报告受支持的状态之前，不会被视为已取消静音。
- 如果你想在声音被静音时做出反应，请使用[媒体播放器静音](/home-assistant/triggers/media_player.muted/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：声音恢复时关闭状态灯

当办公室音箱取消静音时，关闭显示静音状态的桌面灯。

- **触发器**：媒体播放器取消静音
  - **目标**：办公室音箱
- **动作**：关闭灯
  - **目标**：桌面灯

{% details "YAML example for clearing a mute status light" %}

{% example %}
automation: |
  alias: "Turn off the mute status light"
  triggers:
    - trigger: media_player.unmuted
      target:
        entity_id: media_player.office_speaker
  actions:
    - action: light.turn_off
      target:
        entity_id: light.office_desk
{% endexample %}

{% enddetails %}

### 自动化：电视不再静音时恢复风扇

当客厅电视再次取消静音时，重新打开风扇插座。

- **触发器**：媒体播放器取消静音
  - **目标**：客厅电视
- **动作**：打开开关
  - **目标**：风扇插座

{% details "YAML example for restoring a fan when sound returns" %}

{% example %}
automation: |
  alias: "Turn the fan back on when the TV is unmuted"
  triggers:
    - trigger: media_player.unmuted
      target:
        entity_id: media_player.living_room_tv
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.fan_plug
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
