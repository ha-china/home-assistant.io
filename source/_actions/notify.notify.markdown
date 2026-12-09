---
title: "发送通知"
action: notify.notify
domain: notify
description: "向选定的目标发送通知消息。"
related_actions:
  - notify.send_message
  - notify.persistent_notification
---

**发送通知**动作通过旧版 notify 动作发送消息。当某个 notify 集成尚未迁移到 notify 实体（entity），或者现有自动化仍在使用通用的 `notify.notify` 动作时，可以使用它。

如果可能，请选择一个特定的 notify 实体，并改用[发送通知消息](/home-assistant/actions/notify.send_message/)。明确的目标能让消息的去向更清晰。

{% include actions/ui_header.md %}

要从自动化或脚本中发送通知：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建**来新建一个。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择**发送通知**。
6. 在**消息**中输入通知文本。
7. _可选_：在**标题**中输入通知的标题。
8. _可选_：如果 notify 集成支持这些字段，可以使用**目标**或**数据**。
9. 选择**保存**。

### UI 中的选项

{% options_ui %}
Message:
  description: 通知的消息正文。
  required: true
Title:
  description: 通知的标题。
  required: false
Target:
  description: 某些集成允许您指定哪些接收者会收到通知。支持情况和可接受的值取决于 notify 集成。
  required: false
Data:
  description: 为提供扩展通知功能的集成提供的附加数据。支持情况和可接受的值取决于 notify 集成。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `notify.notify`。一个基本示例如下：

{% example %}
action: |
  action: notify.notify
  data:
    message: "The garage door has been open for 10 minutes."
{% endexample %}

这会通过 Home Assistant 找到的第一个 notify 动作发送消息。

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
target:
  description: >
    可选的接收目标。支持情况和可接受的值取决于 notify 集成。
  required: false
  type: list
data:
  description: >
    为提供扩展通知功能的集成提供的附加数据。支持情况和可接受的值取决于 notify 集成。
  required: false
  type: map
{% endoptions_yaml %}

## 值得了解

- `notify.notify` 是 Home Assistant 找到的第一个 notify 动作的简写。它可能不会把消息发送到您期望的地方。
- 如果有可用的特定动作，例如配合 notify 实体使用的 `notify.send_message`，请优先使用。
- `target` 和 `data` 字段因集成而异。添加它们之前，请查阅您所使用的 notify 集成的文档。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：发送通用提醒通知

每个工作日早上通过通用 notify 动作发送一条提醒。

- **触发器**：时间：08:00
- **条件**：时间
  - **星期几**：星期一、星期二、星期三、星期四、星期五
- **动作**：发送通知
  - **消息**：记得查看今天的日历。

{% details "工作日提醒通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Send a weekday reminder notification"
  triggers:
    - trigger: time
      at: "08:00:00"
  conditions:
    - condition: time
      weekday:
        - mon
        - tue
        - wed
        - thu
        - fri
  actions:
    - action: notify.notify
      data:
        message: "Remember to check today's calendar."
{% endexample %}

{% enddetails %}

### 自动化：检测到移动时发送通用通知

当家中无人时检测到移动，则发送通知。

- **触发器**：状态改变
  - **实体**：走廊移动传感器（`binary_sensor.hall_motion`）
  - **到**：开启
- **条件**：状态
  - **实体**：Paulus（`person.paulus`）
  - **状态**：不在家
- **动作**：发送通知
  - **标题**：检测到移动
  - **消息**：家中无人时检测到走廊有移动。

{% details "移动通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Send a motion notification when nobody is home"
  triggers:
    - trigger: state
      entity_id: binary_sensor.hall_motion
      to: "on"
  conditions:
    - condition: state
      entity_id: person.paulus
      state: not_home
  actions:
    - action: notify.notify
      data:
        title: "Motion detected"
        message: "Hall motion was detected while nobody was home."
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
