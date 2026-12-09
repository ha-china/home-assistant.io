---
title: "关闭"
action: alert.turn_off
domain: alert
description: "确认一个警报，使其停止发送通知。"
related_actions:
  - alert.turn_on
  - alert.toggle
---

使用此动作来确认一个[警报](/home-assistant/integrations/alert/)。即使它所警告的问题仍然存在，该警报也会停止发送重复的通知。例如，你已经知道车库门是开着的，不需要更多的提醒。

已确认的警报的状态为 `off`。在仪表盘上选择警报实体的开关也能达到同样的效果。

{% include actions/ui_header.md %}

要从自动化或脚本中确认一个警报：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新的自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他东西调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Alert: Turn off**。
6. 选择你想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择该警报。你也可以选择一个区域、设备或标签。
7. 选择 **保存**。

### 界面中的选项

此动作在界面中没有额外的选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `alert.turn_off`。一个基本示例如下：

{% example %}
action: |
  action: alert.turn_off
  target:
    entity_id: alert.garage_door
{% endexample %}

这会确认 `alert.garage_door` 警报。

### YAML 中的选项

此动作在 YAML 中没有额外的选项。

{% include actions/targets.md %}

## 需要了解的信息

- 确认只在警报处于活动状态时有效。下次警报再次启动时，它会重新发送通知。
- 当问题解决后，如果警报有完成消息，你仍然会收到它。
- 如果警报设置为 `can_acknowledge: false`，则无法被确认，此动作会因错误而失败。
- 要重新开始发送通知，请使用[打开](/home-assistant/actions/alert.turn_on/)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：从手机通知中确认警报

你的警报会向你的手机发送一条带有 **确认** 按钮的通知。当你选择该按钮时，此自动化会确认该警报，这样你就不会再收到提醒。该通知必须包含 ID 为 `ACKNOWLEDGE_GARAGE` 的动作，参见[伴侣应用文档](https://companion.home-assistant.io/docs/notifications/actionable-notifications/)。

- **触发器**：收到手动事件
  - **事件类型**：`mobile_app_notification_action`
  - **事件数据**：`action: ACKNOWLEDGE_GARAGE`
- **动作**：Alert: Turn off
  - **目标**：车库门警报

{% details "从手机通知中确认警报的 YAML 示例" %}

{% example %}
automation: |
  alias: "Acknowledge the garage door alert from my phone"
  triggers:
    - trigger: event
      event_type: mobile_app_notification_action
      event_data:
        action: ACKNOWLEDGE_GARAGE
  actions:
    - action: alert.turn_off
      target:
        entity_id: alert.garage_door
{% endexample %}

{% enddetails %}

### 自动化：到家时使车库门警报静音

当你到家时，你可以自己查看车库门是否开着，因此不需要更多的提醒。此自动化会在你到达时确认车库门警报。

- **触发器**：进入地理位置区域
  - **目标**：你
  - **地理位置区域**：Home
- **动作**：Alert: Turn off
  - **目标**：车库门警报

{% details "到家时使警报静音的 YAML 示例" %}

{% example %}
automation: |
  alias: "Silence the garage door alert when I get home"
  triggers:
    - trigger: zone.entered
      target:
        entity_id: person.you
      options:
        zone: zone.home
  actions:
    - action: alert.turn_off
      target:
        entity_id: alert.garage_door
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
