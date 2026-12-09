---
title: "检测到一氧化碳"
condition: air_quality.is_co_detected
domain: air_quality
description: "测试是否有一个或多个一氧化碳传感器正在检测到一氧化碳。"
related_conditions:
  - air_quality.is_co_cleared
  - air_quality.is_co_value
---

当有一个或多个一氧化碳传感器正在主动检测到一氧化碳（CO）时，**检测到一氧化碳**条件通过。由于一氧化碳无色无味，传感器是您了解它存在的唯一途径。将此条件添加到您的自动化中，可以确保安全操作（例如鸣响警报、开启通风或发送紧急通知）只在一氧化碳危险被确认时才会发生。它可以防止因传感器短暂闪烁而导致的误报，并让您的响应专注于真正的威胁。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 选择您要检查的内容。在 **按目标** 下（参见[目标](#targets)），选择您的一氧化碳传感器所在的区域（例如厨房或车库）。您也可以选择楼层、设备、特定实体或标签。
5. 从该目标显示的条件中，选择 **检测到一氧化碳**。
6. 在 **条件通过条件** 下（参见[行为](#behavior-with-multiple-targets)），选择 **任意** 或 **全部**，以控制当目标为多个传感器时检查的行为方式。
7. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Condition passes if:
  description: 当目标为多个传感器时，控制结果的组合方式。选择 **任意** 表示只要至少一个目标传感器检测到一氧化碳即通过，或选择 **全部** 表示只有当所有目标传感器都检测到一氧化碳时才通过。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件引用为 `air_quality.is_co_detected`。一个基本示例如下：

{% example %}
condition: |
  condition: air_quality.is_co_detected
  target:
    entity_id: binary_sensor.hallway_co
{% endexample %}

当走廊的一氧化碳传感器当前正在检测到一氧化碳时，此条件通过。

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

## 谨记

{% include conditions/unavailable_targets.md entities="sensors" %}
- 要检查是否不再检测到一氧化碳，请使用[一氧化碳已清除](/home-assistant/conditions/air_quality.is_co_cleared/)。
- 要检查实际的一氧化碳浓度而不仅仅是二元检测结果，请使用[一氧化碳数值](/home-assistant/conditions/air_quality.is_co_value/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：在一氧化碳事件期间有人到家时提醒家人

如果家人外出期间一氧化碳积聚，第一个到家的人需要在进屋前得到警告。此自动化在有人进入家庭地理区域时触发，并检查走廊的一氧化碳传感器是否仍在检测到一氧化碳。如果是，则会发送一条紧急通知，告知他们留在屋外并呼叫紧急服务。

- **触发器**：进入地理区域
  - **目标**：Frenck
  - **地理区域**：Home
- **条件**：检测到一氧化碳
  - **目标**：走廊一氧化碳传感器
  - **条件通过条件**：任意
- **动作**：发送通知消息
  - **目标**：My Device (`notify.my_device`)

{% details "YAML example for a CO warning on arrival home" %}

{% example %}
automation: |
  alias: "CO warning on arrival home"
  triggers:
    - trigger: zone.entered
      target:
        entity_id: person.frenck
      options:
        zone: zone.home
  conditions:
    - condition: air_quality.is_co_detected
      target:
        entity_id: binary_sensor.hallway_co
      options:
        behavior: any
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Carbon monoxide detected at home"
        message: >
          The hallway CO sensor is detecting carbon
          monoxide. Stay outside and call emergency services.
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
