---
title: "媒体播放器已开启"
condition: media_player.is_on
domain: media_player
description: "测试一个或多个媒体播放器是否已开启。"
related_conditions:
  - media_player.is_off
  - media_player.is_playing
---

当所选媒体播放器已开启时，**媒体播放器已开启**条件通过。当自动化应仅在设备已通电并就绪时才继续运行时，可使用此条件。

使用**媒体播放器已开启**可以仅向处于活动状态的设备发送后续命令、判断某个房间是否正在使用，或保护那些仅在电视、扬声器或接收器已开启时才有意义的动作。

{% include conditions/ui_header.md %}

要在自动化中使用**媒体播放器已开启**：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 选择要检查的内容。在**按目标**下（参见[目标](#targets)），选择要评估的媒体播放器。你也可以选择区域、楼层、设备或标签。
5. 在该目标显示的条件中，选择**媒体播放器已开启**。
6. 在**条件通过条件**下（参见[行为](#behavior-with-multiple-targets)），选择多个目标媒体播放器应如何表现。默认为**任意**。
7. 在**至少持续**下，输入媒体播放器必须保持开启多长时间条件才通过。默认为 `0`。
8. 选择**保存**。

### 界面中的选项

{% options_ui %}
Condition passes if:
  description: |
    当目标为多个媒体播放器时，控制结果如何组合：

    - **任意**：只要至少一个目标媒体播放器已开启即通过（默认）。
    - **全部**：仅当所有目标媒体播放器都已开启时才通过。
For at least:
  description: 媒体播放器必须保持开启多长时间条件才通过。默认为 `0`（立即通过）。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `media_player.is_on`。一个基本示例如下：

{% example %}
condition: |
  condition: media_player.is_on
  target:
    entity_id: media_player.receiver
{% endexample %}

当接收器已开启时，此条件通过。

若要求所有目标媒体播放器保持开启 1 分钟：

{% example %}
condition: |
  condition: media_player.is_on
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
    当目标为多个媒体播放器时，控制结果如何组合：

    - `any`（界面中的**任意**，默认）：只要至少一个目标媒体播放器已开启即通过。
    - `all`（界面中的**全部**）：仅当所有目标媒体播放器都已开启时才通过。
  required: false
  type: string
  default: any
for:
  description: 媒体播放器必须保持开启多长时间条件才通过。接受 `HH:MM:SS` 格式的时长字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 背景知识

- 此条件检查设备是否已开启，即使尚未播放任何内容。
{% include conditions/unavailable_targets.md entities="media players" %}
- 如果你需要确保播放确实已开始，请改用[媒体播放器正在播放](/home-assistant/conditions/media_player.is_playing/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅在接收器已开启时设置音源

当你按下仪表盘按钮时，仅在接收器已开启的情况下更改其音源。

- **触发器**：状态改变
  - **实体**：接收器音源按钮辅助元素
- **条件**：媒体播放器已开启
  - **目标**：接收器
- **动作**：选择媒体播放器音源
  - **目标**：接收器

{% details "YAML example for setting a source only when the receiver is on" %}

{% example %}
automation: |
  alias: "Set the receiver source only when it is on"
  triggers:
    - trigger: state
      entity_id: input_button.receiver_source_button
  conditions:
    - condition: media_player.is_on
      target:
        entity_id: media_player.receiver
  actions:
    - action: media_player.select_source
      target:
        entity_id: media_player.receiver
      data:
        source: "TV"
{% endexample %}

{% enddetails %}

### 自动化：仅在房间内所有设备已开启时启动电影场景

当电影场景按钮被按下时，仅当房间内每个目标媒体播放器都已开启时才关闭窗帘。

- **触发器**：状态改变
  - **实体**：电影场景按钮辅助元素
- **条件**：媒体播放器已开启
  - **目标**：媒体室
  - **条件通过条件**：全部
- **动作**：关闭窗帘
  - **目标**：媒体室窗帘

{% details "YAML example for starting a scene only when room devices are on" %}

{% example %}
automation: |
  alias: "Close the blinds only when all room devices are on"
  triggers:
    - trigger: state
      entity_id: input_button.movie_scene
  conditions:
    - condition: media_player.is_on
      target:
        area_id: media_room
      options:
        behavior: all
  actions:
    - action: cover.close_cover
      target:
        entity_id: cover.media_room_blinds
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
