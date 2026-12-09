---
title: "媒体播放器未在播放"
condition: media_player.is_not_playing
domain: media_player
description: "测试一个或多个媒体播放器是否未在播放。"
related_conditions:
  - media_player.is_playing
  - media_player.is_paused
---

当所选媒体播放器当前未在播放媒体时，**媒体播放器未在播放**条件通过。当自动化只应在音频或视频未处于播放状态时运行，可以使用它。

使用**媒体播放器未在播放**来启动嘈杂的电器、开始清洁，或仅在房间未在进行播放时运行提醒。

{% include conditions/ui_header.md %}

要在自动化中使用**媒体播放器未在播放**：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 选择要检查的内容。在**按目标**下（参见[目标](#targets)），选择要评估的媒体播放器。你也可以选择区域、楼层、设备或标签。
5. 在该目标显示的条件中，选择**媒体播放器未在播放**。
6. 在**条件通过条件**下（参见[行为](#behavior-with-multiple-targets)），选择多个目标媒体播放器应如何表现。默认为**任意**。
7. 在**至少持续**下，输入媒体播放器必须保持非播放状态多长时间条件才通过。默认为 `0`。
8. 选择**保存**。

### UI 中的选项

{% options_ui %}
Condition passes if:
  description: |
    当目标为多个媒体播放器时，控制结果如何组合：

    - **任意**：如果至少一个目标媒体播放器未在播放则通过（默认）。
    - **全部**：仅当所有目标媒体播放器都未在播放时才通过。
For at least:
  description: 媒体播放器必须保持非播放状态多长时间条件才通过。默认为 `0`（立即通过）。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `media_player.is_not_playing`。基本示例如下：

{% example %}
condition: |
  condition: media_player.is_not_playing
  target:
    entity_id: media_player.living_room_tv
{% endexample %}

当客厅电视未在播放媒体时通过。

要要求所有目标媒体播放器保持非播放状态 15 分钟：

{% example %}
condition: |
  condition: media_player.is_not_playing
  target:
    area_id: downstairs
  options:
    behavior: all
    for: "00:15:00"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
behavior:
  description: |
    当目标为多个媒体播放器时，控制结果如何组合：

    - `any`（UI 中为**任意**，默认）：如果至少一个目标媒体播放器未在播放则通过。
    - `all`（UI 中为**全部**）：仅当所有目标媒体播放器都未在播放时才通过。
  required: false
  type: string
  default: any
for:
  description: 媒体播放器必须保持非播放状态多长时间条件才通过。接受 `HH:MM:SS` 格式的时长字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 了解更多

- 此条件涵盖任何非播放状态。如果你只想检查已暂停的播放，请使用[媒体播放器已暂停](/home-assistant/conditions/media_player.is_paused/)。
{% include conditions/unavailable_targets.md entities="media players" %}
- 如果你需要确认播放正在进行，请使用[媒体播放器正在播放](/home-assistant/conditions/media_player.is_playing/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅在电视未播放时启动吸尘器

当 Alex 离家时，仅在客厅电视未播放时启动吸尘器。

- **触发器**：离开地理位�置区域
  - **目标**：Alex
  - **地理位置区域**：Home
- **条件**：媒体播放器未在播放
  - **目标**：客厅电视
- **动作**：启动吸尘器
  - **目标**：扫地机器人

{% details "仅在播放空闲时启动吸尘器的 YAML 示例" %}

{% example %}
automation: |
  alias: "Start the vacuum only when the TV is not playing"
  triggers:
    - trigger: zone.left
      target:
        entity_id: person.alex
      options:
        zone: zone.home
  conditions:
    - condition: media_player.is_not_playing
      target:
        entity_id: media_player.living_room_tv
  actions:
    - action: vacuum.start
      target:
        entity_id: vacuum.main_floor
{% endexample %}

{% enddetails %}

### 自动化：仅当房间内所有播放器都未播放时打开窗帘

在日出时，仅当每个目标媒体播放器都未播放时才打开媒体室窗帘。

- **触发器**：日出
- **条件**：媒体播放器未在播放
  - **目标**：媒体室
  - **条件通过条件**：全部
- **动作**：打开窗帘
  - **目标**：媒体室窗帘

{% details "房间安静时打开窗帘的 YAML 示例" %}

{% example %}
automation: |
  alias: "Open the blinds only when the media room is quiet"
  triggers:
    - trigger: sun.sunrise
  conditions:
    - condition: media_player.is_not_playing
      target:
        area_id: media_room
      options:
        behavior: all
  actions:
    - action: cover.open_cover
      target:
        entity_id: cover.media_room_blinds
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
