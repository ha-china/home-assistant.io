---
title: "调高分组音量"
action: heos.group_volume_up
domain: heos
description: "将 HEOS 分组的音量调高一档。"
related_actions:
  - heos.group_volume_down
  - heos.group_volume_set
---

使用此动作（action）将 HEOS 分组的音量调高一档，同时保持分组内各成员之间的相对平衡。您可以对加入该分组的任意播放器调用此动作。

{% include actions/ui_header.md %}

要在自动化（automation）或脚本（script）中调高分组音量：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择一个已加入该分组的 HEOS 媒体播放器。
6. 在该目标显示的动作中，在 **Denon HEOS** 下，选择 **Turn up group volume**。
7. 选择 **Save**。

### 界面中的选项

此动作在界面中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `heos.group_volume_up`。一个基本示例如下：

{% example %}
action: |
  action: heos.group_volume_up
  target:
    entity_id: media_player.kitchen
{% endexample %}

这会调高 `media_player.kitchen` 所属分组的音量。

{% include actions/targets.md domain="media_player" %}

## 了解更多

- 每次调整都会保持各成员的相对音量，因此分组始终保持平衡。
- 若要设置精确的音量等级而不是逐级调整，请使用 [Set group volume](/home-assistant/actions/heos.group_volume_set/)。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
