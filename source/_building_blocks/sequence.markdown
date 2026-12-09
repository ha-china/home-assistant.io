---
title: "按顺序运行"
building_block: sequence
category: running_together
description: "将依次运行的动作组合在一起。"
related_building_blocks:
  - parallel
---

**按顺序运行**构建块将依次运行的动作组合在一起。每个动作在上一个动作完成后才开始运行。使用它可以将相关动作保持在一起，以便在编辑器中折叠它们，或者在[**并行运行**](/home-assistant/building-blocks/parallel/)中按顺序运行一组动作。

## 从用户界面使用此构建块

1. 前往 {% my automations title="**设置** > **自动化与场景**" %} 并选择一个自动化。要编辑脚本，请前往**脚本**标签页并选择该脚本。
2. 在自动化的**然后执行**部分，或脚本的**序列**部分，选择**添加动作**。
3. 选择**构建块**，然后选择**按顺序运行**。
4. 在构建块内部，选择**添加动作**，并添加该组的动作。
5. 可选：要为该组命名，请选择**菜单** {% icon "mdi:dots-vertical" %} > **重命名**。
6. 选择**保存**。

### 用户界面中的选项

此构建块没有选项。您只需在其中添加动作。

## 在 YAML 中使用此构建块

在 YAML 中，使用 `sequence` 加上一个动作列表。要为该组命名，请添加一个 `alias`：

{% example %}
action: |
  alias: "Turn on devices"
  sequence:
    - action: light.turn_on
      target:
        entity_id: light.ceiling
    - action: siren.turn_on
      target:
        entity_id: siren.noise_maker
{% endexample %}

### YAML 中的选项

{% options_yaml %}
sequence:
  description: The actions of the group. They run one after the other.
  required: true
  type: list
{% endoptions_yaml %}

## 值得了解的信息

- 自动化或脚本中的动作本身就已经是依次运行的。**按顺序运行**不会改变这一点。它只是帮助您组织这些动作。

## 示例

### 自动化：打开设备，然后发送通知

当检测到移动时，此自动化会运行两组动作：一组打开设备，另一组发送通知。这些组及其动作依次运行，总共四个动作。

- **触发器**：状态改变
  - **实体**：`binary_sensor.motion`
  - **变为**：On
- **动作**：按顺序运行，重命名为 `Turn on devices`
  - **动作**：打开灯
    - **目标**：吸顶灯（`light.ceiling`）
  - **动作**：打开警报器
    - **目标**：噪音发生器（`siren.noise_maker`）
- **动作**：按顺序运行，重命名为 `Send notifications`
  - **动作**：发送通知消息
    - **目标**：人员 1 的设备（`notify.person1_device`）
    - **消息**：`The motion sensor was triggered!`
  - **动作**：发送通知消息
    - **目标**：人员 2 的设备（`notify.person2_device`）
    - **消息**：`Oh oh, someone triggered the motion sensor...`

{% details "YAML example" %}

{% example %}
automation: |
  triggers:
    - trigger: state
      entity_id: binary_sensor.motion
      to: "on"
  actions:
    - alias: "Turn on devices"
      sequence:
        - action: light.turn_on
          target:
            entity_id: light.ceiling
        - action: siren.turn_on
          target:
            entity_id: siren.noise_maker
    - alias: "Send notifications"
      sequence:
        - action: notify.send_message
          target:
            entity_id: notify.person1_device
          data:
            message: "The motion sensor was triggered!"
        - action: notify.send_message
          target:
            entity_id: notify.person2_device
          data:
            message: "Oh oh, someone triggered the motion sensor..."
{% endexample %}

{% enddetails %}
