---
title: "学习遥控器命令"
action: remote.learn_command
domain: remote
description: "向受支持的遥控器实体教授一个或多个命令。"
related_actions:
  - remote.send_command
  - remote.delete_command
---

**学习遥控器命令**（Learn remote command）动作会向受支持的遥控器{% term entity %}（实体）教授一个命令或一组命令。当你的遥控器集成可以从另一个遥控器学习红外（IR）或射频（RF）命令时，可以使用它。

学习功能的支持情况取决于遥控器集成以及所选的遥控器实体。

{% include actions/ui_header.md %}

要在自动化或脚本中学习遥控器命令：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create**（创建）来新建一个。
3. 如果你正在设置新的自动化，请在 **When**（当）部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do**（然后执行）部分，选择 **Add action**（添加动作）。
5. 选择你想要控制的对象。在 **By target**（按目标）下（参见[目标](#targets)），选择应该学习该命令的遥控器实体、设备、区域、楼层或标签。
6. 在该目标显示的动作中，选择 **Learn remote command**（学习遥控器命令）。
7. _可选_：设置 **Device**（设备）、**Command**（命令）、**Command type**（命令类型）、**Alternative**（备选）或 **Timeout**（超时）。
8. 选择 **Save**（保存）。

### 用户界面中的选项

{% options_ui %}
Device:
  description: 用于学习命令的设备 ID。
  required: false
Command:
  description: 要学习的一个命令或一组命令。
  required: false
Command type:
  description: 要学习的命令类型。选项为 **ir** 和 **rf**。默认为 **ir**。
  required: false
Alternative:
  description: 将代码存储为备选。这对于离散代码很有用，例如仅打开设备的代码。
  required: false
Timeout:
  description: 等待命令被学习的时间，以秒为单位。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `remote.learn_command`。一个基本示例如下：

{% example %}
action: |
  action: remote.learn_command
  target:
    entity_id: remote.living_room
  data:
    device: television
    command: mute
{% endexample %}

这会让 `remote.living_room` 学习 `television` 的 `mute` 命令。

### YAML 中的选项

{% options_yaml %}
device:
  description: >
    用于学习命令的设备 ID。
  required: false
  type: string
command:
  description: >
    要学习的一个命令或一组命令。
  required: false
  type: string
command_type:
  description: >
    要学习的命令类型。接受 `ir` 或 `rf`。
  required: false
  type: string
  default: ir
alternative:
  description: >
    将代码存储为备选。这对于离散代码很有用，例如仅打开设备的代码。
  required: false
  type: boolean
  default: false
timeout:
  description: >
    等待命令被学习的时间，以秒为单位。
  required: false
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- 此动作针对支持学习命令的遥控器实体。
- 学习通常需要你在 Home Assistant 等待信号时按下原始遥控器上的按钮。
- 具体的设备 ID、命令名称以及支持的命令类型取决于遥控器集成。
- 命令学习完成后，使用[发送遥控器命令](/home-assistant/actions/remote.send_command/)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：从辅助按钮学习静音命令

当用户单独创建的{% term helper %}（辅助元素）按钮被按下时，开始学习电视静音命令。

- **触发器**：状态改变
  - **实体**：Learn mute（`input_button.learn_mute`）
- **动作**：学习遥控器命令
  - **目标**：客厅遥控器
  - **设备**：television
  - **命令**：mute

{% details "学习静音命令的 YAML 示例" %}

{% example %}
automation: |
  alias: "Learn TV mute command"
  triggers:
    - trigger: state
      entity_id: input_button.learn_mute
  actions:
    - action: remote.learn_command
      target:
        entity_id: remote.living_room
      data:
        device: television
        command: mute
{% endexample %}

{% enddetails %}

### 自动化：以更长的超时时间学习 RF 命令

当用户单独创建的{% term helper %}（辅助元素）按钮被按下时，开始学习一个 RF 命令，并最多等待 30 秒。

- **触发器**：状态改变
  - **实体**：Learn gate command（`input_button.learn_gate_command`）
- **动作**：学习遥控器命令
  - **目标**：RF bridge 遥控器
  - **设备**：gate
  - **命令**：open
  - **命令类型**：rf
  - **超时**：30

{% details "学习 RF 命令的 YAML 示例" %}

{% example %}
automation: |
  alias: "Learn gate RF command"
  triggers:
    - trigger: state
      entity_id: input_button.learn_gate_command
  actions:
    - action: remote.learn_command
      target:
        entity_id: remote.rf_bridge
      data:
        device: gate
        command: open
        command_type: rf
        timeout: 30
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
