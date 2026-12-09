---
title: "通过遥控器打开"
action: remote.turn_on
domain: remote
description: "通过遥控器实体发送打开命令。部分遥控器还可以启动特定的活动。"
related_actions:
  - remote.turn_off
  - remote.toggle
  - remote.send_command
---

**通过遥控器打开**（Turn on via remote）动作通过遥控器{% term entity %}发送打开命令。当自动化或脚本需要打开由遥控器控制的设备（如电视、功放或媒体系统）时，可以使用此动作。

部分遥控器集成支持活动。如果支持，你还可以选择要启动的已保存活动。

{% include actions/ui_header.md %}

要在自动化或脚本中打开某个设备：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create** 新建一个。
3. 如果你在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择你要控制的设备。在 **By target** 下（参见[目标](#targets)），选择应发送命令的遥控器实体、设备、区域、楼层或标签。
6. 在该目标显示的动作中，选择 **Turn on via remote**。
7. _可选_：在 **Activity** 中输入要启动的活动。此字段仅对支持活动的遥控器实体可用。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Activity:
  description: 要启动的活动 ID 或活动名称。此选项仅对支持活动的遥控器实体可用。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `remote.turn_on`。一个基本示例如下：

{% example %}
action: |
  action: remote.turn_on
  target:
    entity_id: remote.living_room
{% endexample %}

这会通过 `remote.living_room` 发送打开命令。

### YAML 中的选项

{% options_yaml %}
activity:
  description: >
    要启动的活动 ID 或活动名称。此选项仅对支持活动的遥控器实体有效。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- 此动作以遥控器实体为目标。
- 仅当所选遥控器支持活动时，才会显示 **Activity** 选项。
- 如果遥控器不可用，Home Assistant 将无法发送命令。
- 要关闭遥控器，请使用[通过遥控器关闭](/home-assistant/actions/remote.turn_off/)。要使用一个动作在开和关之间切换，请使用[通过遥控器切换](/home-assistant/actions/remote.toggle/)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：日落时启动已保存的活动

在日落时，在支持活动的遥控器上启动已保存的晚间活动。

- **触发器**：日落
- **动作**：Turn on via remote
  - **目标**：客厅遥控器
  - **活动**：Evening TV

{% details "启动晚间活动的 YAML 示例" %}

{% example %}
automation: |
  alias: "Start evening TV activity at sunset"
  triggers:
    - trigger: sun.sunset
  actions:
    - action: remote.turn_on
      target:
        entity_id: remote.living_room
      data:
        activity: "Evening TV"
{% endexample %}

{% enddetails %}

### 自动化：有人到家时打开媒体系统

当某人在天黑后到家时，打开客厅遥控器。

- **触发器**：状态改变
  - **实体**：Paulus（`person.paulus`）
  - **变为**：Home
- **条件**：太阳已落山
- **动作**：Turn on via remote
  - **目标**：客厅遥控器

{% details "到家后打开遥控器的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn on living room remote after arrival"
  triggers:
    - trigger: state
      entity_id: person.paulus
      to: home
  conditions:
    - condition: sun.is_set
  actions:
    - action: remote.turn_on
      target:
        entity_id: remote.living_room
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
