---
description: 在 Home Assistant 自动化中使用窗户触发器和条件。
ha_release: 2026.4
ha_domain: window
---

**窗户（Window）**{% term integration %}为 Home Assistant 中的窗户提供了专用的触发器和条件。它适用于使用 `window` 设备类别的二进制传感器和卷帘（cover），因此您可以在窗户打开或关闭时做出反应，或者在运行动作（automation）之前检查窗户是否处于打开状态。

{% include integrations/building_block_integration.md %}

{% include integrations/triggers_conditions_actions.md %}

## 窗户自动化示例

您可以使用这些触发器和条件来保护您的家、避免浪费能源，并及时获得提醒。

{% include docs/paste_yaml_tip.md %}

### 自动化：日落后窗户打开时发送提醒

如果厨房的窗户在天黑后打开，您可能希望收到一个快速提醒，以便在睡觉前检查一切是否正常。

- **触发器**：窗户打开
  - **目标**：厨房窗户传感器
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "傍晚窗户提醒的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify when the kitchen window opens after sunset"
  triggers:
    - trigger: window.opened
      target:
        entity_id: binary_sensor.kitchen_window
      options:
        behavior: each
        for: "00:00:00"
  conditions:
    - condition: sun.is_set
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Kitchen window opened"
        message: "The kitchen window was opened after sunset."
{% endexample %}

{% enddetails %}

### 自动化：卧室窗户关闭后重新开启供暖

如果您打开卧室窗户通风，可以等到窗户再次关闭后再重新开启供暖。

- **触发器**：窗户关闭
  - **目标**：卧室窗户传感器
- **动作**：设置恒温器 HVAC 模式
  - **目标**：卧室恒温器
  - **HVAC 模式**：制热

{% details "窗户关闭后恢复供暖的 YAML 示例" %}

{% example %}
automation: |
  alias: "Resume bedroom heating when the window closes"
  triggers:
    - trigger: window.closed
      target:
        entity_id: binary_sensor.bedroom_window
      options:
        behavior: each
        for: "00:02:00"
  actions:
    - action: climate.set_hvac_mode
      target:
        entity_id: climate.bedroom
      data:
        hvac_mode: heat
{% endexample %}

{% enddetails %}
