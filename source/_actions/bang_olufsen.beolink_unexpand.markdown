---
title: "Beolink unexpand"
action: bang_olufsen.beolink_unexpand
domain: bang_olufsen
description: "从当前的 Beolink 体验中移除设备。"
related_actions:
  - bang_olufsen.beolink_expand
  - bang_olufsen.beolink_leave
  - bang_olufsen.beolink_join
---

**Bang & Olufsen: Beolink unexpand** 动作会将一个或多个设备从目标设备正在承载的 [Beolink](https://support.bang-olufsen.com/hc/en-us/articles/4411572883089-What-is-Beolink-Multiroom) 体验中移除。

这适用于在多房间（multiroom）分组中移除某个特定房间，同时让其余房间继续播放。

{% include actions/ui_header.md %}

要在自动化或脚本中从 Beolink 体验中移除设备：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见 [目标](#targets)），选择您想要控制的 Bang & Olufsen 设备。您也可以选择一个区域、一个设备或一个标签。
6. 在该目标显示的动作中，在 **Bang & Olufsen** 下，选择 **Beolink unexpand**。
7. 输入要移除的 **Beolink JIDs**。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Beolink JIDs:
  description: 要从体验中移除的设备的 Beolink JID。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `bang_olufsen.beolink_unexpand`。一个基本示例如下：

{% example %}
action: |
  action: bang_olufsen.beolink_unexpand
  target:
    entity_id: media_player.beosound_balance_12345678
  data:
    beolink_jids:
      - 1111.2222222.33333333@products.bang-olufsen.com
{% endexample %}

这会将给定的设备从体验中移除。

### YAML 中的选项

{% options_yaml %}
beolink_jids:
  description: >
    要从体验中移除的设备的 Beolink JID。
  required: true
  type: list
{% endoptions_yaml %}

{% include actions/targets.md domain="media_player" %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 移除多个设备

{% example %}
action: |
  action: bang_olufsen.beolink_unexpand
  target:
    entity_id: media_player.beosound_balance_12345678
  data:
    beolink_jids:
      - 1111.2222222.33333333@products.bang-olufsen.com
      - 4444.5555555.66666666@products.bang-olufsen.com
{% endexample %}

{% include actions/stuck.md %}

{% include actions/related.md %}
