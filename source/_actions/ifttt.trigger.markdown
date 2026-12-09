---
title: "触发器"
action: ifttt.trigger
domain: ifttt
description: "向 IFTTT 发送一个事件，以启动你的 IFTTT applet。"
related_actions:
  - ifttt.push_alarm_state
---

使用此动作向 [IFTTT](/home-assistant/integrations/ifttt/) 发送事件。在 IFTTT 中，带有 **Webhooks** 触发器的 applet 会监听该事件并运行其动作，例如发送通知或向电子表格添加一行。你可以随事件一起发送最多三个值，供 applet 使用。

仅当你将 IFTTT 密钥添加到 {% term "`configuration.yaml`" %} 文件后，此动作才可用。请参阅[向 IFTTT 发送事件](/home-assistant/integrations/ifttt/#sending-events-to-ifttt)。

{% include actions/ui_header.md %}

要从自动化或脚本向 IFTTT 发送事件：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **IFTTT: Trigger**。
6. 在 **Event** 中，输入你的 IFTTT applet 所监听的事件名称。
7. 可选：在 **Value 1**、**Value 2** 和 **Value 3** 中输入最多三个值。
8. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示你选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Event:
  description: 要发送的事件名称。它必须与你的 IFTTT applet 中 Webhooks 触发器的事件名称匹配。
  required: true
Value 1:
  description: 随事件一起发送的一个值。你的 applet 可以将其用作 `Value1`。
  required: false
Value 2:
  description: 随事件一起发送的第二个值。你的 applet 可以将其用作 `Value2`。
  required: false
Value 3:
  description: 随事件一起发送的第三个值。你的 applet 可以将其用作 `Value3`。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `ifttt.trigger`。一个基本示例如下：

{% example %}
action: |
  action: ifttt.trigger
  data:
    event: home_assistant_started
    value1: "Hello from Home Assistant"
{% endexample %}

这会向 IFTTT 发送 `home_assistant_started` 事件。

### YAML 中的选项

YAML 中有一个用户界面中不可用的额外选项：`target`，用于选择将事件发送到哪些 IFTTT 密钥。

{% options_yaml %}
event:
  description: 要发送的事件名称。它必须与你的 IFTTT applet 中 Webhooks 触发器的事件名称匹配。
  required: true
  type: string
value1:
  description: 随事件一起发送的一个值。
  required: false
  type: string
value2:
  description: 随事件一起发送的第二个值。
  required: false
  type: string
value3:
  description: 随事件一起发送的第三个值。
  required: false
  type: string
target:
  description: 要将事件发送到的 IFTTT 密钥名称，或密钥名称列表。仅在你设置了[多个 IFTTT 密钥](/home-assistant/integrations/ifttt/#multiple-ifttt-keys)时才有用。如果省略，事件将发送到你所有的密钥。
  required: false
  type: [string, list]
{% endoptions_yaml %}

## 了解更多

- 如果 `target` 中的密钥名称在你的配置中不存在，Home Assistant 会记录一个错误并跳过该密钥。
- 如果无法连接到 IFTTT，该动作将失败并报错。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在 Home Assistant 启动时通知 IFTTT

每次 Home Assistant 启动时向 IFTTT 发送一个事件。在 IFTTT 中，带有针对 `home_assistant_started` 事件的 **Webhooks** 触发器的 applet 随后可以向你发送通知。

- **触发器**：Home Assistant
  - **Event**：Start
- **动作**：IFTTT: Trigger
  - **Event**：`home_assistant_started`
  - **Value 1**：`Home Assistant is up and running`

{% details "YAML example for telling IFTTT when Home Assistant starts" %}

{% example %}
automation: |
  alias: "Tell IFTTT when Home Assistant starts"
  triggers:
    - trigger: homeassistant
      event: start
  actions:
    - action: ifttt.trigger
      data:
        event: home_assistant_started
        value1: "Home Assistant is up and running"
{% endexample %}

{% enddetails %}

### 自动化：在前门打开时通知 IFTTT

当前门打开时向 IFTTT 发送一个事件，例如使用 IFTTT applet 将其记录到电子表格中。

- **触发器**：State changed
  - **实体**：Front door (`binary_sensor.front_door`)
  - **To**：Open
- **动作**：IFTTT: Trigger
  - **Event**：`front_door_opened`
  - **Value 1**：`Front door`

{% details "YAML example for telling IFTTT when the front door opens" %}

{% example %}
automation: |
  alias: "Tell IFTTT when the front door opens"
  triggers:
    - trigger: state
      entity_id: binary_sensor.front_door
      to: "on"
  actions:
    - action: ifttt.trigger
      data:
        event: front_door_opened
        value1: "Front door"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
