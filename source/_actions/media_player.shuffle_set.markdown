---
title: "设置媒体播放器随机播放"
action: media_player.shuffle_set
domain: media_player
description: "在媒体播放器上启用或禁用随机播放模式。"
related_actions:
  - media_player.repeat_set
  - media_player.media_next_track
  - media_player.media_previous_track
---

使用此动作可以为媒体播放器开启或关闭随机播放模式。

{% include actions/ui_header.md %}

要在自动化或脚本中设置随机播放模式：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您想要控制的媒体播放器。
6. 在该目标显示的动作中，选择 **设置媒体播放器随机播放**。
7. 开启或关闭 **随机播放模式**。
8. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Shuffle mode:
  description: 开启后以随机顺序播放媒体，关闭后按顺序播放。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `media_player.shuffle_set`。一个基本示例如下：

{% example %}
action: |
  action: media_player.shuffle_set
  target:
    entity_id: media_player.living_room
  data:
    shuffle: true
{% endexample %}

这会在 `media_player.living_room` 上开启随机播放模式。

### YAML 中的选项

{% options_yaml %}
shuffle:
  description: 设置为 true 以随机顺序播放媒体，设置为 false 则按顺序播放。
  required: true
  type: boolean
  default: false
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- 此动作仅适用于支持随机播放模式的媒体播放器。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：为派对随机播放音乐

当触发器触发时开启随机播放模式，例如当您启动派对场景时。

- **触发器**：状态改变
  - **实体**：派对模式辅助元素
  - **到**：开启
- **动作**：设置媒体播放器随机播放
  - **目标**：客厅音箱
  - **随机播放模式**：开启

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Shuffle the music for a party"
    triggers:
      - trigger: state
        entity_id: input_boolean.party_mode
        to: "on"
    actions:
      - action: media_player.shuffle_set
        target:
          entity_id: media_player.living_room
        data:
          shuffle: true
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
