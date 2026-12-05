---
title: "按秒跳转"
action: channels.seek_by
domain: channels
description: "向前或向后跳转指定的秒数。"
related_actions:
  - channels.seek_forward
  - channels.seek_backward
---

使用此动作可以在 Channels 应用中正在播放的内容里向前或向后跳转您指定的秒数。正值表示向前跳转，负值表示向后跳转。

{% include actions/ui_header.md %}

要从自动化（automation）或脚本（script）中按秒跳转：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标](#targets)），选择您想要控制的 Channels 媒体播放器。
6. 在该目标显示的动作中，在 **Channels** 下，选择 **Seek by**。
7. 将 **Seconds** 设置为您想要跳转的秒数。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Seconds:
  description: 要跳转的秒数。使用负值表示向后跳转。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `channels.seek_by`。一个基本示例如下：

{% example %}
action: |
  action: channels.seek_by
  target:
    entity_id: media_player.family_room_channels
  data:
    seconds: 30
{% endexample %}

这会在 `media_player.family_room_channels` 上向前跳转 30 秒。要向后跳转，请使用负值，例如 `-30`。

### YAML 中的选项

{% options_yaml %}
seconds:
  description: 要跳转的秒数。使用负值表示向后跳转。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md domain="media_player" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
