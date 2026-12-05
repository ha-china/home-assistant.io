---
title: "在指定时间段内设置温度"
action: netatmo.set_temperature_with_time_period
domain: netatmo
description: "为 Netatmo 气候设备设置一个在所选时间段内生效的目标温度。"
related_actions:
  - netatmo.set_temperature_with_end_datetime
  - netatmo.set_preset_mode_with_end_datetime
  - netatmo.set_schedule
  - netatmo.clear_temperature_setting
---

使用此动作可以为 Netatmo 气候设备设置一个目标温度，该温度会在您选择的时间段内保持生效，例如接下来的三个小时。当该时间段结束后，设备会恢复到其常规计划。

{% include actions/ui_header.md %}

要在自动化或脚本中为某个时间段设置温度：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您想要控制的 Netatmo 气候设备。
6. 在该目标显示的动作中，在 **Netatmo** 下，选择 **在指定时间段内设置温度**。
7. 设置 **目标温度** 和 **时间段**。
8. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Target temperature:
  description: 设备的目标温度，介于 7 到 30 度之间。
Time period:
  description: 目标温度保持生效的时长。默认为三小时。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `netatmo.set_temperature_with_time_period`。一个基本示例如下：

{% example %}
action: |
  action: netatmo.set_temperature_with_time_period
  target:
    entity_id: climate.living_room
  data:
    target_temperature: 19.5
    time_period:
      hours: 2
{% endexample %}

这会将 `climate.living_room` 在接下来的两小时内设置为 19.5 度。

### YAML 中的选项

{% options_yaml %}
target_temperature:
  description: 设备的目标温度，介于 7 到 30 度之间。
  required: true
  type: float
time_period:
  description: 目标温度保持生效的时长。默认为三小时。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md entity_type="Netatmo thermostat" example="climate.living_room" %}

## 温馨提示

- 当时间段结束时，气候设备会恢复到其当前生效的计划。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
