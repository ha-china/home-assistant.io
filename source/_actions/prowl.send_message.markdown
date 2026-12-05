---
title: "发送消息"
action: prowl.send_message
domain: prowl
description: "发送 Prowl 推送通知。可选择设置优先级以及一个在选中通知时打开的 URL。"
since: "2026.11"
related_actions:
  - notify.send_message
---

**发送消息**动作通过 Prowl 向您的 iOS 设备发送推送通知。您可以设置通知的优先级，并附加一个在您于 Prowl 应用中选中该通知时打开的 URL。

{% include actions/ui_header.md %}

要从自动化或脚本发送通知：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的内容。在 **By target** 下（参见[目标](#targets)），选择您想要向其发送消息的 Prowl 通知实体。
6. 从该目标显示的动作中，选择 **Send message**。
7. 在 **Message** 中，输入通知的消息内容。
8. 可选地，输入 **Title**、选择 **Priority** 或输入 **URL**。
9. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Title:
  description: 通知的标题（事件）。默认为 **Home Assistant**。
  required: false
Message:
  description: 通知的消息正文。
  required: true
Priority:
  description: 通知的优先级。可能的值为 **Very low**、**Moderate**、**Normal**、**High** 和 **Emergency**。默认为 **Normal**。紧急通知可能会绕过免打扰时段，具体取决于 Prowl 应用中的设置。
  required: false
URL:
  description: 在 Prowl 应用中选中通知时打开的 URL。接受 Prowl 应用可以打开的任何 URL，包括应用 URL scheme（如 `shortcuts://`），最多 512 个字符。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `prowl.send_message`。一个基本示例如下：

{% example %}

action: |
  action: prowl.send_message
  target:
    entity_id: notify.prowl
  data:
    title: "Reminder"
    message: "Have you considered frogs?"

{% endexample %}

### YAML 中的选项

{% options_yaml %}
title:
  description: >
    通知的标题（事件）。默认为 `Home Assistant`。
  required: false
  type: string
message:
  description: >
    通知的消息正文。
  required: true
  type: string
priority:
  description: >
    通知的优先级。可能的值为 `very_low`、`moderate`、`normal`、`high` 和 `emergency`。默认为 `normal`。紧急通知可能会绕过免打扰时段，具体取决于 Prowl 应用中的设置。
  required: false
  type: string
url:
  description: >
    在 Prowl 应用中选中通知时打开的 URL。接受 Prowl 应用可以打开的任何 URL，包括应用 URL scheme（如 `shortcuts://`），最多 512 个字符。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="notify" %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：前门打开时发送高优先级通知

当前门打开时，发送一条链接到您的 Home Assistant 实例的高优先级 Prowl 通知。将 `https://homeassistant.example.com/` 替换为您自己的 Home Assistant 实例的 URL，例如其外部 URL，这样即使您不在家，链接也能正常工作。

- **触发器**：门被打开
  - **目标**：前门（`binary_sensor.front_door`）
- **动作**：发送消息
  - **目标**：Prowl（`notify.prowl`）
  - **优先级**：High
  - **URL**：`https://homeassistant.example.com/`

{% details "Show example YAML" %}

{% example %}
automation: |
  alias: "Prowl: front door opened"
  triggers:
    - trigger: door.opened
      target:
        entity_id: binary_sensor.front_door
  actions:
    - action: prowl.send_message
      target:
        entity_id: notify.prowl
      data:
        title: "Front door"
        message: "The front door was opened."
        priority: high
        url: "https://homeassistant.example.com/"
{% endexample %}

{% enddetails %}

### 自动化：检测到水时发送紧急通知

当漏水传感器检测到水时，发送一条紧急 Prowl 通知。根据您的 Prowl 应用设置，紧急通知可以绕过免打扰时段，因此即使在夜间您也会收到警报。

- **触发器**：状态
  - **实体**：厨房漏水传感器（`binary_sensor.kitchen_leak`）
  - **到**：Wet
- **动作**：发送消息
  - **目标**：Prowl（`notify.prowl`）
  - **优先级**：Emergency

{% details "Show example YAML" %}

{% example %}
automation: |
  alias: "Prowl: water leak detected"
  triggers:
    - trigger: state
      entity_id: binary_sensor.kitchen_leak
      to: "on"
  actions:
    - action: prowl.send_message
      target:
        entity_id: notify.prowl
      data:
        title: "Water leak"
        message: "Water was detected by the kitchen leak sensor."
        priority: emergency
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
