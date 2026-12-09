---
title: "删除遥控器命令"
action: remote.delete_command
domain: remote
description: "从受支持的遥控器实体中删除一个或多个已学习的命令。"
related_actions:
  - remote.learn_command
  - remote.send_command
---

**删除遥控器命令**动作会从受支持的遥控器{% term entity %}中删除一个命令或一组命令。当您想移除不再需要或需要重新学习的命令时，可以使用它。

是否支持删除取决于遥控器集成以及所选的遥控器实体。

{% include actions/ui_header.md %}

要在自动化或脚本中删除遥控器命令：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建**来新建一个。
3. 如果您正在设置新的自动化，请在**当…时**部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 选择您想要控制的对象。在**按目标**下（参见[目标](#targets)），选择应删除该命令的遥控器实体、设备、区域、楼层或标签。
6. 在该目标显示的动作中，选择**删除遥控器命令**。
7. 在**命令**中，输入要删除的命令。
8. _可选_：在**设备**中，输入包含该命令的设备 ID。
9. 选择**保存**。

### UI 中的选项

{% options_ui %}
Device:
  description: 将从中删除命令的设备 ID。
  required: false
Command:
  description: 要删除的单个命令或命令列表。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `remote.delete_command`。一个基本示例如下：

{% example %}
action: |
  action: remote.delete_command
  target:
    entity_id: remote.living_room
  data:
    device: television
    command: mute
{% endexample %}

这将从 `remote.living_room` 中删除 `television` 的 `mute` 命令。

### YAML 中的选项

{% options_yaml %}
device:
  description: >
    将从中删除命令的设备 ID。
  required: false
  type: string
command:
  description: >
    要删除的单个命令或命令列表。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- 此动作针对支持删除命令的遥控器实体。
- 删除命令会将其从遥控器集成的命令数据库中移除。之后如需发送该命令，请先重新学习。
- 具体的设备 ID 和命令名称取决于遥控器集成。
- 要重新添加命令，请使用[学习遥控器命令](/home-assistant/actions/remote.learn_command/)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：从辅助元素按钮中删除已学习的命令

当用户单独创建的{% term helper %}按钮被按下时，删除已学习的静音命令。

- **触发器**：状态改变
  - **实体**：删除静音（`input_button.delete_mute`）
- **动作**：删除遥控器命令
  - **目标**：客厅遥控器
  - **设备**：television
  - **命令**：mute

{% details "删除已学习命令的 YAML 示例" %}

{% example %}
automation: |
  alias: "Delete TV mute command"
  triggers:
    - trigger: state
      entity_id: input_button.delete_mute
  actions:
    - action: remote.delete_command
      target:
        entity_id: remote.living_room
      data:
        device: television
        command: mute
{% endexample %}

{% enddetails %}

### 自动化：从辅助元素按钮中删除多个命令

当用户单独创建的{% term helper %}按钮被按下时，删除多个您想重新学习的电视命令。

- **触发器**：状态改变
  - **实体**：删除电视命令（`input_button.delete_tv_commands`）
- **动作**：删除遥控器命令
  - **目标**：客厅遥控器
  - **设备**：television
  - **命令**：power, input_hdmi_1

{% details "删除多个命令的 YAML 示例" %}

{% example %}
automation: |
  alias: "Delete TV commands"
  triggers:
    - trigger: state
      entity_id: input_button.delete_tv_commands
  actions:
    - action: remote.delete_command
      target:
        entity_id: remote.living_room
      data:
        device: television
        command:
          - power
          - input_hdmi_1
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
