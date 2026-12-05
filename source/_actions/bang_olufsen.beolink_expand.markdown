---
title: "Beolink expand"
action: bang_olufsen.beolink_expand
domain: bang_olufsen
description: "将设备添加到当前的 Beolink 体验中。"
related_actions:
  - bang_olufsen.beolink_unexpand
  - bang_olufsen.beolink_join
  - bang_olufsen.beolink_leave
---

**Bang & Olufsen: Beolink expand** 动作会将一个或多个设备添加到目标设备正在主持的 [Beolink](https://support.bang-olufsen.com/hc/en-us/articles/4411572883089-What-is-Beolink-Multiroom) 体验中。

这可用于将设备上正在播放的音频扩展到其他房间。

{% include actions/ui_header.md %}

要从自动化或脚本中扩展 Beolink 体验：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您要控制的 Bang & Olufsen 设备。您也可以选择区域、设备或标签。
6. 在该目标显示的动作中，在 **Bang & Olufsen** 下，选择 **Beolink expand**。
7. 启用 **所有已发现的设备**，或输入要添加的 **Beolink JIDs**。两者只能设置其一。
8. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
All discovered:
  description: 将体验扩展到目标设备发现的所有设备。
  required: false
Beolink JIDs:
  description: 要添加到体验中的设备的 Beolink JID。
  required: false
{% endoptions_ui %}

请设置 **所有已发现的设备** 或 **Beolink JIDs** 之一，不要同时设置两者。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `bang_olufsen.beolink_expand`。一个基本示例如下：

{% example %}
action: |
  action: bang_olufsen.beolink_expand
  target:
    entity_id: media_player.beosound_balance_12345678
  data:
    all_discovered: true
{% endexample %}

这会将体验扩展到目标设备发现的每一台设备。

### YAML 中的选项

{% options_yaml %}
all_discovered:
  description: >
    将体验扩展到目标设备发现的所有设备。此选项与
    beolink_jids 只能设置其一，不要同时设置两者。
  required: false
  type: boolean
  default: false
beolink_jids:
  description: >
    要添加到体验中的设备的 Beolink JID。此选项与
    all_discovered 只能设置其一，不要同时设置两者。
  required: false
  type: list
{% endoptions_yaml %}

{% include actions/targets.md domain="media_player" %}

## 了解更多

- 使用其他 Bang & Olufsen 媒体播放器的实体 ID 作为 `group_members` 调用 `media_player.join` 动作，效果相同。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 扩展到特定设备

{% example %}
action: |
  action: bang_olufsen.beolink_expand
  target:
    entity_id: media_player.beosound_balance_12345678
  data:
    beolink_jids:
      - 1111.2222222.33333333@products.bang-olufsen.com
      - 4444.5555555.66666666@products.bang-olufsen.com
{% endexample %}

{% include actions/stuck.md %}

{% include actions/related.md %}
