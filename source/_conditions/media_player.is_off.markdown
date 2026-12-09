---
title: "媒体播放器已关闭"
condition: media_player.is_off
domain: media_player
description: "测试一个或多个媒体播放器是否已关闭。"
related_conditions:
  - media_player.is_on
  - media_player.is_not_playing
---

当所选媒体播放器已关闭时，**媒体播放器已关闭**条件通过。当自动化只应在设备断电关闭时才继续执行时，可以使用它。

使用**媒体播放器已关闭**可以避免过早开启相关设备，只在电视关闭时运行静音时段例程，或者判断是否还需要执行其他动作。

{% include conditions/ui_header.md %}

要在自动化中使用**媒体播放器已关闭**：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 选择要检查的内容。在**按目标**下（参见[目标](#targets)），选择要评估的媒体播放器。你也可以选择区域、楼层、设备或标签。
5. 在该目标显示的条件中，选择**媒体播放器已关闭**。
6. 在**条件通过条件**下（参见[行为](#behavior-with-multiple-targets)），选择多个目标媒体播放器应如何表现。默认为**任意**。
7. 在**至少持续**下，输入媒体播放器必须保持关闭多长时间条件才通过。默认为 `0`。
8. 选择**保存**。

### 界面中的选项

{% options_ui %}
Condition passes if:
  description: |
    当目标为多个媒体播放器时，控制结果如何组合：

    - **任意**：只要至少一个目标媒体播放器已关闭即通过（默认）。
    - **全部**：只有当所有目标媒体播放器都已关闭时才通过。
For at least:
  description: 媒体播放器必须保持关闭多长时间条件才通过。默认为 `0`（立即通过）。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `media_player.is_off`。一个基本示例如下：

{% example %}
condition: |
  condition: media_player.is_off
  target:
    entity_id: media_player.bedroom_tv
{% endexample %}

当卧室电视关闭时，此条件通过。

要要求所有目标媒体播放器保持关闭 10 分钟：

{% example %}
condition: |
  condition: media_player.is_off
  target:
    area_id: upstairs
  options:
    behavior: all
    for: "00:10:00"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
behavior:
  description: |
    当目标为多个媒体播放器时，控制结果如何组合：

    - `any`（界面中为**任意**，默认）：只要至少一个目标媒体播放器已关闭即通过。
    - `all`（界面中为**全部**）：只有当所有目标媒体播放器都已关闭时才通过。
  required: false
  type: string
  default: any
for:
  description: 媒体播放器必须保持关闭多长时间条件才通过。接受 `HH:MM:SS` 格式的时长字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 了解更多

- 此条件检查设备是否已断电关闭。如果设备仍处于开启状态但播放已结束，请改用[媒体播放器未在播放](/home-assistant/conditions/media_player.is_not_playing/)。
{% include conditions/unavailable_targets.md entities="media players" %}
- 如果你想要相反的测试，请使用[媒体播放器已开启](/home-assistant/conditions/media_player.is_on/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅在电视关闭时运行吸尘器

当 Alex 离家时，仅在卧室电视关闭的情况下启动吸尘器。

- **触发器**：离开地理位置区域
  - **目标**：Alex
  - **地理位置区域**：Home
- **条件**：媒体播放器已关闭
  - **目标**：卧室电视
- **动作**：启动吸尘器
  - **目标**：扫地机器人

{% details "仅在电视关闭时启动吸尘器的 YAML 示例" %}

{% example %}
automation: |
  alias: "Start the vacuum only when the TV is off"
  triggers:
    - trigger: zone.left
      target:
        entity_id: person.alex
      options:
        zone: zone.home
  conditions:
    - condition: media_player.is_off
      target:
        entity_id: media_player.bedroom_tv
  actions:
    - action: vacuum.start
      target:
        entity_id: vacuum.main_floor
{% endexample %}

{% enddetails %}

### 自动化：仅在所有媒体播放器都关闭时上锁

在夜间，仅当媒体室中的所有媒体播放器都已关闭时，才锁上媒体室的门。

- **触发器**：时间：23:30
- **条件**：媒体播放器已关闭
  - **目标**：媒体室
  - **条件通过条件**：全部
- **动作**：上锁
  - **目标**：媒体室门

{% details "当所有媒体播放器都关闭时上锁的 YAML 示例" %}

{% example %}
automation: |
  alias: "Lock the media room when all media players are off"
  triggers:
    - trigger: time
      at: "23:30:00"
  conditions:
    - condition: media_player.is_off
      target:
        area_id: media_room
      options:
        behavior: all
  actions:
    - action: lock.lock
      target:
        entity_id: lock.media_room_door
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
