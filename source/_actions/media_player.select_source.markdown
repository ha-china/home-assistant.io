---
title: "选择媒体播放器音源"
action: media_player.select_source
domain: media_player
description: "更改媒体播放器的输入音源。"
related_actions:
  - media_player.select_sound_mode
  - media_player.turn_on
  - media_player.play_media
---

使用此动作更改媒体播放器的输入音源，例如将功放切换到不同的输入。

{% include actions/ui_header.md %}

要在自动化或脚本中选择音源：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您想要控制的媒体播放器。
6. 在该目标显示的动作中，选择 **选择媒体播放器音源**。
7. 设置您想要切换到的 **音源**。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Source:
  description: 要切换到的音源名称。可用音源取决于媒体播放器。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `media_player.select_source`。一个基本示例如下：

{% example %}
action: |
  action: media_player.select_source
  target:
    entity_id: media_player.living_room
  data:
    source: "HDMI 1"
{% endexample %}

这会将 `media_player.living_room` 切换到 HDMI 1 音源。

### YAML 中的选项

{% options_yaml %}
source:
  description: 要切换到的音源名称。可用音源取决于媒体播放器。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- 可用音源取决于媒体播放器。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：当电视打开时，将功放切换到电视输入

在触发器触发时选择音源，例如将功放切换到电视输入。

- **触发器**：状态已更改
  - **实体**：客厅电视媒体播放器
  - **到**：开
- **动作**：选择媒体播放器音源
  - **目标**：客厅功放
  - **音源**：TV

{% details "显示示例 YAML" %}

{% example %}
automation: |
  - alias: "Switch the receiver to the TV input when the TV turns on"
    triggers:
      - trigger: state
        entity_id: media_player.living_room_tv
        to: "on"
    actions:
      - action: media_player.select_source
        target:
          entity_id: media_player.living_room_receiver
        data:
          source: "TV"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
