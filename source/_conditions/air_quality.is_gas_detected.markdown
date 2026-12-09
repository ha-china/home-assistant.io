---
title: "检测到气体"
condition: air_quality.is_gas_detected
domain: air_quality
description: "测试一个或多个气体传感器是否正在检测到气体。"
related_conditions:
  - air_quality.is_gas_cleared
---

当有一个或多个气体传感器正在主动检测到气体时，**检测到气体**条件通过。气体传感器监测空气中的可燃气体或有毒气体，帮助保护您的家免受泄漏和危险积聚的侵害。将此条件添加到自动化中，使其仅在气体危险仍然存在时才执行动作，例如在传感器报告有气体期间保持厨房排风扇运行，或确保仅在威胁真实且持续时才发送紧急通知。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 选择要检查的内容。在 **按目标** 下（请参阅[目标](#targets)），选择气体传感器所在的区域（例如厨房或车库）。您也可以选择楼层、设备、特定实体或标签。
5. 从该目标显示的条件中，选择 **检测到气体**。
6. 在 **条件满足时** 下（请参阅[行为](#behavior-with-multiple-targets)），选择 **任意** 或 **全部**，以控制当以多个传感器为目标时检查的行为方式。
7. 选择 **保存**。

### 界面中的选项

{% options_ui %}
条件满足时:
  description: 当以多个传感器为目标时，控制结果如何合并。选择 **任意** 可在至少一个目标传感器检测到气体时通过，或选择 **全部** 仅在每个目标传感器都检测到气体时通过。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，将此条件称为 `air_quality.is_gas_detected`。一个基本示例如下：

{% example %}
condition: |
  condition: air_quality.is_gas_detected
  target:
    entity_id: binary_sensor.kitchen_gas
{% endexample %}

当厨房气体传感器当前检测到气体时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当以多个传感器为目标时，控制结果如何合并。接受 `all` 或 `any`。
  required: true
  type: string
  default: any
{% endoptions_yaml %}

{% include conditions/targets.md entity_type="gas detector" example="binary_sensor.kitchen_gas" %}

{% include conditions/behavior.md %}

## 须知

{% include conditions/unavailable_targets.md entities="sensors" %}
- 要检查是否不再检测到气体，请使用[气体已清除](/home-assistant/conditions/air_quality.is_gas_cleared/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：到家时检测到气体时发出警报

如果在外出期间发生了气体泄漏，您希望在驶入车道的那一刻就知道。此自动化在您到家时触发，并检查厨房气体传感器是否仍在检测到气体。如果是，您甚至在打开前门之前就会收到紧急通知，以便知道要待在室外并寻求帮助。

- **触发器**：进入地理位置区域
  - **目标**：Frenck
  - **地理位置区域**：家
- **条件**：检测到气体
  - **目标**：厨房气体传感器
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "YAML example for a gas alert on arrival home" %}

{% example %}
automation: |
  alias: "Gas alert on arrival home"
  triggers:
    - trigger: zone.entered
      target:
        entity_id: person.frenck
      options:
        zone: zone.home
  conditions:
    - condition: air_quality.is_gas_detected
      target:
        entity_id: binary_sensor.kitchen_gas
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Gas detected at home"
        message: >
          The kitchen gas sensor is detecting gas.
          Do not enter the house.
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
