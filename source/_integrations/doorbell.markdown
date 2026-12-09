---
description: 此集成提供门铃自动化触发器。
ha_release: 2026.5
ha_domain: doorbell
---

**Doorbell** {% term integration %} 为具有[门铃设备类别](/home-assistant/integrations/event/#device-class)的[事件实体](/home-assistant/integrations/event/)提供自动化触发器。

## 支持的实体

**Doorbell** 集成支持以下实体类型：

- 具有门铃设备类别的事件实体。

## 配置

**Doorbell** 集成无需任何配置。

## 支持的功能

**Doorbell** 集成为门铃事件实体提供以下自动化触发器。

{% include integrations/triggers.md %}

## 门铃自动化示例

你可以使用此触发器在有人来到门口时收到通知，或在有人按门铃时打开灯光。

{% include docs/paste_yaml_tip.md %}

### 自动化：有人按门铃时发送通知

当有人按前门门铃时，在你的手机上收到通知，这样即使你听不到门铃声，也能知道有人在那里。

- **触发器**：门铃响起
  - **目标**：前门门铃
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "门铃通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify when someone rings the doorbell"
  triggers:
    - trigger: doorbell.rang
      target:
        entity_id: event.front_door_doorbell
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Someone rang the front door doorbell."
{% endexample %}

{% enddetails %}

### 自动化：日落后有人按门铃时打开门廊灯

当有人在日落后按门铃时，打开门廊灯，以便你能看到门口是谁。

- **触发器**：门铃响起
  - **目标**：前门门铃
- **条件**：状态
  - **实体**：太阳
  - **状态**：地平线以下
- **动作**：打开灯光
  - **目标**：门廊灯

{% details "打开门廊灯的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn on the porch light when someone rings after sunset"
  triggers:
    - trigger: doorbell.rang
      target:
        entity_id: event.front_door_doorbell
  conditions:
    - condition: state
      entity_id: sun.sun
      state: "below_horizon"
  actions:
    - action: light.turn_on
      target:
        entity_id: light.porch
{% endexample %}

{% enddetails %}
