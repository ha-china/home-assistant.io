---
title: "风扇摆动"
action: fan.oscillate
domain: fan
description: "控制风扇的摆动。"
related_actions:
  - fan.turn_on
  - fan.turn_off
---

当你想让气流覆盖更大的区域时，**风扇摆动**动作非常有用。当房间里有更多人时，可以用它开启摆动；当你想让风朝一个方向吹时，可以用它关闭摆动。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你在创建自动化，请在 **当** 部分添加触发器。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择你要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择你要控制的风扇。你也可以选择区域、楼层、设备或标签。
6. 在该目标显示的动作中，选择 **风扇摆动**。
7. 在 **摆动** 下，选择摆动应开启还是关闭。
8. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Oscillating:
  description: 开启或关闭摆动。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `fan.oscillate`。一个基本示例如下：

{% example %}
action: |
  action: fan.oscillate
  target:
    entity_id: fan.living_room
  data:
    oscillating: true
{% endexample %}

这会为 `fan.living_room` 开启摆动。

### YAML 中的选项

{% options_yaml %}
oscillating:
  description: 开启或关闭摆动。接受 `true` 或 `false`。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md %}

## 需要了解的信息

- 此动作仅适用于支持摆动的风扇。
- 它只更改摆动设置，本身不会开启或关闭风扇。
- 要启动风扇并设置其他选项，请使用[开启风扇](/home-assistant/actions/fan.turn_on/)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：晚餐开始时开启摆动

如果餐厅里有几个人，更宽的气流范围可以让房间感觉更舒适。

- **触发器**：时间：18:30
- **动作**：风扇摆动
  - **目标**：餐厅风扇
  - **摆动**：开

{% details "晚餐时间更宽气流的 YAML 示例" %}

{% example %}
automation: |
  alias: "Dining room fan oscillation on"
  triggers:
    - trigger: time
      at: "18:30:00"
  actions:
    - action: fan.oscillate
      target:
        entity_id: fan.dining_room
      data:
        oscillating: true
{% endexample %}

{% enddetails %}

### 自动化：视频通话期间关闭摆动

如果风扇把桌上的纸张吹得到处都是，你可以在预定的会议前停止摆动。

- **触发器**：时间：09:00
- **动作**：风扇摆动
  - **目标**：办公室风扇
  - **摆动**：关

{% details "通话期间稳定气流的 YAML 示例" %}

{% example %}
automation: |
  alias: "Office fan oscillation off for calls"
  triggers:
    - trigger: time
      at: "09:00:00"
  actions:
    - action: fan.oscillate
      target:
        entity_id: fan.office
      data:
        oscillating: false
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
