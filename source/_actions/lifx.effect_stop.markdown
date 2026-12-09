---
title: "停止效果"
action: lifx.effect_stop
domain: lifx
description: "停止 LIFX 灯上正在运行的效果。"
related_actions:
  - lifx.effect_pulse
  - lifx.effect_colorloop
  - lifx.effect_move
  - lifx.effect_flame
  - lifx.effect_morph
  - lifx.effect_sky
  - lifx.set_state
---

**LIFX: 停止效果**动作会停止 LIFX 灯上正在运行的效果。使用它可以结束一个会一直运行直到你手动停止的效果，例如[颜色循环效果](/home-assistant/actions/lifx.effect_colorloop/)或[移动效果](/home-assistant/actions/lifx.effect_move/)，也可以提前结束一个较长的效果。

一次调用即可涵盖两类效果。Home Assistant 会停止它自己运行的效果，例如脉冲（Pulse）和颜色循环（Color loop），同时也会关闭在灯自身固件上运行的效果，例如移动（Move）、火焰（Flame）、变形（Morph）和天空（Sky）。未在运行效果的灯不会受到影响，因此将此动作指向整个区域或楼层是安全的。

{% include actions/ui_header.md %}

要在自动化或脚本中停止正在运行的效果：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择**创建自动化** > **创建新的自动化**。
3. 如果你正在设置新的自动化，请在**当**部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **LIFX: 停止效果**。
6. 选择你要控制的对象。在**按目标**下（参见[目标](#targets)），选择你的 LIFX 灯所在的区域（例如客厅或卧室）。你也可以选择楼层、设备、特定实体或标签。
7. 选择**保存**。

### 界面中的选项

此动作没有任何选项。你只需选择目标即可。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `lifx.effect_stop`。一个基本示例如下：

{% example %}
action: |
  action: lifx.effect_stop
  target:
    entity_id: light.living_room
{% endexample %}

这会停止客厅灯上正在运行的任何效果。

### YAML 中的选项

此动作没有任何选项。你只需提供目标即可。

{% include actions/targets.md domain="light" %}

## 需要了解的事项

- 此动作仅适用于属于 LIFX {% term integration %} 的灯。当你按实体指定目标而其中没有 LIFX 灯时，Home Assistant 会报告错误：“动作 lifx.effect_stop 的目标中不包含 LIFX 灯”。当你指定的区域、楼层、设备或标签中不包含 LIFX 灯时，则不会发生任何事情，也不会返回错误。
- 无论停止哪种效果，每盏灯都会恢复到效果开始前的颜色和电源状态。对于软件效果（脉冲和颜色循环），Home Assistant 会恢复该状态；对于固件效果（移动、火焰、变形和天空），灯会自行恢复。
- 此动作可能会关闭灯。如果一盏灯在效果开始时处于关闭状态且启用了**开机**，那么停止效果时它会被重新关闭。
- 在一盏灯上启动脉冲或颜色循环会结束该灯上已在运行的另一个软件效果，但不会清除固件效果（如移动、火焰、变形或天空）。当你想用软件效果替换固件效果，或者想让灯停止动态效果而不启动新效果时，请先使用此动作。
- 你也可以通过常规的 [`light.turn_on`](/home-assistant/actions/light.turn_on/) 动作停止效果，只需将其效果设置为 `effect_stop`。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：睡前停止所有灯光效果

在晚上 11 点，停止 LIFX 灯上仍在运行的任何效果并将其关闭，这样整夜不会有任何东西继续动态变化。

- **触发器**：时间
  - **时间**：`23:00`
- **动作**：LIFX: 停止效果
  - **目标**：客厅灯（`light.living_room`）
- **动作**：关闭灯
  - **目标**：客厅灯（`light.living_room`）

{% example %}
automation: |
  alias: "Stop light effects at bedtime"
  triggers:
    - trigger: time
      at: "23:00:00"
  actions:
    - action: lifx.effect_stop
      target:
        entity_id: light.living_room
    - action: light.turn_off
      target:
        entity_id: light.living_room
{% endexample %}

### 自动化：所有人离开时停止效果

当最后一个人离开家时，停止任何正在运行的效果，并向你的手机发送确认消息。

- **触发器**：数值状态越过阈值
  - **实体**：Home
  - **低于**：`1`
- **动作**：LIFX: 停止效果
  - **目标**：所有 LIFX 灯（`light.living_room`、`light.hallway`）
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% example %}
automation: |
  alias: "Stop light effects when everyone leaves"
  triggers:
    - trigger: numeric_state
      entity_id: zone.home
      below: 1
  actions:
    - action: lifx.effect_stop
      target:
        entity_id:
          - light.living_room
          - light.hallway
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          The light effects have been stopped.
{% endexample %}

{% include actions/stuck.md %}

{% include actions/related.md %}
