---
title: "一氧化碳警报解除"
trigger: air_quality.co_cleared
domain: air_quality
description: "当一个或多个一氧化碳传感器停止检测到一氧化碳时触发。"
related_triggers:
  - air_quality.co_detected
---

**一氧化碳警报解除**触发器在一氧化碳传感器{% term entity %}停止检测到一氧化碳后触发，确认您家中的空气已恢复安全。在一氧化碳（CO）警报的紧张时刻过后，确切知道危险何时解除能带来真正的安心。使用此触发器可以关闭警笛、向家中每位成员发送解除警报的通知，或将您的家恢复到正常状态，让您和家人安心地恢复日常生活。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当…时**部分，选择**添加触发器**。
4. 选择您要监控的对象。在**按目标**下（参见[目标](#targets)），选择您的一氧化碳传感器所在的区域（例如厨房或车库）。您也可以选择楼层、设备、特定实体或标签。
5. 从该目标显示的触发器中，选择**一氧化碳警报解除**。
6. 在**触发条件**下（参见[行为](#behavior-with-multiple-targets)），选择**每个**、**首个**或**全部**，以控制多个传感器作为目标时触发器的行为。
7. 在**至少持续**下，设置传感器必须保持解除状态多长时间后触发器才触发。保持为零则立即触发。
8. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
触发条件:
  description: 当多个传感器作为目标时，控制触发器何时触发。选择**每个**可在任意目标传感器解除时都触发，**首个**仅在组内第一个传感器解除时触发，或**全部**仅在所有目标传感器都解除后触发。
  required: false
  default: 每个至少持续：
  description: 传感器必须保持解除状态多长时间后触发器才触发。设置为零则立即触发。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `air_quality.co_cleared`。一个基本示例如下：

{% example %}
trigger: |
  trigger: air_quality.co_cleared
  target:
    entity_id: binary_sensor.hallway_co
{% endexample %}

每当 `binary_sensor.hallway_co` 转换为解除状态时都会触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当多个传感器作为目标时，控制触发器何时触发。接受 `each`、`first` 或 `all`。
  required: false
  type: string
  default: each
for:
  description: >
    触发前状态必须保持的时长。接受时长字符串，例如 `00:05:00` 表示五分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md entity_type="carbon monoxide detector" example="binary_sensor.hallway_carbon_monoxide" %}

{% include triggers/behavior.md %}

## 值得了解

- 触发器仅在传感器从已知的有效状态转换时触发。如果传感器从不可用（`unavailable`）或未知状态（`unknown`）恢复，触发器不会因该恢复而触发。
- 使用**至少持续**选项在采取行动前确认空气确实已恢复安全。十到十五分钟的延迟有助于避免过早发出解除警报的通知。
- 要对相反的转换做出反应，请使用[一氧化碳检测到](/home-assistant/triggers/air_quality.co_detected/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：关闭警笛并通知大家已安全

一氧化碳警报过后，一旦危险解除，刺耳的警笛和焦虑的等待是您的家人最不需要的东西。此自动化会等待家中所有一氧化碳传感器保持解除状态十五分钟，然后关闭警笛并向您的手机发送令人安心的解除警报通知。再也不用纠结是否真的可以安心回去睡觉或回家了。

- **触发器**：一氧化碳警报解除
  - **目标**：所有一氧化碳传感器（按标签）
  - **触发条件**：全部
  - **至少持续**：00:15:00
- **动作**：关闭警笛
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "YAML example for silencing the siren after CO clears" %}

{% example %}
automation: |
  alias: "Silence siren after CO clears"
  triggers:
    - trigger: air_quality.co_cleared
      target:
        label_id: co_sensors
      options:
        behavior: all
        for: "00:15:00"
  actions:
    - action: siren.turn_off
      target:
        entity_id: siren.home_alarm
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "All CO sensors are clear."
        title: "CO all-clear"
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
