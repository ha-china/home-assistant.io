---
title: "媒体播放器已暂停"
condition: media_player.is_paused
domain: media_player
description: "测试一个或多个媒体播放器是否处于暂停状态。"
related_conditions:
  - media_player.is_playing
  - media_player.is_not_playing
---

当所选媒体播放器处于暂停状态时，**媒体播放器已暂停**条件通过。当自动化应仅在播放暂停期间继续执行时，可使用此条件。

使用**媒体播放器已暂停**可以在暂停期间调亮灯光、在仪表盘上显示提醒，或仅在媒体准备好恢复播放时运行动作。

{% include conditions/ui_header.md %}

要在自动化中使用**媒体播放器已暂停**：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 选择要检查的内容。在**按目标**下（参见[目标](#targets)），选择要评估的媒体播放器。你也可以选择区域、楼层、设备或标签。
5. 在该目标显示的条件中，选择**媒体播放器已暂停**。
6. 在**条件通过条件**下（参见[行为](#behavior-with-multiple-targets)），选择多个目标媒体播放器应如何表现。默认为**任意**。
7. 在**至少持续**下，输入播放必须保持暂停多长时间条件才通过。默认为 `0`。
8. 选择**保存**。

### UI 中的选项

{% options_ui %}
Condition passes if:
  description: |
    当目标为多个媒体播放器时，控制结果如何组合：

    - **任意**：只要至少一个目标媒体播放器处于暂停状态即通过（默认）。
    - **全部**：仅当所有目标媒体播放器都处于暂停状态时才通过。
For at least:
  description: 播放必须保持暂停多长时间条件才通过。默认为 `0`（立即通过）。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `media_player.is_paused`。基本示例如下：

{% example %}
condition: |
  condition: media_player.is_paused
  target:
    entity_id: media_player.living_room_tv
{% endexample %}

当客厅电视上的播放处于暂停状态时，此条件通过。

要要求所有目标媒体播放器保持暂停 5 分钟：

{% example %}
condition: |
  condition: media_player.is_paused
  target:
    area_id: downstairs
  options:
    behavior: all
    for: "00:05:00"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
behavior:
  description: |
    当目标为多个媒体播放器时，控制结果如何组合：

    - `any`（UI 中为**任意**，默认）：只要至少一个目标媒体播放器处于暂停状态即通过。
    - `all`（UI 中为**全部**）：仅当所有目标媒体播放器都处于暂停状态时才通过。
  required: false
  type: string
  default: any
for:
  description: 播放必须保持暂停多长时间条件才通过。接受 `HH:MM:SS` 格式的时长字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 了解更多

- 此条件专门检查暂停的播放。如果设备已停止或处于空闲状态，请改用[媒体播放器未在播放](/home-assistant/conditions/media_player.is_not_playing/)。
{% include conditions/unavailable_targets.md entities="media players" %}
- 如果你想要相反的测试，请使用[媒体播放器正在播放](/home-assistant/conditions/media_player.is_playing/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅在电视暂停时调亮房间

当你按下遥控器快捷键时，仅在电视暂停时才调亮客厅。

- **触发器**：状态改变
  - **实体**：暂停灯光按钮辅助元素
- **条件**：媒体播放器已暂停
  - **目标**：客厅电视
- **动作**：打开灯
  - **目标**：客厅灯光

{% details "暂停期间调亮房间的 YAML 示例" %}

{% example %}
automation: |
  alias: "Brighten the room only when the TV is paused"
  triggers:
    - trigger: state
      entity_id: input_button.pause_lights
  conditions:
    - condition: media_player.is_paused
      target:
        entity_id: media_player.living_room_tv
  actions:
    - action: light.turn_on
      target:
        entity_id: light.living_room_lights
      data:
        brightness_pct: 75
{% endexample %}

{% enddetails %}

### 自动化：仅在所有房间播放器都暂停时显示提醒

在就寝时间，仅当媒体室中每个目标媒体播放器都暂停时，才显示仪表盘提醒。

- **触发器**：时间：22:00
- **条件**：媒体播放器已暂停
  - **目标**：媒体室
  - **条件通过条件**：全部
- **动作**：打开开关
  - **目标**：提醒指示器

{% details "暂停播放提醒的 YAML 示例" %}

{% example %}
automation: |
  alias: "Show a reminder only when all media room players are paused"
  triggers:
    - trigger: time
      at: "22:00:00"
  conditions:
    - condition: media_player.is_paused
      target:
        area_id: media_room
      options:
        behavior: all
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.media_room_reminder
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
