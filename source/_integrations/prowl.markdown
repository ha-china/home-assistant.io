---
description: 关于如何将 Prowl 通知添加到 Home Assistant 的说明。
ha_release: 0.52
ha_domain: prowl
---

**Prowl** {% term integration %} 集成使用 [Prowl](https://www.prowlapp.com/) 将推送通知从 Home Assistant 发送到您的 iOS 设备。

## 前提条件

前往 [Prowl 网站](https://www.prowlapp.com/) 并创建一个新的 API 密钥。

{% include integrations/config_flow.md %}

{% configuration_basic %}
API key:
  description: "您在 Prowl 网站上创建的 Prowl API 密钥。"
{% endconfiguration_basic %}

## 发送通知

**Prowl** 集成为每个已配置的 API 密钥添加一个 notify {% term entity %} 实体。要发送通知，请使用 [**Send a notification message**](/home-assistant/actions/notify.send_message/)（`notify.send_message`）{% term action %} 动作，并选择 Prowl notify 实体作为目标。要设置优先级或附加 URL，请改用 [**Prowl: Send message**](/home-assistant/actions/prowl.send_message/)（`prowl.send_message`）动作。

{% example %}
action: |
  action: notify.send_message
  target:
    entity_id: notify.prowl
  data:
    title: "Reminder"
    message: "Have you considered frogs?"
{% endexample %}

{% include integrations/actions.md %}

## Prowl 自动化示例

您可以使用此集成，在您家中发生某些事情时向您的 iOS 设备发送推送通知。

{% include docs/paste_yaml_tip.md %}

### 自动化：前门打开时发送通知

此自动化在前门打开时发送一条高优先级通知。

- **触发器**：门被打开
  - **目标**：前门（`binary_sensor.front_door`）
- **动作**：发送消息
  - **目标**：Prowl（`notify.prowl`）
  - **优先级**：高

{% details "YAML example for a notification when the front door opens" %}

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
{% endexample %}

{% enddetails %}

## 移除集成

此集成遵循标准的集成移除流程，无需执行任何额外步骤。

{% include integrations/remove_device_service.md %}
