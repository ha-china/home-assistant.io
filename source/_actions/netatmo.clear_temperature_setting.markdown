---
title: "清除温度设置"
action: netatmo.clear_temperature_setting
domain: netatmo
description: "清除 Netatmo 温控设备上的手动温度设置。"
related_actions:
  - netatmo.set_temperature_with_end_datetime
  - netatmo.set_temperature_with_time_period
  - netatmo.set_preset_mode_with_end_datetime
  - netatmo.set_schedule
---

使用此动作清除 Netatmo 温控设备上的任何手动温度设置。设备将恢复到当前的预设模式或计划。

{% include actions/ui_header.md %}

要从自动化或脚本中清除温度设置：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要控制的 Netatmo 温控设备。
6. 在该目标显示的动作中，在 **Netatmo** 下，选择 **Clear temperature setting**。
7. 选择 **Save**。

### 界面中的选项

此动作在界面中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `netatmo.clear_temperature_setting`。一个基本示例如下：

{% example %}
action: |
  action: netatmo.clear_temperature_setting
  target:
    entity_id: climate.living_room
{% endexample %}

这将清除 `climate.living_room` 上的任何手动温度设置。

{% include actions/targets.md entity_type="Netatmo thermostat" example="climate.living_room" %}

## 温馨提示

- 清除设置后，设备将重新遵循其当前的预设模式或计划。这非常适合用来撤销自动化中早先设置的手动温度。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
