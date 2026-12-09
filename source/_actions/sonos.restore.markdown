---
title: "恢复"
action: sonos.restore
domain: sonos
description: "恢复之前在一个或多个 Sonos 扬声器上拍摄的快照。"
related_actions:
  - sonos.snapshot
---

使用此动作可以恢复之前通过[快照](/home-assistant/actions/sonos.snapshot/)动作保存的快照。这两个动作配合使用，可以中断播放（例如播放门铃声或通知），然后恢复之前的播放内容。

{% note %}
播放队列不属于快照的一部分。如果在拍摄快照后扬声器的队列被替换，恢复操作会恢复播放位置，但位置是在新队列中。
{% endnote %}

{% note %}
云队列无法重新启动。这包括从 Spotify 中启动的队列以及由 Amazon Alexa 控制的队列。
{% endnote %}

{% include actions/ui_header.md %}

要从自动化或脚本中恢复 Sonos 快照：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新的自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 选择您想要控制的对象。在**按目标**下（参见[目标](#targets)），选择您想要恢复的 Sonos 扬声器。您也可以选择一个区域、设备或标签。
6. 在该目标显示的动作中，在 **Sonos** 下，选择**恢复**。
7. 可选：如果您只想恢复所选的扬声器，请关闭**包含分组**。
8. 选择**保存**。

### UI 中的选项

{% options_ui %}
With group:
  description: 同时恢复组布局以及组中其他扬声器的状态。默认启用。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `sonos.restore`。一个基本示例如下：

{% example %}
action: |
  action: sonos.restore
  target:
    entity_id: media_player.living_room
{% endexample %}

### YAML 中的选项

{% options_yaml %}
with_group:
  description: 同时恢复组布局以及组中其他扬声器的状态。
  required: false
  type: boolean
  default: true
{% endoptions_yaml %}

{% include actions/targets.md domain="media_player" %}

{% include actions/stuck.md %}

{% include actions/related.md %}
