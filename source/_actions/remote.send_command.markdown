---
title: "发送遥控器命令"
action: remote.send_command
domain: remote
description: "通过遥控器实体发送一条或多条命令。"
related_actions:
  - remote.learn_command
  - remote.delete_command
  - remote.turn_on
---

**发送遥控器命令**（Send remote command）动作通过遥控器 {% term entity %} 发送一条命令或一组命令。当自动化或脚本需要按下已保存的遥控器按钮（例如播放、暂停、音量增大或输入选择）时，可以使用它。

可用的设备 ID 和命令名称取决于遥控器集成以及它所知道的命令。

{% include actions/ui_header.md %}

要从自动化或脚本发送遥控器命令：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建**以新建一个。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 选择您想要控制的对象。在**按目标**下（参见[目标](#targets)），选择应发送命令的遥控器实体、设备、区域、楼层或标签。
6. 在该目标显示的动作中，选择**发送遥控器命令**。
7. 在**命令**中，输入要发送的命令。
8. _可选_：如果您的遥控器集成使用这些选项，请设置**设备**、**重复次数**、**延迟秒数**或**按住秒数**。
9. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Device:
  description: 要向其发送命令的设备 ID。某些遥控器集成需要此值。
  required: false
Command:
  description: 要发送的单条命令或命令列表。
  required: true
Repeats:
  description: 重复命令的次数。默认为 1。
  required: false
Delay seconds:
  description: 重复命令之间的等待时间。默认为 0.4 秒。
  required: false
Hold seconds:
  description: 释放前按住命令的时间。默认为 0 秒。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `remote.send_command`。一个基本示例如下：

{% example %}
action: |
  action: remote.send_command
  target:
    entity_id: remote.living_room
  data:
    device: television
    command: play
{% endexample %}

这会通过 `remote.living_room` 向 `television` 设备发送 `play` 命令。

### YAML 中的选项

{% options_yaml %}
device:
  description: >
    要向其发送命令的设备 ID。某些遥控器集成需要此值。
  required: false
  type: string
command:
  description: >
    要发送的单条命令或命令列表。
  required: true
  type: string
num_repeats:
  description: >
    重复命令的次数。
  required: false
  type: integer
  default: 1
delay_secs:
  description: >
    重复命令之间的等待时间，单位为秒。
  required: false
  type: float
  default: 0.4
hold_secs:
  description: >
    释放前按住命令的时间，单位为秒。
  required: false
  type: float
  default: 0
{% endoptions_yaml %}

{% include actions/targets.md %}

## 值得了解

- 此动作以遥控器实体为目标。
- 命令名称和设备 ID 取决于遥控器集成。如果命令未被接受，请查看您的遥控器集成的文档。
- 在发送命令之前，使用[学习遥控器命令](/home-assistant/actions/remote.learn_command/)让支持的遥控器学习该命令。
- 如果遥控器不可用，Home Assistant 将无法发送命令。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：前门打开时暂停电视

当前门打开时，向电视发送暂停命令。

- **触发器**：状态改变
  - **实体**：前门（`binary_sensor.front_door`）
  - **到**：On
- **动作**：发送遥控器命令
  - **目标**：客厅遥控器
  - **设备**：television
  - **命令**：pause

{% details "暂停电视的 YAML 示例" %}

{% example %}
automation: |
  alias: "Pause TV when the front door opens"
  triggers:
    - trigger: state
      entity_id: binary_sensor.front_door
      to: "on"
  actions:
    - action: remote.send_command
      target:
        entity_id: remote.living_room
      data:
        device: television
        command: pause
{% endexample %}

{% enddetails %}

### 自动化：夜间降低音量

在 22:00，发送三次音量减小命令。

- **触发器**：时间
  - **在**：22:00
- **动作**：发送遥控器命令
  - **目标**：客厅遥控器
  - **设备**：television
  - **命令**：volume_down
  - **重复次数**：3
  - **延迟秒数**：0.5

{% details "降低音量的 YAML 示例" %}

{% example %}
automation: |
  alias: "Lower TV volume at night"
  triggers:
    - trigger: time
      at: "22:00:00"
  actions:
    - action: remote.send_command
      target:
        entity_id: remote.living_room
      data:
        device: television
        command: volume_down
        num_repeats: 3
        delay_secs: 0.5
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
