---
title: "设置带结束日期和时间的温度"
action: netatmo.set_temperature_with_end_datetime
domain: netatmo
description: "为 Netatmo 气候设备设置目标温度，持续到所选的日期和时间。"
related_actions:
  - netatmo.set_temperature_with_time_period
  - netatmo.set_preset_mode_with_end_datetime
  - netatmo.set_schedule
  - netatmo.clear_temperature_setting
---

使用此动作（action）为 Netatmo 气候设备设置目标温度，该温度会一直生效，直到您选择的日期和时间。到达该时刻后，设备将恢复其常规计划。

{% include actions/ui_header.md %}

要从自动化（automation）或脚本（script）中设置带结束日期和时间的温度：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您要控制的 Netatmo 气候设备。
6. 在该目标显示的动作中，在 **Netatmo** 下，选择 **设置带结束日期和时间的温度**。
7. 设置 **目标温度** 和 **结束日期和时间**。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Target temperature:
  description: 设备的目标温度，介于 7 到 30 度之间。
End date & time:
  description: 目标温度保持生效的截止日期和时间。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `netatmo.set_temperature_with_end_datetime`。一个基本示例如下：

{% example %}
action: |
  action: netatmo.set_temperature_with_end_datetime
  target:
    entity_id: climate.living_room
  data:
    target_temperature: 19.5
    end_datetime: "2025-04-20 05:04:20"
{% endexample %}

这会将 `climate.living_room` 设置为 19.5 度，直到给定的日期和时间。

### YAML 中的选项

{% options_yaml %}
target_temperature:
  description: 设备的目标温度，介于 7 到 30 度之间。
  required: true
  type: float
end_datetime:
  description: 目标温度保持生效的截止日期和时间。
  required: true
  type: datetime
{% endoptions_yaml %}

{% include actions/targets.md entity_type="Netatmo thermostat" example="climate.living_room" %}

## 了解更多

- 当到达结束日期和时间时，气候设备将恢复其当前生效的计划。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
