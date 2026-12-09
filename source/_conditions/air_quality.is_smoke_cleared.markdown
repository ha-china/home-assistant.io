---
title: "烟雾已清除"
condition: air_quality.is_smoke_cleared
domain: air_quality
description: "测试一个或多个烟雾传感器是否已清除。"
related_conditions:
  - air_quality.is_smoke_detected
---

当有一个或多个烟雾传感器不再检测到烟雾时，**烟雾已清除** 条件便通过。烟雾事件发生后，你最不希望的就是在某个房间仍空气浑浊时恢复正常照明或发出解除警报。此条件充当你的安全闸门，只有当家中每个传感器都确认空气已恢复清新后，才允许自动化继续执行。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **And if** 部分中，选择 **添加条件**。
4. 选择你想要检查的内容。在 **按目标** 下（参见 [目标](#targets)），选择烟雾传感器所在的区域（例如厨房或车库）。你也可以选择楼层、设备、特定实体或标签。
5. 从该目标显示的条件中，选择 **烟雾已清除**。
6. 在 **条件通过如果** 下（参见 [行为](#behavior-with-multiple-targets)），选择 **任意** 或 **全部**，以控制当目标为多个传感器时该检查的行为方式。
7. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Condition passes if:
  description: 当目标为多个传感器时，控制结果如何合并。选择 **任意** 表示只要至少一个目标传感器已清除即通过，选择 **全部** 表示仅当所有目标传感器都已清除时才通过。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，将此条件称为 `air_quality.is_smoke_cleared`。一个基本示例如下：

{% example %}
condition: |
  condition: air_quality.is_smoke_cleared
  target:
    entity_id: binary_sensor.kitchen_smoke
{% endexample %}

当厨房烟雾传感器不再检测到烟雾时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标为多个传感器时，控制结果如何合并。接受 `all` 或 `any`。
  required: true
  type: string
  default: any
{% endoptions_yaml %}

{% include conditions/targets.md entity_type="smoke detector" example="binary_sensor.hallway_smoke" %}

{% include conditions/behavior.md %}

## 须知

{% include conditions/unavailable_targets.md entities="sensors" %}
- 要检查当前是否检测到烟雾，请使用 [烟雾已检测](/home-assistant/conditions/air_quality.is_smoke_detected/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅当所有烟雾传感器都已清除后才恢复正常照明

烟雾事件发生后，你希望在所有房间都安全之前保持应急灯开启。此自动化在你按下重置按钮时触发，但该条件要求 _每个_ 烟雾传感器都读数为已清除，才会恢复正常照明场景。如果任何传感器仍检测到烟雾，应急灯将保持开启。

- **触发器**：状态变化：重置照明按钮被按下
- **条件**：烟雾已清除
  - **目标**：所有烟雾传感器（厨房、走廊）
  - **条件通过如果**：全部
- **动作**：激活场景（正常照明）
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "仅在全屋烟雾完全解除后才恢复照明的 YAML 示例" %}

{% example %}
automation: |
  alias: "Restore lights only after full smoke all-clear"
  triggers:
    - trigger: state
      entity_id: input_button.reset_lighting
  conditions:
    - condition: air_quality.is_smoke_cleared
      target:
        entity_id:
          - binary_sensor.kitchen_smoke
          - binary_sensor.hallway_smoke
      options:
        behavior: all
  actions:
    - action: scene.turn_on
      target:
        entity_id: scene.normal_lighting
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Smoke all-clear"
        message: >
          Every smoke sensor reads clear.
          Normal lighting has been restored.
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
