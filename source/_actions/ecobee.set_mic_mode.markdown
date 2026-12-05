---
title: "设置麦克风模式"
action: ecobee.set_mic_mode
domain: ecobee
description: "启用或禁用 ecobee 4 温控器上的 Alexa 麦克风。"
related_actions:
  - ecobee.set_dst_mode
  - ecobee.set_occupancy_modes
---

**ecobee: Set mic mode** 动作可启用或禁用 Alexa 麦克风。此操作仅适用于 ecobee 4 温控器。

{% include actions/ui_header.md %}

要在自动化或脚本中设置麦克风模式：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标](#targets)），选择您想要更改的 ecobee 温控器。
6. 在该目标显示的动作中，在 **ecobee** 下，选择 **Set mic mode**。
7. 打开或关闭 **Mic enabled**。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Mic enabled:
  description: 打开以启用 Alexa 麦克风。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `ecobee.set_mic_mode`。一个基本示例如下：

{% example %}
action: |
  action: ecobee.set_mic_mode
  target:
    entity_id: climate.living_room
  data:
    mic_enabled: true
{% endexample %}

这将在 `climate.living_room` 上启用 Alexa 麦克风。

### YAML 中的选项

{% options_yaml %}
mic_enabled:
  description: 设置为 `true` 以启用 Alexa 麦克风，或设置为 `false` 以禁用它。
  required: true
  type: boolean
  default: true
{% endoptions_yaml %}

{% include actions/targets.md domain="climate" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
