---
title: "播放队列"
action: sonos.play_queue
domain: sonos
description: "开始播放 Sonos 队列，可选择从特定位置开始。"
related_actions:
  - sonos.get_queue
  - sonos.remove_from_queue
---

使用此动作（action）开始播放 Sonos 队列。它会强制播放队列，让你可以从其他音源（例如收音机）切换回队列。你可以选择从队列中的特定位置开始播放。

{% include actions/ui_header.md %}

要在自动化（automation）或脚本（script）中播放 Sonos 队列：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择你要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择你要在其上播放队列的 Sonos 扬声器。你也可以选择区域（area）、设备（device）或标签（label）。
6. 在该目标显示的动作中，在 **Sonos** 下，选择 **播放队列**。
7. 可选：设置开始播放的 **队列位置**。
8. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Queue position:
  description: 开始播放的队列位置。第一项为 0。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `sonos.play_queue`。一个基本示例如下：

{% example %}
action: |
  action: sonos.play_queue
  target:
    entity_id: media_player.living_room
{% endexample %}

### YAML 中的选项

{% options_yaml %}
queue_position:
  description: 开始播放的队列位置。第一项为 0。
  required: false
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md domain="media_player" %}

## 其他须知

- 当目标是分组时，请使用协调器扬声器。

{% include actions/stuck.md %}

{% include actions/related.md %}
