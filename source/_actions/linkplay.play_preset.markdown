---
title: "播放预设"
action: linkplay.play_preset
domain: linkplay
description: "播放存储在 LinkPlay 媒体播放器上的预设。"
---

使用此动作可播放存储在 LinkPlay 媒体播放器上的某个预设。配套应用（例如 4stream）可让你保存音乐预设，例如 Spotify 播放列表或电台。此动作会按编号开始播放其中某个预设。

这在自动化中很方便，例如，当你的早晨闹钟响起时，在音箱上启动你最喜欢的电台。

{% include actions/ui_header.md %}

要从自动化或脚本中播放预设：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们会在被其他对象调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择你要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择一个 LinkPlay 媒体播放器。
6. 从该目标显示的动作中，在 **LinkPlay** 下，选择 **播放预设**。
7. 设置你要播放的 **预设编号**。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
预设编号:
  description: 要播放的预设编号。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `linkplay.play_preset`。一个基本示例如下所示：

{% example %}
action: |
  action: linkplay.play_preset
  target:
    entity_id: media_player.living_room_speaker
  data:
    preset_number: 1
{% endexample %}

这会播放所选 LinkPlay 媒体播放器上的第一个预设。

### YAML 中的选项

{% options_yaml %}
preset_number:
  description: 要播放的预设编号。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md domain="media_player" %}

## 注意事项

- 预设存储在设备本身。在使用此动作播放预设之前，请先使用配套应用（例如 4stream）保存预设。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
