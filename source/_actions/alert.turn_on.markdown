---
title: "打开"
action: alert.turn_on
domain: alert
description: "移除警报的确认状态，使其重新发送通知。"
related_actions:
  - alert.turn_off
  - alert.toggle
---

使用此动作可以撤销对[警报](/home-assistant/integrations/alert/)的确认。如果警报所警告的问题仍然存在，警报将重新发送通知。

警报会恢复为 `on` 状态。

{% include actions/ui_header.md %}

要从自动化或脚本中重新打开警报：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Alert: Turn on**。
6. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择该警报。您也可以选择一个区域、设备或标签。
7. 选择 **保存**。

### 用户界面中的选项

此动作在用户界面中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `alert.turn_on`。一个基本示例如下：

{% example %}
action: |
  action: alert.turn_on
  target:
    entity_id: alert.garage_door
{% endexample %}

这会重新打开 `alert.garage_door` 警报。

### YAML 中的选项

此动作在 YAML 中没有其他选项。

{% include actions/targets.md %}

## 了解更多

- 通知会在下一个计划提醒时间恢复，而不是立即恢复。
- 如果警报未处于活动状态，此动作没有任何效果。
- 要使警报静音，请使用[关闭](/home-assistant/actions/alert.turn_off/)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：离开时重新打开警报

您在家时确认了车库门警报。当您离开时，如果门仍然开着，您希望再次收到提醒。

- **触发器**：离开地理区域（Zone left）
  - **目标**：您
  - **地理区域**：Home
- **动作**：Alert: Turn on
  - **目标**：车库门警报

{% details "离开时重新打开警报的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn the garage door alert back on when I leave"
  triggers:
    - trigger: zone.left
      target:
        entity_id: person.you
      options:
        zone: zone.home
  actions:
    - action: alert.turn_on
      target:
        entity_id: alert.garage_door
{% endexample %}

{% enddetails %}

### 自动化：就寝时重新打开已确认的警报

如果您在白天确认了车库门警报，而晚上门仍然开着，此自动化会在 22:00 重新打开警报。

- **触发器**：时间
  - **在时间**：22:00
- **条件**：状态
  - **实体**：车库门警报
  - **状态**：Off
- **动作**：Alert: Turn on
  - **目标**：车库门警报

{% details "就寝时重新打开警报的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn the garage door alert back on at bedtime"
  triggers:
    - trigger: time
      at: "22:00:00"
  conditions:
    - condition: state
      entity_id: alert.garage_door
      state: "off"
  actions:
    - action: alert.turn_on
      target:
        entity_id: alert.garage_door
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
