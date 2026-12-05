---
title: "Beolink 加入"
action: bang_olufsen.beolink_join
domain: bang_olufsen
description: "加入一个 Beolink 体验。"
related_actions:
  - bang_olufsen.beolink_expand
  - bang_olufsen.beolink_leave
  - bang_olufsen.beolink_allstandby
---

**Bang & Olufsen: Beolink 加入**动作可让 Bang & Olufsen 设备加入一个正在进行的 [Beolink](https://support.bang-olufsen.com/hc/en-us/articles/4411572883089-What-is-Beolink-Multiroom) 多房间体验。

这适用于将一台设备与已经在播放的其他设备分组，让相同的音频在另一个房间播放。

{% include actions/ui_header.md %}

要从自动化或脚本中加入 Beolink 体验：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你在创建新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择你要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择你要控制的 Bang & Olufsen 设备。你也可以选择一个区域、设备或标签。
6. 在该目标显示的动作中，在 **Bang & Olufsen** 下，选择 **Beolink 加入**。
7. 可选：设置 **Beolink JID** 和 **音源**，以加入特定的体验或音源。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Beolink JID:
  description: 要加入的体验的 Beolink JID。留空则加入最近的活跃体验。
  required: false
Source:
  description: 要加入的音源。具体行为因硬件平台而异。设置音源时必须提供 Beolink JID。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `bang_olufsen.beolink_join`。一个基本示例如下：

{% example %}
action: |
  action: bang_olufsen.beolink_join
  target:
    entity_id: media_player.beosound_balance_12345678
{% endexample %}

不带任何数据时，将加入最近的活跃 Beolink 体验。重复调用会在可用设备之间循环切换。

### YAML 中的选项

{% options_yaml %}
beolink_jid:
  description: >
    要加入的体验的 Beolink JID。留空则加入最近的活跃体验。
  required: false
  type: string
source_id:
  description: >
    要加入的音源。具体行为因硬件平台而异。设置音源时必须提供 Beolink
    JID。可选值：beoradio、deezer、spotify、tidal、radio、tp1、tp2、cd、aux_a 或 ph。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="media_player" %}

## 了解更多

- 在 `media_player.join` 动作中以空的 `group_members` 列表调用该动作具有相同的效果。
- 可用的音源取决于你要加入的设备的硬件平台：
  - ASE：`beoradio`
  - ASE 和 Mozart：`deezer`、`spotify`
  - Mozart：`tidal`
  - Beolink Converter NL/ML：`radio`、`tp1`、`tp2`、`cd`、`aux_a`、`ph`

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 加入特定的 Beolink 体验

{% example %}
action: |
  action: bang_olufsen.beolink_join
  target:
    entity_id: media_player.beosound_balance_12345678
  data:
    beolink_jid: 1111.2222222.33333333@products.bang-olufsen.com
{% endexample %}

### 在 Beolink Converter NL/ML 上加入收音机音源

{% example %}
action: |
  action: bang_olufsen.beolink_join
  target:
    entity_id: media_player.beosound_balance_12345678
  data:
    beolink_jid: 1111.2222222.33333333@products.bang-olufsen.com
    source_id: radio
{% endexample %}

{% include actions/stuck.md %}

{% include actions/related.md %}
