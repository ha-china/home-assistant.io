---
title: "吸尘器遥控启动"
action: xiaomi_miio.vacuum_remote_control_start
domain: xiaomi_miio
description: "让小米扫地机器人进入遥控模式。"
related_actions:
  - xiaomi_miio.vacuum_remote_control_move
  - xiaomi_miio.vacuum_remote_control_stop
---

**Xiaomi Home：吸尘器遥控启动**动作可让小米扫地机器人进入遥控模式。进入该模式后，你可以使用[吸尘器遥控移动](/home-assistant/actions/xiaomi_miio.vacuum_remote_control_move/)动作来操控它。完成后，请使用[吸尘器遥控停止](/home-assistant/actions/xiaomi_miio.vacuum_remote_control_stop/)。

{% include actions/ui_header.md %}

要从自动化或脚本中启动遥控模式：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 选择你要控制的设备。在**按目标**下（参见[目标](#targets)），选择你要控制的小米扫地机器人。
6. 在该目标显示的动作中，在 **Xiaomi Home** 下，选择**吸尘器遥控启动**。
7. 选择**保存**。

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `xiaomi_miio.vacuum_remote_control_start`。一个基本示例如下：

{% example %}
action: |
  action: xiaomi_miio.vacuum_remote_control_start
  target:
    entity_id: vacuum.xiaomi_vacuum
{% endexample %}

这会让 `vacuum.xiaomi_vacuum` 进入遥控模式。

{% include actions/targets.md domain="vacuum" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
