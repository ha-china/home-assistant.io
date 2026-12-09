---
title: "媒体播放器已关闭"
trigger: media_player.turned_off
domain: media_player
description: "当一个或多个媒体播放器关闭时触发。"
related_triggers:
  - media_player.turned_on
  - media_player.stopped_playing
---

**媒体播放器已关闭**触发器会在媒体播放器关闭时触发。当你希望 Home Assistant 在设备本身断电时做出反应，而不仅仅是在播放停止时做出反应时，可以使用它。

使用**媒体播放器已关闭**来关闭相关灯光、在投影仪关闭后锁上房间，或结束那些只在媒体播放器开启时才有意义的日常流程。

{% include triggers/ui_header.md %}

要在自动化中使用**媒体播放器已关闭**：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择你想要监控的对象。在**按目标**下（参见[目标](#targets)），选择你想要关注的媒体播放器。你也可以选择区域、楼层、设备或标签。
5. 在为该目标显示的触发器中，选择**媒体播放器已关闭**。
6. 在**触发条件**下（参见[行为](#behavior-with-multiple-targets)），选择多个目标媒体播放器应如何表现。默认值为**每个**。
7. 在**至少持续**下，输入媒体播放器必须保持关闭多长时间后触发器才会触发。默认值为 `0`。
8. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Trigger when:
  description: |
    当目标为多个媒体播放器时，控制触发器如何触发：

    - **每个**：任何目标媒体播放器关闭时都会触发（默认）。
    - **第一个**：第一个目标媒体播放器关闭时触发。
    - **全部**：所有目标媒体播放器都关闭时触发。
  required: false
For at least:
  description: 媒体播放器必须保持关闭多长时间后触发器才会触发。默认值为 `0`（立即触发）。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器被称为 `media_player.turned_off`。一个基本示例如下：

{% example %}
trigger: |
  trigger: media_player.turned_off
  target:
    entity_id: media_player.bedroom_tv
{% endexample %}

当卧室电视关闭时会触发。

要等待所有目标媒体播放器保持关闭状态 2 分钟：

{% example %}
trigger: |
  trigger: media_player.turned_off
  target:
    area_id: upstairs
  options:
    behavior: all
    for: "00:02:00"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
behavior:
  description: |
    当目标为多个媒体播放器时，控制触发器如何触发：

    - `each`（默认）：任何目标媒体播放器关闭时都会触发。
    - `first`：第一个目标媒体播放器关闭时触发。
    - `all`：所有目标媒体播放器都关闭时触发。
  required: false
  type: string
  default: each
for:
  description: 媒体播放器必须保持关闭多长时间后触发器才会触发。接受 `HH:MM:SS` 格式的时长字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 背景知识

- 此触发器对电源状态做出反应。如果设备保持开启但播放结束，请改用[媒体播放器停止播放](/home-assistant/triggers/media_player.stopped_playing/)。
- 处于 `unavailable` 或 `unknown` 状态的媒体播放器在重新报告受支持的电源状态之前，不会被视为已关闭。
- 如果你希望在设备开机时做出反应，请使用[媒体播放器已开启](/home-assistant/triggers/media_player.turned_on/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：电视断电时关闭背景灯

当卧室电视关闭时，同时关闭其背后的灯光。

- **触发器**：媒体播放器已关闭
  - **目标**：卧室电视
- **动作**：关闭灯光
  - **目标**：电视背景灯

{% details "电视断电时关闭背景灯的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn off the TV bias light when the TV turns off"
  triggers:
    - trigger: media_player.turned_off
      target:
        entity_id: media_player.bedroom_tv
  actions:
    - action: light.turn_off
      target:
        entity_id: light.bedroom_tv_bias_light
{% endexample %}

{% enddetails %}

### 自动化：投影仪关闭时锁定媒体室

当投影仪在深夜关闭时，锁定媒体室的门。

- **触发器**：媒体播放器已关闭
  - **目标**：投影仪
- **动作**：上锁
  - **目标**：媒体室门

{% details "投影仪关闭后锁定房间的 YAML 示例" %}

{% example %}
automation: |
  alias: "Lock the media room when the projector turns off"
  triggers:
    - trigger: media_player.turned_off
      target:
        entity_id: media_player.projector
  actions:
    - action: lock.lock
      target:
        entity_id: lock.media_room_door
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
