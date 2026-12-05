---
description: 在 Home Assistant 中设置警报器（siren）设备的说明。
ha_release: '2021.8'
ha_domain: siren
---

**Siren**（警报器）{% term integration %} 让您可以控制警报器和门铃设备，并围绕它们的开启或关闭构建自动化。

{% include integrations/building_block_integration.md %}

## 警报器状态

警报器实体（entity）可以具有以下状态。每一项都显示了您在 Home Assistant 界面中看到的标签，其后是 Home Assistant 存储的状态。如果您编写模板或在 YAML 中编辑自动化，请使用存储的状态。

- **On**（`on`）：警报器已开启。
- **Off**（`off`）：警报器已关闭。

此外，该实体还可能具有以下状态：

- **Unavailable**（`unavailable`）：实体当前不可用。
- **Unknown**（`unknown`）：状态尚不可知。

{% include integrations/triggers.md %}

{% include integrations/conditions.md %}

{% include integrations/actions.md %}

## 警报器自动化示例

您可以在自动化中使用警报器触发器和条件，以便及时了解情况、照亮路径，或在合适的时机让警报器静音。

{% include docs/paste_yaml_tip.md %}

### 自动化：警报器启动时收到手机提醒

如果您在建筑物的其他地方，而警报器开启了，您可能希望立即收到通知。此自动化会在入口警报器启动时立即向您的手机发送消息。

- **触发器**：警报器已开启
  - **目标**：入口警报器
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "YAML example for a siren start notification" %}

{% example %}
automation: |
  alias: "Notify when the siren turns on"
  triggers:
    - trigger: siren.turned_on
      target:
        entity_id: siren.entry
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Siren started"
        message: >
          The entry siren just turned on.
{% endexample %}

{% enddetails %}

### 自动化：警报器开启 5 分钟后将其关闭

如果您希望警报器在设定时间后停止，可以在关闭它之前检查它是否仍然处于开启状态。此自动化每分钟检查一次，并在露台警报器持续开启 5 分钟后将其关闭。

- **触发器**：时间模式：每分钟
- **条件**：警报器处于开启状态
  - **目标**：露台警报器
  - **至少持续**：00:05:00
- **动作**：关闭警报器

{% details "YAML example for turning off a siren after 5 minutes" %}

{% example %}
automation: |
  alias: "Turn off the patio siren after 5 minutes"
  triggers:
    - trigger: time_pattern
      minutes: "/1"
  conditions:
    - condition: siren.is_on
      target:
        entity_id: siren.patio
      options:
        for: "00:05:00"
  actions:
    - action: siren.turn_off
      target:
        entity_id: siren.patio
{% endexample %}

{% enddetails %}
