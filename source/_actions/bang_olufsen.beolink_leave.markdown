---
title: "Beolink 离开"
action: bang_olufsen.beolink_leave
domain: bang_olufsen
description: "离开一个 Beolink 体验。"
related_actions:
  - bang_olufsen.beolink_join
  - bang_olufsen.beolink_allstandby
  - bang_olufsen.beolink_unexpand
---

**Bang & Olufsen：Beolink 离开** 动作会让目标 Bang & Olufsen 设备离开它所参与的 [Beolink](https://support.bang-olufsen.com/hc/en-us/articles/4411572883089-What-is-Beolink-Multiroom) 体验。

这非常适合将单台设备从多房间组中移出。

{% include actions/ui_header.md %}

要从自动化或脚本中离开 Beolink 体验：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器。它们在其他内容调用它们时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择你想要控制的内容。在 **按目标** 下（参见[目标](#targets)），选择你想要控制的 Bang & Olufsen 设备。你也可以选择一个区域、一个设备或一个标签。
6. 从为该目标显示的动作中，在 **Bang & Olufsen** 下选择 **Beolink 离开**。
7. 选择 **保存**。

此动作在 UI 中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `bang_olufsen.beolink_leave`。一个基本示例如下所示：

{% example %}
action: |
  action: bang_olufsen.beolink_leave
  target:
    entity_id: media_player.beosound_balance_12345678
{% endexample %}

此动作没有其他选项。

{% include actions/targets.md domain="media_player" %}

## 须知

- 对设备调用 `media_player.unjoin` 动作具有相同的效果。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
