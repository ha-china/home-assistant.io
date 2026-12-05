---
title: "全屋播放"
action: soundtouch.play_everywhere
domain: soundtouch
description: "在所有 Bose SoundTouch 设备上播放相同的内容。"
related_actions:
  - soundtouch.create_zone
  - soundtouch.add_zone_slave
  - soundtouch.remove_zone_slave
---

使用此动作（action）可同时在您所有的 Bose SoundTouch 设备上播放相同的内容。它是创建一个包含每台设备的多房间分区的快捷方式，并使用您选择的设备作为主机。

{% include actions/ui_header.md %}

要从自动化（automation）或脚本（script）中进行全屋播放：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Bose SoundTouch: Play everywhere**。
6. 选择 **Leader**：即负责协调分组并提供内容的媒体播放器。
7. 选择 **Save**。

此动作不支持目标（target）。在用户界面中，您可以在 **Leader** 字段中选择设备。

### 用户界面中的选项

{% options_ui %}
Leader:
  description: 负责协调分组的媒体播放器。其内容会在所有设备上播放。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `soundtouch.play_everywhere`。一个基本示例如下：

{% example %}
action: |
  action: soundtouch.play_everywhere
  data:
    master: media_player.living_room
{% endexample %}

这会在您所有的 SoundTouch 设备上播放客厅设备的内容。

### YAML 中的选项

{% options_yaml %}
master:
  description: >
    负责协调分组的媒体播放器。其内容会在所有设备上播放。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
