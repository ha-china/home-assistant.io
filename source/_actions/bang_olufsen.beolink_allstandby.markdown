---
title: "Beolink 全部待机"
action: bang_olufsen.beolink_allstandby
domain: bang_olufsen
description: "将所有已连接的 Beolink 设备设为待机。"
related_actions:
  - bang_olufsen.beolink_leave
  - bang_olufsen.beolink_join
  - bang_olufsen.beolink_expand
---

**Bang & Olufsen：Beolink 全部待机** 动作会将所有连接到 [Beolink](https://support.bang-olufsen.com/hc/en-us/articles/4411572883089-What-is-Beolink-Multiroom) 体验的设备设为待机。

这适用于一次性关闭整个多房间（multiroom）分组，例如当你离开家时。

{% include actions/ui_header.md %}

要从自动化或脚本中将所有 Beolink 设备设为待机：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们会在被其他内容调用时运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 选择你想要控制的内容。在 **按目标** 下（参见 [目标](#targets)），选择你想要控制的 Bang & Olufsen 设备。你也可以选择一个区域、一个设备或一个标签。
6. 从该目标显示的动作中，在 **Bang & Olufsen** 下，选择 **Beolink 全部待机**。
7. 选择 **保存**。

此动作在 UI 中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，将此动作引用为 `bang_olufsen.beolink_allstandby`。一个基本示例如下所示：

{% example %}
action: |
  action: bang_olufsen.beolink_allstandby
  target:
    entity_id: media_player.beosound_balance_12345678
{% endexample %}

此动作没有其他选项。

{% include actions/targets.md domain="media_player" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
