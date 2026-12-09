---
title: "吸尘器遥控单步移动"
action: xiaomi_miio.vacuum_remote_control_move_step
domain: xiaomi_miio
description: "让小米扫地机器人执行一次遥控移动。"
related_actions:
  - xiaomi_miio.vacuum_remote_control_move
  - xiaomi_miio.vacuum_remote_control_start
---

**Xiaomi Home：吸尘器遥控单步移动** 动作会让小米扫地机器人进入遥控模式，执行一次移动，然后停止。与 [吸尘器遥控移动](/home-assistant/actions/xiaomi_miio.vacuum_remote_control_move/) 不同，您无需单独启动和停止遥控模式。

{% include actions/ui_header.md %}

要在自动化或脚本中执行一次移动：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见 [目标](#targets)），选择您想要控制的小米扫地机器人。
6. 在该目标显示的动作中，在 **Xiaomi Home** 下，选择 **吸尘器遥控单步移动**。
7. 设置 **速度**、**旋转** 和 **持续时间**。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Velocity:
  description: 移动的速度，介于 -0.29 和 0.29 之间。负值会让吸尘器向后移动。
Rotation:
  description: 移动的旋转角度，介于 -179 和 179 度之间。
Duration:
  description: 吸尘器应移动的时长，以毫秒为单位。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `xiaomi_miio.vacuum_remote_control_move_step`。一个基本示例如下：

{% example %}
action: |
  action: xiaomi_miio.vacuum_remote_control_move_step
  target:
    entity_id: vacuum.xiaomi_vacuum
  data:
    velocity: 0.2
    rotation: 0
    duration: 1500
{% endexample %}

这会让 `vacuum.xiaomi_vacuum` 向前移动一次，持续 1.5 秒，然后停止。

### YAML 中的选项

{% options_yaml %}
velocity:
  description: 移动的速度，介于 -0.29 和 0.29 之间。负值会让吸尘器向后移动。
  required: false
  type: float
rotation:
  description: 移动的旋转角度，介于 -179 和 179 度之间。
  required: false
  type: integer
duration:
  description: 吸尘器应移动的时长，以毫秒为单位。
  required: false
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md domain="vacuum" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
