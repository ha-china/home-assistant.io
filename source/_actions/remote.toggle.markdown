---
title: "通过遥控器切换"
action: remote.toggle
domain: remote
description: "通过遥控器实体发送切换命令。"
related_actions:
  - remote.turn_on
  - remote.turn_off
  - remote.send_command
---

**通过遥控器切换**（Toggle via remote）动作通过遥控器{% term entity %}发送切换命令。当受控设备使用相同的命令进行开启和关闭时，可以使用此动作。

{% include actions/ui_header.md %}

要在自动化或脚本中切换某个设备：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create** 来新建一个。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标](#targets)），选择应发送命令的遥控器实体、设备、区域、楼层或标签。
6. 在该目标显示的动作中，选择 **Toggle via remote**。
7. 选择 **Save**。

### 界面中的选项

此动作没有额外的界面选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `remote.toggle`。一个基本示例如下：

{% example %}
action: |
  action: remote.toggle
  target:
    entity_id: remote.living_room
{% endexample %}

这会通过 `remote.living_room` 发送切换命令。

### YAML 中的选项

此动作没有额外的 YAML 选项。

{% include actions/targets.md %}

## 了解更多

- 此动作以遥控器实体为目标。
- 切换命令会根据设备当前的状态来改变状态。如果您需要可预测的开启或关闭结果，当您的遥控器支持时，请使用[通过遥控器开启](/home-assistant/actions/remote.turn_on/)或[通过遥控器关闭](/home-assistant/actions/remote.turn_off/)。
- 如果遥控器不可用，Home Assistant 将无法发送命令。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：从仪表盘按钮切换媒体系统

当用户单独创建的{% term helper %}按钮被按下时，切换客厅遥控器。

- **触发器**：状态改变
  - **实体**：Media toggle（`input_button.media_toggle`）
- **动作**：Toggle via remote
  - **目标**：客厅遥控器

{% details "YAML example for toggling a remote from a helper button" %}

{% example %}
automation: |
  alias: "Toggle living room remote from helper button"
  triggers:
    - trigger: state
      entity_id: input_button.media_toggle
  actions:
    - action: remote.toggle
      target:
        entity_id: remote.living_room
{% endexample %}

{% enddetails %}

### 自动化：当有人进入某个地理区域时切换遥控器

当有人进入影院地理区域（zone）时，切换投影仪遥控器。

- **触发器**：进入地理区域
  - **目标**：Paulus
  - **地理区域**：Cinema
- **动作**：Toggle via remote
  - **目标**：投影仪遥控器

{% details "YAML example for toggling a remote from a zone trigger" %}

{% example %}
automation: |
  alias: "Toggle projector remote when Paulus enters cinema zone"
  triggers:
    - trigger: zone.entered
      target:
        entity_id: person.paulus
      options:
        zone: zone.cinema
  actions:
    - action: remote.toggle
      target:
        entity_id: remote.projector
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
