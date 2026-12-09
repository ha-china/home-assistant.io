---
title: "未检测到移动"
condition: motion.is_not_detected
domain: motion
description: "测试一个或多个移动传感器是否未检测到移动。"
related_conditions:
  - motion.is_detected
---

当**未检测到移动**条件在一个或多个移动传感器未检测到移动时通过。在自动化中使用它来开关设备、运行安全检查，或在未检测到移动时发送警报。例如，你可以设置一个自动化，仅当房屋的某个特定区域未检测到移动时才运行。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 在搜索框中搜索并选择**未检测到移动**。
5. 在**目标**下，选择一个或多个移动实体、设备、区域、楼层或标签。
6. 如果你选择了多个目标，在**条件通过条件**下，选择**任意**或**全部**。
7. 在**至少持续**下，你可以设置一个或多个移动传感器必须持续多长时间未检测到移动，条件才会通过。保持为零，则传感器一停止检测到移动，条件即通过。
8. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Condition passes if:
  description: 当目标为多个移动传感器时，控制结果的组合方式。选择**任意**表示只要至少一个目标传感器未检测到移动即通过，或选择**全部**表示只有所有传感器都未检测到移动时才通过。
For at least:
  description: 一个或多个传感器必须持续多长时间未检测到移动，条件才会通过。默认为 `0` 小时、`00` 分钟和 `00` 秒。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `motion.is_not_detected`。一个基本示例如下：

{% example %}
condition: |
  condition: motion.is_not_detected
  target:
    entity_id: binary_sensor.backyard_motion
  options:
    for: "01:10:05"
{% endexample %}

当传感器 `binary_sensor.backyard_motion` 在 1 小时 10 分钟 5 秒内未检测到任何移动时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标为多个移动传感器时，控制结果的组合方式。接受 `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: >
    一个或多个移动传感器必须持续多长时间未检测到移动，条件才会通过。接受 `HH:MM:SS` 格式的时长字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md entity_type="motion sensor" example="binary_sensor.hallway_motion" %}

{% include conditions/behavior.md %}

## 须知

- 在自动化中使用**至少持续**选项时，如果传感器在该时间段内检测到移动，条件将不会通过，动作也不会运行。例如，这有助于在关闭设备前确保家中或某个区域内没有人。
- 在大房间中，移动传感器可能无法检测到安静地坐在某处的人。如果你想确保检测到有人在家，请在一个区域使用多个移动传感器，或将传感器与在场检测结合使用。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：如果主楼层没有人则关闭卧室窗帘

在阳光直射卧室窗户的时段，如果主楼层 15 分钟内未检测到移动，则关闭卧室窗帘，以确保一个清爽的夜晚。

- **触发器**：时间（17:30）
- **条件**：未检测到移动
  - **目标**：主楼层的传感器
  - **至少持续**：00:15:00
- **动作**：关闭窗帘
  - **目标**：卧室

{% details "YAML example for closing bedroom cover for a fresh night" %}

{% example %}
automation: |
  alias: "Close the bedroom cover in the evening if no movement is detected"
  triggers:
    - trigger: time
      at: "17:30:00"
  conditions:
    - condition: motion.is_not_detected
      target:
        label_id: sensors_main_floor
      options:
        for: "00:15:00"
  actions:
    - action: cover.close_cover
      target:
        entity_id: cover.bedroom_window
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
