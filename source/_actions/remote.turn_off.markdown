---
title: "通过遥控器关闭"
action: remote.turn_off
domain: remote
description: "通过遥控器实体发送关闭命令。"
related_actions:
  - remote.turn_on
  - remote.toggle
  - remote.send_command
---

**通过遥控器关闭**动作通过遥控器{% term entity %}发送关闭命令。当自动化或脚本需要关闭由遥控器控制的设备（例如电视、功放或媒体系统）时，可以使用它。

{% include actions/ui_header.md %}

要在自动化或脚本中关闭某个设备：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建**来新建一个。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 选择您想要控制的对象。在**按目标**下（参见[目标](#targets)），选择应发送命令的遥控器实体、设备、区域、楼层或标签。
6. 在该目标显示的动作中，选择**通过遥控器关闭**。
7. 选择**保存**。

### 界面中的选项

此动作没有额外的界面选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `remote.turn_off`。一个基本示例如下：

{% example %}
action: |
  action: remote.turn_off
  target:
    entity_id: remote.living_room
{% endexample %}

这会通过 `remote.living_room` 发送关闭命令。

### YAML 中的选项

此动作没有额外的 YAML 选项。

{% include actions/targets.md %}

## 了解更多

- 此动作以遥控器实体为目标。
- 如果遥控器不可用，Home Assistant 将无法发送命令。
- 要打开遥控器，请使用[通过遥控器打开](/home-assistant/actions/remote.turn_on/)。要使用一个动作在开和关之间切换，请使用[通过遥控器切换](/home-assistant/actions/remote.toggle/)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：就寝时关闭媒体系统

在 23:00，关闭客厅遥控器。

- **触发器**：时间
  - **时间**：23:00
- **动作**：通过遥控器关闭
  - **目标**：客厅遥控器

{% details "就寝时关闭遥控器的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn off living room remote at bedtime"
  triggers:
    - trigger: time
      at: "23:00:00"
  actions:
    - action: remote.turn_off
      target:
        entity_id: remote.living_room
{% endexample %}

{% enddetails %}

### 自动化：所有人离开时关闭遥控器

当一个人离开家时，关闭媒体遥控器。

- **触发器**：状态改变
  - **实体**：Paulus (`person.paulus`)
  - **变为**：离家
- **动作**：通过遥控器关闭
  - **目标**：客厅遥控器

{% details "离开后关闭遥控器的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn off living room remote when Paulus leaves"
  triggers:
    - trigger: state
      entity_id: person.paulus
      to: not_home
  actions:
    - action: remote.turn_off
      target:
        entity_id: remote.living_room
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
