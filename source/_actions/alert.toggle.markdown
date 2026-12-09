---
title: "切换"
action: alert.toggle
domain: alert
description: "确认提醒，如果该提醒已被确认，则取消确认。"
related_actions:
  - alert.turn_off
  - alert.turn_on
---

使用此动作可在已确认和未确认之间切换[提醒](/home-assistant/integrations/alert/)。如果提醒正在发送通知，它会被确认并停止发送。如果它已经被确认，则会重新开始发送通知。

{% include actions/ui_header.md %}

要从自动化或脚本中切换提醒：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们会在其他对象调用它们时运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Alert: Toggle**。
6. 选择你想要控制的内容。在 **按目标** 下（参见[目标](#targets)），选择该提醒。你也可以选择区域、设备或标签。
7. 选择 **保存**。

### UI 中的选项

此动作在 UI 中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `alert.toggle`。一个基本示例如下：

{% example %}
action: |
  action: alert.toggle
  target:
    entity_id: alert.garage_door
{% endexample %}

这会切换 `alert.garage_door` 提醒。

### YAML 中的选项

此动作在 YAML 中没有其他选项。

{% include actions/targets.md %}

## 须知

- 确认仅在提醒处于活动状态期间有效。下次提醒启动时，它会再次发送通知。
- 如果提醒设置为 `can_acknowledge: false`，将其切换为已确认会失败并报错。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：使用 NFC 标签切换提醒

将 NFC 标签放在前门旁边。扫描它会确认车库门提醒，再次扫描则会将提醒重新开启。

- **触发器**：标签
  - **标签**：前门标签
- **动作**：Alert: Toggle
  - **目标**：车库门提醒

{% details "使用 NFC 标签切换提醒的 YAML 示例" %}

{% example %}
automation: |
  alias: "Toggle the garage door alert with the front door tag"
  triggers:
    - trigger: tag
      tag_id: "A7-6B-90-5F"
  actions:
    - action: alert.toggle
      target:
        entity_id: alert.garage_door
{% endexample %}

{% enddetails %}

### 自动化：从手机通知切换提醒

你的提醒通知中有一个 ID 为 `TOGGLE_LEAK_ALERT` 的按钮。选择它可在已确认和活动状态之间切换漏水提醒。

- **触发器**：收到手动事件
  - **事件类型**：`mobile_app_notification_action`
  - **事件数据**：`action: TOGGLE_LEAK_ALERT`
- **动作**：Alert: Toggle
  - **目标**：漏水提醒

{% details "从手机通知切换提醒的 YAML 示例" %}

{% example %}
automation: |
  alias: "Toggle the water leak alert from my phone"
  triggers:
    - trigger: event
      event_type: mobile_app_notification_action
      event_data:
        action: TOGGLE_LEAK_ALERT
  actions:
    - action: alert.toggle
      target:
        entity_id: alert.water_leak
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
