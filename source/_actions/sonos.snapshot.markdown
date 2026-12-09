---
title: "快照"
action: sonos.snapshot
domain: sonos
description: "保存一台或多台 Sonos 音箱当前正在播放的内容，以便稍后恢复。"
related_actions:
  - sonos.restore
---

使用此动作保存一台或多台 Sonos 音箱当前正在播放的内容。稍后可以使用[恢复](/home-assistant/actions/sonos.restore/)动作将其恢复。当你想中断播放以播放门铃声音或通知，然后从上次中断的地方继续时，这非常实用。

{% note %}
播放队列不属于快照的一部分，在恢复之前必须保持不变。使用[播放媒体](/home-assistant/actions/media_player.play_media/)动作播放通知声音（包括[文本转语音](/home-assistant/integrations/tts/)播报）是安全的。
{% endnote %}

{% include actions/ui_header.md %}

要在自动化或脚本中创建 Sonos 快照：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择你想要控制的对象。在 **By target** 下（参见[目标](#targets)），选择你想要创建快照的 Sonos 音箱。你也可以选择一个区域、设备或标签。
6. 在该目标显示的动作中，在 **Sonos** 下，选择 **Snapshot**。
7. 可选：如果你只想对所选音箱创建快照，请关闭 **With group**。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
With group:
  description: 同时对群组布局以及群组中其他音箱的状态创建快照。默认启用。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `sonos.snapshot`。一个基本示例如下：

{% example %}
action: |
  action: sonos.snapshot
  target:
    entity_id: media_player.living_room
{% endexample %}

### YAML 中的选项

{% options_yaml %}
with_group:
  description: 同时对群组布局以及群组中其他音箱的状态创建快照。
  required: false
  type: boolean
  default: true
{% endoptions_yaml %}

{% include actions/targets.md domain="media_player" %}

## 了解更多

- 云端队列无法从快照中恢复。这包括从 Spotify 内部启动的队列以及由 Amazon Alexa 控制的队列。

{% include actions/stuck.md %}

{% include actions/related.md %}
