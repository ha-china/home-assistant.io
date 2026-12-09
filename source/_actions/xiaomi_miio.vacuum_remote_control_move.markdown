---
title: "吸尘器遥控移动"
action: xiaomi_miio.vacuum_remote_control_move
domain: xiaomi_miio
description: "在小米扫地机器人处于遥控模式时对其进行操控。"
related_actions:
  - xiaomi_miio.vacuum_remote_control_start
  - xiaomi_miio.vacuum_remote_control_move_step
  - xiaomi_miio.vacuum_remote_control_stop
---

**Xiaomi Home: 吸尘器遥控移动**动作可操控小米扫地机器人。首先使用[吸尘器遥控启动](/home-assistant/actions/xiaomi_miio.vacuum_remote_control_start/)动作将吸尘器置于遥控模式，然后调用此动作来设置移动的速度、旋转角度和持续时间。

{% include actions/ui_header.md %}

要从自动化或脚本中移动吸尘器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新的自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 选择您要控制的设备。在**按目标**下（参见[目标](#targets)），选择您要控制的小米扫地机器人。
6. 在该目标显示的动作中，在 **Xiaomi Home** 下，选择**吸尘器遥控移动**。
7. 设置**速度**、**旋转**和**持续时间**。
8. 选择**保存**。

### 界面中的选项

{% options_ui %}
Velocity:
  description: 移动的速度，介于 -0.29 和 0.29 之间。负值使吸尘器向后移动。
Rotation:
  description: 移动的旋转角度，介于 -179 和 179 度之间。
Duration:
  description: 吸尘器应移动的时长，以毫秒为单位。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `xiaomi_miio.vacuum_remote_control_move`。一个基本示例如下：

{% example %}
action: |
  action: xiaomi_miio.vacuum_remote_control_move
  target:
    entity_id: vacuum.xiaomi_vacuum
  data:
    velocity: 0.2
    rotation: 0
    duration: 1500
{% endexample %}

这会使 `vacuum.xiaomi_vacuum` 向前移动 1.5 秒。

### YAML 中的选项

{% options_yaml %}
velocity:
  description: 移动的速度，介于 -0.29 和 0.29 之间。负值使吸尘器向后移动。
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
