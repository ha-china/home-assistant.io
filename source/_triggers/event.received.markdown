---
title: "事件接收"
trigger: event.received
domain: event
description: "当一个或多个事件实体接收到匹配的事件类型时触发。"
related_triggers:
  - event
  - state
  - doorbell.rang
  - button.pressed
  - button.held
  - button.hold_ended
---

**事件接收**（Event received）触发器会在物理事件实体——例如门铃、遥控器按钮或运动传感器——检测到特定类型的事件时运行自动化。当你想要对特定事件类型（如门铃响铃或双击）做出反应，而不是对实体的任何状态变化做出反应时，可以使用它。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 选择你想要监控的对象。在 **By target** 下（参见[目标](#targets)），选择你想要监控的区域、楼层、设备、标签或实体。
5. 从该目标显示的触发器中，选择 **Event received**。
6. 在 **Event type** 下，选择一个或多个你想要匹配的事件类型。
7. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Event type:
  description: "用于触发的事件类型。选择一个或多个类型。可用类型取决于目标实体。必填。"
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `event.received`。一个基本示例如下：

{% example %}
trigger: |
  trigger: event.received
  target:
    entity_id: event.front_door_doorbell
  options:
    event_type:
      - ring
{% endexample %}

每当 `event.front_door_doorbell` 接收到 `ring` 事件时，此触发器就会触发。

### YAML 中的选项

YAML 使用 `options` 映射来配置触发器特定的设置。

{% options_yaml %}
event_type:
  description: "要匹配的一个或多个事件类型。可用的事件类型取决于目标实体。多个类型时使用列表。"
  required: true
  type: string
{% endoptions_yaml %}

{% include triggers/targets.md %}

## 了解更多

- 使用支持你想要选择的事件类型的事件实体。
- 此触发器仅在实体接收到指定事件类型之一时触发。实体变为 **Unavailable** 或 **Unknown** 不会触发此触发器。
- 你可以在单个触发器中选择多个事件类型，以便对其中任何一个做出反应。
- 若要在实体发生任何事件类型时触发，请改用[**状态改变**触发器](/home-assistant/docs/automation/trigger/#state-trigger)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：门铃响铃时发送通知

使用此自动化，每当有人按下你的门铃时，你的手机上就会收到一条消息。

- **触发器**：事件接收
  - **目标**：前门门铃（`event.front_door_doorbell`）
  - **事件类型**：Ring
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "YAML example for a doorbell ring notification" %}

{% example %}
automation: |
  - alias: "Notify me when the doorbell rings"
    triggers:
      - trigger: event.received
        target:
          entity_id: event.front_door_doorbell
        options:
          event_type:
            - ring
    actions:
      - action: notify.send_message
        target:
          entity_id: notify.my_device
        data:
          message: "Someone is at the front door."
{% endexample %}

{% enddetails %}

### 自动化：遥控器被双击时开启场景

使用此自动化，当遥控器按钮被按下两次时激活场景。

- **触发器**：事件接收
  - **目标**：客厅遥控器（`event.living_room_remote_on_button`）
  - **事件类型**：Double press
- **动作**：激活场景

{% details "YAML example for activating a scene on a remote double press" %}

{% example %}
automation: |
  - alias: "Activate movie scene on remote double press"
    triggers:
      - trigger: event.received
        target:
          entity_id: event.living_room_remote_on_button
        options:
          event_type:
            - double_short_release
    actions:
      - action: scene.turn_on
        target:
          entity_id: scene.living_room_movie
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
