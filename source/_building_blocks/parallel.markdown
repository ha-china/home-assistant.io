---
title: "并行运行"
building_block: parallel
category: running_together
description: "同时启动多个动作。"
related_building_blocks:
  - sequence
---

**并行运行**构建块会同时启动多个动作，而不是一个接一个地运行。当这些动作彼此不依赖且顺序无关紧要时可以使用它，例如同时发送多条通知。

## 在用户界面中使用此构建块

1. 前往 {% my automations title="**设置** > **自动化与场景**" %} 并选择一个自动化。要编辑脚本，请前往 **脚本** 标签页并选择该脚本。
2. 在自动化的 **然后执行** 部分，或脚本的 **序列** 部分，选择 **添加动作**。
3. 选择 **构建块**，然后选择 **并行运行**。
4. 在构建块内部，选择 **添加动作**，并添加要同时启动的动作。
   - 要按顺序运行其中一些动作，请添加一个 [**顺序运行**](/home-assistant/building-blocks/sequence/) 构建块，并将这些动作添加到其中。
5. 选择 **保存**。

### 用户界面中的选项

此构建块没有选项。您可以在其中添加动作。

## 在 YAML 中使用此构建块

在 YAML 中，使用 `parallel` 加上一个动作列表。此示例同时发送两条消息：

{% example %}
automation: |
  triggers:
    - trigger: state
      entity_id: binary_sensor.motion
      to: "on"
  actions:
    - parallel:
        - action: notify.send_message
          target:
            entity_id: notify.person1_device
          data:
            message: "These messages are sent at the same time!"
        - action: notify.send_message
          target:
            entity_id: notify.person2_device
          data:
            message: "These messages are sent at the same time!"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
parallel:
  description: The actions to start at the same time. To run some of them in order, put them in a `sequence`.
  required: true
  type: list
{% endoptions_yaml %}

## 了解更多

- 大多数自动化和脚本使用一个接一个运行的动作即可正常工作。仅当动作彼此不依赖时才使用 **并行运行**。
- 动作会同时启动，但不一定按相同的顺序完成。
- 如果某个动作失败，其他动作会继续运行，直到完成或也失败为止。
- 某个动作创建或更改变量时，可能会与其他动作的变量冲突。请为它们使用不同的名称。

## 示例

### 脚本：等待一个组中的移动检测，同时在另一个组中立即发送消息

此脚本同时运行一个序列和一个动作。第一个是一个等待移动检测然后发送消息的组。第二个立即发送消息，无需等待第一个组。

{% details "YAML example" %}

{% example %}
script: |
  example_script:
    sequence:
      - parallel:
          - sequence:
              - wait_for_trigger:
                  - trigger: state
                    entity_id: binary_sensor.motion
                    to: "on"
              - action: notify.send_message
                target:
                  entity_id: notify.person1_device
                data:
                  message: "This message awaited the motion trigger"
          - action: notify.send_message
            target:
              entity_id: notify.person2_device
            data:
              message: "I am sent immediately and do not await the above action!"
{% endexample %}

{% enddetails %}
