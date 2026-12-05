---
title: "更新闹钟"
action: sonos.update_alarm
domain: sonos
description: "更新现有 Sonos 闹钟的时间、音量及其他设置。"
---

使用此动作（action）更新现有 Sonos 闹钟的时间、音量或其他设置。闹钟本身在 Sonos 应用中创建，此动作用于更改其设置，例如调整唤醒时间，或通过自动化（automation）开启或关闭闹钟。

{% include actions/ui_header.md %}

要通过自动化或脚本更新 Sonos 闹钟：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你在设置新的自动化，请在 **当** 部分添加触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择你要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择带有要更新闹钟的 Sonos 扬声器。你也可以选择区域（area）、设备（device）或标签（label）。
6. 在该目标显示的动作中，在 **Sonos** 下，选择 **更新闹钟**。
7. 设置 **闹钟 ID** 以及要更改的设置。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Alarm ID:
  description: 要更新的闹钟 ID，与 Sonos 使用的 ID 相同。
Time:
  description: 闹钟的新时间。
  required: false
Volume:
  description: 闹钟音量级别，介于 0 和 1 之间。
  required: false
Alarm enabled:
  description: 闹钟是否启用。
  required: false
Include linked zones:
  description: 闹钟是否也在已分组的扬声器上播放。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `sonos.update_alarm`。一个基本示例如下：

{% example %}
action: |
  action: sonos.update_alarm
  target:
    entity_id: media_player.bedroom
  data:
    alarm_id: 1
    time: "07:00:00"
    volume: 0.3
    enabled: true
{% endexample %}

### YAML 中的选项

{% options_yaml %}
alarm_id:
  description: 要更新的闹钟 ID，与 Sonos 使用的 ID 相同。
  required: true
  type: integer
time:
  description: 闹钟的新时间。
  required: false
  type: time
volume:
  description: 闹钟音量级别，介于 0 和 1 之间。
  required: false
  type: float
enabled:
  description: 闹钟是否启用。
  required: false
  type: boolean
  default: true
include_linked_zones:
  description: 闹钟是否也在已分组的扬声器上播放。
  required: false
  type: boolean
  default: false
{% endoptions_yaml %}

{% include actions/targets.md domain="media_player" %}

## 温馨提示

- 你可以通过查看闹钟传感器或 Sonos 应用来找到闹钟 ID。每个闹钟在你删除之前都保持相同的 ID。

{% include actions/stuck.md %}

{% include actions/related.md %}
