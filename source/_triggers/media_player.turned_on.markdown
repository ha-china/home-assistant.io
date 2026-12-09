---
title: "媒体播放器已开启"
trigger: media_player.turned_on
domain: media_player
description: "当一个或多个媒体播放器开启时触发。"
related_triggers:
  - media_player.turned_off
  - media_player.started_playing
---

**媒体播放器已开启**触发器在媒体播放器通电开启时触发。当你希望 Home Assistant 在设备一变为可用状态（甚至在播放开始之前）就做出反应时，可以使用它。

使用**媒体播放器已开启**来准备房间环境、设置音源，或在电视、音箱或功放通电时开启配套设备。

{% include triggers/ui_header.md %}

要在自动化中使用**媒体播放器已开启**：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个已有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择你想要监控的对象。在**按目标**下（参见[目标](#targets)），选择你想要关注的媒体播放器。你也可以选择区域、楼层、设备或标签。
5. 在该目标显示的触发器中，选择**媒体播放器已开启**。
6. 在**触发条件**下（参见[行为](#behavior-with-multiple-targets)），选择多个目标媒体播放器的触发方式。默认为**每个**。
7. 在**至少持续**下，输入触发器触发前媒体播放器必须保持开启的时长。默认为 `0`。
8. 选择**保存**。

### 界面中的选项

{% options_ui %}
Trigger when:
  description: |
    当目标为多个媒体播放器时，控制触发器的触发方式：

    - **每个**：任意一个目标媒体播放器开启时都会触发（默认）。
    - **第一个**：第一个目标媒体播放器开启时触发。
    - **全部**：所有目标媒体播放器都开启时触发。
  required: false
For at least:
  description: 触发器触发前媒体播放器必须保持开启的时长。默认为 `0`（立即触发）。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `media_player.turned_on`。一个基本示例如下：

{% example %}
trigger: |
  trigger: media_player.turned_on
  target:
    entity_id: media_player.family_room_tv
{% endexample %}

当家庭客厅的电视开启时触发。

要等待所有目标媒体播放器保持开启 30 秒后才触发：

{% example %}
trigger: |
  trigger: media_player.turned_on
  target:
    area_id: downstairs
  options:
    behavior: all
    for: "00:00:30"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
behavior:
  description: |
    当目标为多个媒体播放器时，控制触发器的触发方式：

    - `each`（默认）：任意一个目标媒体播放器开启时都会触发。
    - `first`：第一个目标媒体播放器开启时触发。
    - `all`：所有目标媒体播放器都开启时触发。
  required: false
  type: string
  default: each
for:
  description: 触发器触发前媒体播放器必须保持开启的时长。接受 `HH:MM:SS` 格式的时长字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 良好实践

- 此触发器对电源状态做出反应。如果媒体播放器已经开启，只是开始播放，请改用[媒体播放器开始播放](/home-assistant/triggers/media_player.started_playing/)。
- 处于 `unavailable` 或 `unknown` 状态的媒体播放器，在其重新报告支持的电源状态之前，不会被视为已开启。
- 如果你希望在设备断电关闭时做出反应，请使用[媒体播放器已关闭](/home-assistant/triggers/media_player.turned_off/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：电视通电时开启氛围灯

当家庭客厅的电视开启时，同时开启其背后的灯光。

- **触发器**：媒体播放器已开启
  - **目标**：家庭客厅电视
- **动作**：开启灯光
  - **目标**：电视氛围灯

{% details "电视通电时开启氛围灯的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn on the TV bias light when the TV turns on"
  triggers:
    - trigger: media_player.turned_on
      target:
        entity_id: media_player.family_room_tv
  actions:
    - action: light.turn_on
      target:
        entity_id: light.family_room_tv_bias_light
{% endexample %}

{% enddetails %}

### 自动化：功放开启时设置其音源

当功放通电开启时，自动将其切换到电视音源。

- **触发器**：媒体播放器已开启
  - **目标**：功放
- **动作**：选择媒体播放器音源
  - **目标**：功放

{% details "功放通电时选择音源的 YAML 示例" %}

{% example %}
automation: |
  alias: "Set the receiver source when it turns on"
  triggers:
    - trigger: media_player.turned_on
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

{% include triggers/stuck.md %}

{% include triggers/related.md %}
