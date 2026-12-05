---
title: "设置媒体播放器重复播放"
action: media_player.repeat_set
domain: media_player
description: "设置媒体播放器的重复播放模式。"
related_actions:
  - media_player.shuffle_set
  - media_player.media_next_track
  - media_player.media_previous_track
---

使用此动作设置媒体播放器的重复播放模式，例如重复播放单曲或整个播放列表。

{% include actions/ui_header.md %}

要从自动化或脚本中设置重复播放模式：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您想要控制的媒体播放器。
6. 在该目标显示的动作中，选择 **设置媒体播放器重复播放**。
7. 设置您想要应用的 **重复播放模式**。
8. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Repeat mode:
  description: 要设置的重复播放模式，可以是 off（关闭）、all（循环整个队列）或 one（循环当前曲目）。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `media_player.repeat_set`。一个基本示例如下：

{% example %}
action: |
  action: media_player.repeat_set
  target:
    entity_id: media_player.living_room
  data:
    repeat: all
{% endexample %}

这会循环播放 `media_player.living_room` 上的整个队列。

### YAML 中的选项

{% options_yaml %}
repeat:
  description: 要设置的重复播放模式，可以是 off（关闭）、all（循环整个队列）或 one（循环当前曲目）。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- 重复播放模式可以是 `off`（关闭）、`all`（循环整个队列）或 `one`（循环当前曲目）。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：锻炼期间循环播放播放列表

当触发器触发时，将媒体播放器设置为重复播放，例如在锻炼期间保持音乐持续播放。

- **触发器**：状态改变
  - **实体**：锻炼辅助元素
  - **到**：开启
- **动作**：设置媒体播放器重复播放
  - **目标**：健身房音箱
  - **重复播放模式**：all

{% details "显示示例 YAML" %}

{% example %}
automation: |
  - alias: "Loop a playlist during a workout"
    triggers:
      - trigger: state
        entity_id: input_boolean.workout
        to: "on"
    actions:
      - action: media_player.repeat_set
        target:
          entity_id: media_player.gym
        data:
          repeat: all
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
