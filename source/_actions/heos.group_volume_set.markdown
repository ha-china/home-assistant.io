---
title: "设置组音量"
action: heos.group_volume_set
domain: heos
description: "设置 HEOS 组的音量，同时保持成员音量比例。"
related_actions:
  - heos.group_volume_up
  - heos.group_volume_down
---

使用此操作来设置 HEOS 组的音量。它会保持组成员之间的相对平衡，因此原本比其他播放器更安静的播放器在调整后仍然更安静。您可以对加入该组的任何播放器调用此操作。

{% include actions/ui_header.md %}

要从自动化（automation）或脚本（script）中设置组音量：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择一个已加入该组的 HEOS 媒体播放器。
6. 在该目标显示的操作中，在 **Denon HEOS** 下，选择 **Set group volume**。
7. 设置您想要的 **Level**。
8. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Level:
  description: 要设置的音量，其中 0 表示无声，1 表示最大音量。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作引用为 `heos.group_volume_set`。一个基本示例如下所示：

{% example %}
action: |
  action: heos.group_volume_set
  target:
    entity_id: media_player.kitchen
  data:
    volume_level: 0.4
{% endexample %}

这会将 `media_player.kitchen` 所属的组设置为 40% 的音量。

### YAML 中的选项

{% options_yaml %}
volume_level:
  description: 要设置的音量，其中 0 表示无声，1 表示最大音量。
  required: true
  type: float
{% endoptions_yaml %}

{% include actions/targets.md domain="media_player" %}

## 了解更多

- 此操作会保持每个成员的相对音量。如果某个播放器原本设置得比其他播放器低，更改后它仍按比例保持较低。
- 您可以定位组中的任何播放器。整个组的音量都会被调整，而不仅仅是您定位的那个播放器。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
