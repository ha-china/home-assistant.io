---
title: "设置占用模式"
action: ecobee.set_occupancy_modes
domain: ecobee
description: "在 ecobee 温控器上启用或禁用 Smart Home/Away 和 Follow Me 模式。"
related_actions:
  - ecobee.set_dst_mode
  - ecobee.set_mic_mode
---

**ecobee: Set occupancy modes** 动作可在 ecobee 温控器上启用或禁用 Smart Home/Away 和 Follow Me 模式。

{% include actions/ui_header.md %}

要在自动化或脚本中设置占用模式：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标](#targets)），选择您想要更改的 ecobee 温控器。
6. 在该目标显示的动作中，在 **ecobee** 下，选择 **Set occupancy modes**。
7. 打开或关闭 **Auto away** 和 **Follow me**。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Auto away:
  description: 打开以启用 Smart Home/Away 模式。
  required: false
Follow me:
  description: 打开以启用 Follow Me 模式。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `ecobee.set_occupancy_modes`。一个基本示例如下：

{% example %}
action: |
  action: ecobee.set_occupancy_modes
  target:
    entity_id: climate.living_room
  data:
    auto_away: true
    follow_me: false
{% endexample %}

这将在 `climate.living_room` 上启用 Smart Home/Away 模式并禁用 Follow Me 模式。

### YAML 中的选项

{% options_yaml %}
auto_away:
  description: 设置为 `true` 以启用 Smart Home/Away 模式，或设置为 `false` 以禁用它。
  required: false
  type: boolean
  default: false
follow_me:
  description: 设置为 `true` 以启用 Follow Me 模式，或设置为 `false` 以禁用它。
  required: false
  type: boolean
  default: false
{% endoptions_yaml %}

{% include actions/targets.md domain="climate" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
