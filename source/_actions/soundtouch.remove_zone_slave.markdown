---
title: "移除区域跟随者"
action: soundtouch.remove_zone_slave
domain: soundtouch
description: "从现有的 Bose SoundTouch 区域中移除媒体播放器。"
related_actions:
  - soundtouch.create_zone
  - soundtouch.add_zone_slave
  - soundtouch.play_everywhere
---

使用此动作从一个现有多房间区域中移除一个或多个跟随者设备。移除最后一个跟随者会销毁该区域，你需要重新创建一个区域才能再次将设备分组。

{% include actions/ui_header.md %}

要在自动化或脚本中移除跟随者：

1. 进入 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Bose SoundTouch: Remove zone follower**。
6. 选择 **Leader**：即协调现有区域的媒体播放器。
7. 选择一个或多个要从区域中移除的 **Follower** 媒体播放器。
8. 选择 **Save**。

此动作不支持目标。在用户界面中，你在 **Leader** 和 **Follower** 字段中选择设备。

### 用户界面中的选项

{% options_ui %}
Leader:
  description: 协调现有区域的媒体播放器。
  required: true
Follower:
  description: 要从现有区域中移除的媒体播放器。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `soundtouch.remove_zone_slave`。一个基本示例如下：

{% example %}
action: |
  action: soundtouch.remove_zone_slave
  data:
    master: media_player.living_room
    slaves:
      - media_player.office
{% endexample %}

这会将办公室设备从由客厅设备主导的区域中移除。

### YAML 中的选项

{% options_yaml %}
master:
  description: >
    协调现有区域的媒体播放器。
  required: true
  type: string
slaves:
  description: >
    要从现有区域中移除的媒体播放器。
  required: true
  type: list
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
