---
title: "调低组音量"
action: heos.group_volume_down
domain: heos
description: "将 HEOS 组的音量调低一档。"
related_actions:
  - heos.group_volume_up
  - heos.group_volume_set
---

使用此动作可将 HEOS 组的音量调低一档，同时保持组内各成员之间的相对平衡。你可以在任何已加入该组的播放器上调用它。

{% include actions/ui_header.md %}

要从自动化或脚本中调低组音量：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器。它们在被其他对象调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择你想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择已加入该组的 HEOS 媒体播放器。
6. 从该目标显示的动作中，在 **Denon HEOS** 下，选择 **调低组音量**。
7. 选择 **保存**。

### UI 中的选项

此动作在 UI 中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，将此动作引用为 `heos.group_volume_down`。一个基本示例如下：

{% example %}
action: |
  action: heos.group_volume_down
  target:
    entity_id: media_player.kitchen
{% endexample %}

这会调低 `media_player.kitchen` 所属组的音量。

{% include actions/targets.md domain="media_player" %}

## 须知

- 该步进会保持每个成员的相对音量，因此组内始终保持平衡。
- 要设置精确的音量级别而非步进调节，请使用[设置组音量](/home-assistant/actions/heos.group_volume_set/)。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
