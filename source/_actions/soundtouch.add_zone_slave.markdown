---
title: "添加区域跟随者"
action: soundtouch.add_zone_slave
domain: soundtouch
description: "将媒体播放器添加到现有的 Bose SoundTouch 区域。"
related_actions:
  - soundtouch.create_zone
  - soundtouch.remove_zone_slave
  - soundtouch.play_everywhere
---

使用此动作将一个或多个跟随者设备添加到现有的多房间区域。

{% include actions/ui_header.md %}

要从自动化或脚本中添加跟随者：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Bose SoundTouch: 添加区域跟随者**。
6. 选择 **主设备**：即协调现有区域的媒体播放器。
7. 选择一个或多个要添加到该区域的 **跟随者** 媒体播放器。
8. 选择 **保存**。

此动作不支持目标。在用户界面中，您可以在 **主设备** 和 **跟随者** 字段中选择设备。

### 用户界面中的选项

{% options_ui %}
Leader:
  description: 协调现有区域的媒体播放器。
  required: true
Follower:
  description: 要添加到现有区域的媒体播放器。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `soundtouch.add_zone_slave`。一个基本示例如下：

{% example %}
action: |
  action: soundtouch.add_zone_slave
  data:
    master: media_player.living_room
    slaves:
      - media_player.office
{% endexample %}

这会将办公室设备添加到由客厅设备主导的区域。

### YAML 中的选项

{% options_yaml %}
master:
  description: >
    协调现有区域的媒体播放器。
  required: true
  type: string
slaves:
  description: >
    要添加到现有区域的媒体播放器。
  required: true
  type: list
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
