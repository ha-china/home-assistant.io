---
title: "创建区域"
action: soundtouch.create_zone
domain: soundtouch
description: "创建一个 Bose SoundTouch 多房间区域。"
related_actions:
  - soundtouch.play_everywhere
  - soundtouch.add_zone_slave
  - soundtouch.remove_zone_slave
---

使用此动作（action）从一个主设备和一个或多个从属设备创建多房间区域。从属设备将播放与主设备相同的内容。

{% include actions/ui_header.md %}

要从自动化（automation）或脚本（script）创建区域：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新的自动化**。
3. 如果您正在设置新的自动化，请在 **当…时** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Bose SoundTouch: 创建区域**。
6. 选择 **主设备（Leader）**：协调该区域的媒体播放器。
7. 选择一个或多个要添加到该区域的 **从属设备（Follower）** 媒体播放器。
8. 选择 **保存**。

此动作不支持目标（target）。在用户界面中，您可以在 **主设备（Leader）** 和 **从属设备（Follower）** 字段中选择设备。

### 用户界面中的选项

{% options_ui %}
Leader:
  description: 协调新区域的媒体播放器。
  required: true
Follower:
  description: 要添加到新区域的媒体播放器。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `soundtouch.create_zone`。一个基本示例如下所示：

{% example %}
action: |
  action: soundtouch.create_zone
  data:
    master: media_player.living_room
    slaves:
      - media_player.kitchen
      - media_player.bedroom
{% endexample %}

这将创建一个由客厅设备主导的区域，厨房和卧室设备作为从属设备。

### YAML 中的选项

{% options_yaml %}
master:
  description: >
    协调新区域的媒体播放器。
  required: true
  type: string
slaves:
  description: >
    要添加到新区域的媒体播放器。
  required: true
  type: list
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
