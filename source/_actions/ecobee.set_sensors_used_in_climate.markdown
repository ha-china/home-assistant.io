---
title: "设置气候程序中使用的传感器"
action: ecobee.set_sensors_used_in_climate
domain: ecobee
description: "设置哪些传感器参与 ecobee 温控器上的气候程序。"
related_actions:
  - ecobee.set_occupancy_modes
  - ecobee.resume_program
---

**ecobee: 设置气候程序中使用的传感器** 动作用于设置哪些传感器参与 ecobee 温控器上的气候程序。

当您希望不同的房间根据程序影响温度时，这个功能非常实用，例如在睡眠（Sleep）程序中使用卧室传感器，而在居家（Home）程序中使用客厅传感器。

{% include actions/ui_header.md %}

要从自动化或脚本中设置气候程序使用的传感器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您想要更改的 ecobee 温控器。
6. 在该目标显示的动作中，在 **ecobee** 下，选择 **设置气候程序中使用的传感器**。
7. 选择要参与的 **传感器**。可选地，设置 **气候程序**。
8. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Sensors:
  description: 要设置为参与气候程序的传感器。
  required: true
Climate program:
  description: 要在其上启用传感器的气候程序名称。默认为当前活动的程序。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `ecobee.set_sensors_used_in_climate`。一个基本示例如下：

{% example %}
action: |
  action: ecobee.set_sensors_used_in_climate
  target:
    entity_id: climate.living_room
  data:
    preset_mode: "Home"
    device_ids:
      - 1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d
{% endexample %}

这会将给定的传感器设置为参与 `climate.living_room` 上的 `Home` 程序。

### YAML 中的选项

{% options_yaml %}
device_ids:
  description: >
    要设置为参与气候程序的传感器的设备 ID。
  required: true
  type: list
preset_mode:
  description: >
    要在其上启用传感器的气候程序名称。默认为
    当前活动的程序。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="climate" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
