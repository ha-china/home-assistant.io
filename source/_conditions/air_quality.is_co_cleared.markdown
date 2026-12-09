---
title: "一氧化碳已解除"
condition: air_quality.is_co_cleared
domain: air_quality
description: "测试一个或多个一氧化碳传感器是否已解除警报。"
related_conditions:
  - air_quality.is_co_detected
  - air_quality.is_co_value
---

当一氧化碳（CO）传感器不再检测到一氧化碳时，**一氧化碳已解除**条件通过。在一氧化碳事件发生后，在让自动化静音警报或告知家中一切正常之前，您需要绝对确保空气是安全的。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 选择您要检查的内容。在 **按目标** 下（参见[目标](#targets)），选择您的一氧化碳传感器所在的区域（例如厨房或车库）。您也可以选择楼层、设备、特定实体或标签。
5. 从该目标显示的条件中，选择 **一氧化碳已解除**。
6. 在 **条件通过条件** 下（参见[行为](#behavior-with-multiple-targets)），选择 **任意** 或 **全部**，以控制当目标为多个传感器时检查的行为。
7. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Condition passes if:
  description: 当目标为多个传感器时，控制结果的组合方式。选择 **任意** 表示只要至少一个目标传感器已解除即通过，或选择 **全部** 表示只有当所有目标传感器都已解除时才通过。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件引用为 `air_quality.is_co_cleared`。一个基本示例如下：

{% example %}
condition: |
  condition: air_quality.is_co_cleared
  target:
    entity_id: binary_sensor.hallway_co
{% endexample %}

当走廊的一氧化碳传感器不再检测到一氧化碳时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标为多个传感器时，控制结果的组合方式。接受 `all` 或 `any`。
  required: true
  type: string
  default: any
{% endoptions_yaml %}

{% include conditions/targets.md entity_type="carbon monoxide detector" example="binary_sensor.hallway_carbon_monoxide" %}

{% include conditions/behavior.md %}

## 了解更多

{% include conditions/unavailable_targets.md entities="sensors" %}
- 要检查当前是否检测到一氧化碳，请使用[一氧化碳检测](/home-assistant/conditions/air_quality.is_co_detected/)。
- 要检查实际的一氧化碳浓度，请使用[一氧化碳数值](/home-assistant/conditions/air_quality.is_co_value/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：只有当所有一氧化碳传感器都解除后才静音警报

在一氧化碳事件发生后，您希望警报持续鸣响，直到每个房间都安全为止。此自动化在您按下静音按钮时触发，但条件要求家中_每一个_一氧化碳传感器都显示解除后，警笛才会真正关闭。如果任何传感器仍检测到一氧化碳，警报将继续鸣响。

- **触发器**：状态改变：按下静音警报按钮
- **条件**：一氧化碳已解除
  - **目标**：所有一氧化碳传感器（走廊、地下室）
  - **条件通过条件**：全部
- **动作**：关闭警笛
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "YAML example for silencing the alarm only after full CO all-clear" %}

{% example %}
automation: |
  alias: "Silence alarm only after full CO all-clear"
  triggers:
    - trigger: state
      entity_id: input_button.silence_alarm
  conditions:
    - condition: air_quality.is_co_cleared
      target:
        entity_id:
          - binary_sensor.hallway_co
          - binary_sensor.basement_co
      options:
        behavior: all
  actions:
    - action: siren.turn_off
      target:
        entity_id: siren.house_alarm
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "CO all-clear"
        message: >
          Every CO sensor reads clear.
          The alarm has been silenced.
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
