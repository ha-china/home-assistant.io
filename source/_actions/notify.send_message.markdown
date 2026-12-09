---
title: "发送通知消息"
action: notify.send_message
domain: notify
description: "向一个或多个 notify 实体发送通知消息。"
related_actions:
  - notify.persistent_notification
  - notify.notify
---

**发送通知消息**动作会向一个或多个 notify {% term entities %} 发送消息。当你希望自动化或脚本向手机、浏览器、扬声器或其他提供 notify 实体的通知目标发送消息时，可以使用它。

这是 notify 实体的推荐动作。它让你可以像选择其他 Home Assistant 实体一样选择目标：按实体、设备、区域（area）、楼层或标签。

{% include actions/ui_header.md %}

要从自动化或脚本发送通知：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建**来新建一个。
3. 如果你正在设置新的自动化，请在**当…时**部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 选择你想要控制的对象。在**按目标**下（参见[目标](#targets)），选择应接收消息的 notify 实体、设备、区域、楼层或标签。
6. 在该目标显示的动作中，选择**发送通知消息**。
7. 在**消息**中，输入通知文本。
8. _可选_：在**标题**中，如果所选的 notify 实体支持标题，则输入通知的标题。
9. 选择**保存**。

### UI 中的选项

{% options_ui %}
Message:
  description: 你的通知消息。
  required: true
Title:
  description: 通知消息的标题。此字段仅对支持通知标题的 notify 实体显示。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `notify.send_message`。一个基本示例如下：

{% example %}
action: |
  action: notify.send_message
  target:
    entity_id: notify.my_device
  data:
    message: "The garage door has been open for 10 minutes."
{% endexample %}

这会将消息发送到 `notify.my_device`。

### YAML 中的选项

{% options_yaml %}
message:
  description: >
    Your notification message.
  required: true
  type: string
title:
  description: >
    Title for your notification message. This field is used only by notify entities that support notification titles.
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- 此动作以 notify 实体为目标。如果某个集成仍然只提供旧版 notify 动作，请改用该集成的动作。
- **标题**字段仅对支持标题的 notify 实体可用。如果目标不支持标题，Home Assistant 将发送不带标题的消息。
- 消息发送后，notify 实体的状态会更新为消息最后一次发送的日期和时间。
- 如果想在 Home Assistant 界面中显示通知，请使用[发送持久通知](/home-assistant/actions/notify.persistent_notification/)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：车库门保持打开时发送通知

如果车库门保持打开 10 分钟，则向你的手机发送一条消息。

- **触发器**：状态改变
  - **实体**：车库门（`binary_sensor.garage_door`）
  - **到**：On
  - **持续至少**：00:10:00
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）
  - **消息**：车库门已打开 10 分钟。

{% details "车库门通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify when the garage door stays open"
  triggers:
    - trigger: state
      entity_id: binary_sensor.garage_door
      to: "on"
      for: "00:10:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          The garage door has been open for 10 minutes.
{% endexample %}

{% enddetails %}

### 自动化：有人到家时发送通知

当天黑后有人到家时，向你的设备发送一条简短消息。

- **触发器**：状态改变
  - **实体**：Paulus（`person.paulus`）
  - **到**：Home
- **条件**：太阳已落山
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）
  - **消息**：Paulus 到家了。

{% details "到家通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify when Paulus arrives home after dark"
  triggers:
    - trigger: state
      entity_id: person.paulus
      to: home
  conditions:
    - condition: sun.is_set
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Paulus arrived home."
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
