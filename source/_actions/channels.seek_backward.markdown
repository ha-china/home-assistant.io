---
title: "向后跳转"
action: channels.seek_backward
domain: channels
description: "按 Channels 应用中设置的秒数向后跳转。"
related_actions:
  - channels.seek_forward
  - channels.seek_by
---

使用此动作在 Channels 应用当前播放的内容中向后跳转。跳转的时间量是该 Channels 实例设置中所配置的秒数。

{% include actions/ui_header.md %}

要从自动化或脚本中向后跳转：

1. 进入 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见 [Targets](#targets)），选择您想要控制的 Channels 媒体播放器。
6. 在该目标显示的动作中，在 **Channels** 下，选择 **Seek backward**。
7. 选择 **Save**。

### UI 中的选项

此动作除了目标之外没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `channels.seek_backward`。一个基本示例如下：

{% example %}
action: |
  action: channels.seek_backward
  target:
    entity_id: media_player.family_room_channels
{% endexample %}

这会在 `media_player.family_room_channels` 上向后跳转。

### YAML 中的选项

此动作除了目标之外没有其他附加 YAML 选项。

{% include actions/targets.md domain="media_player" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
