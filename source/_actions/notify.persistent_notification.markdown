---
title: "发送持久通知"
action: notify.persistent_notification
domain: notify
description: "发送一条在通知面板中可见的通知。"
related_actions:
  - notify.send_message
  - notify.notify
---

**发送持久通知**动作会在 Home Assistant 界面中显示一条通知。适用于您希望在 Home Assistant 中保持可见、直到有人将其关闭的消息。

持久通知适用于本地提醒、维护消息以及其他应保留在通知面板中的信息。

{% include actions/ui_header.md %}

要从自动化或脚本中发送持久通知：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建**来新建一个。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择**发送持久通知**。
6. 在**消息**中输入通知文本。
7. _可选_：在**标题**中输入通知的标题。
8. _可选_：在**数据**中添加集成特定的数据，例如通知 ID。
9. 选择**保存**。

### 界面中的选项

{% options_ui %}
Message:
  description: 通知的消息正文。
  required: true
Title:
  description: 通知的标题。
  required: false
Data:
  description: 通知的附加数据。您可以包含 `notification_id` 来更新现有通知，而不是创建新通知。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `notify.persistent_notification`。一个基本示例如下：

{% example %}
action: |
  action: notify.persistent_notification
  data:
    title: "Reminder"
    message: "Check the laundry."
{% endexample %}

这会在 Home Assistant 通知面板中显示一条通知。

### YAML 中的选项

{% options_yaml %}
message:
  description: >
    通知的消息正文。
  required: true
  type: string
title:
  description: >
    通知的标题。
  required: false
  type: string
data:
  description: >
    通知的附加数据。您可以包含 `notification_id` 来更新现有通知，而不是创建新通知。
  required: false
  type: map
{% endoptions_yaml %}

## 了解更多

- 持久通知显示在 Home Assistant 通知面板中，而不是作为手机或浏览器上的推送通知。
- 持久通知会一直可见，直到有人将其关闭，或其他动作更新或移除它。
- 如果您在 `data` 中包含 `notification_id`，Home Assistant 会更新具有该 ID 的现有通知，而不是创建新通知。
- 要向通知（notify）实体发送消息，请使用[发送通知消息](/home-assistant/actions/notify.send_message/)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：检测到漏水时显示通知

当漏水传感器检测到水分时，在 Home Assistant 中显示一条通知。

- **触发器**：状态改变
  - **实体**：厨房漏水传感器（`binary_sensor.kitchen_leak`）
  - **到**：On
- **动作**：发送持久通知
  - **标题**：检测到漏水
  - **消息**：厨房漏水传感器检测到水分。

{% details "漏水通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Show a kitchen leak notification"
  triggers:
    - trigger: state
      entity_id: binary_sensor.kitchen_leak
      to: "on"
  actions:
    - action: notify.persistent_notification
      data:
        title: "Water leak detected"
        message: "The kitchen leak sensor detected moisture."
{% endexample %}

{% enddetails %}

### 自动化：保持一条漏水通知持续更新

如果漏水传感器报告有水分，则使用相同的通知 ID 显示或更新一条持久通知。

- **触发器**：状态改变
  - **实体**：厨房漏水传感器（`binary_sensor.kitchen_leak`）
  - **到**：On
- **动作**：发送持久通知
  - **标题**：检测到漏水
  - **消息**：厨房漏水传感器检测到水分。
  - **数据**：`notification_id: kitchen_leak`

{% details "更新一条漏水通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Show a kitchen leak notification"
  triggers:
    - trigger: state
      entity_id: binary_sensor.kitchen_leak
      to: "on"
  actions:
    - action: notify.persistent_notification
      data:
        title: "Water leak detected"
        message: "The kitchen leak sensor detected moisture."
        data:
          notification_id: kitchen_leak
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
