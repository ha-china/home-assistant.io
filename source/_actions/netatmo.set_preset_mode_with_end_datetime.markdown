---
title: "设置带结束日期和时间的预设模式"
action: netatmo.set_preset_mode_with_end_datetime
domain: netatmo
description: "为 Netatmo 温控设备设置预设模式，直到所选的日期和时间。"
related_actions:
  - netatmo.set_schedule
  - netatmo.set_temperature_with_end_datetime
  - netatmo.set_temperature_with_time_period
  - netatmo.clear_temperature_setting
---

使用此动作可将 Netatmo 温控设备（climate device）置于预设模式，例如离家或防冻保护，直到您选择的日期和时间。到达该时刻后，设备将恢复其常规计划。

{% include actions/ui_header.md %}

要从自动化或脚本中设置带结束日期和时间的预设模式：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要控制的对象。在 **By target** 下（参见[目标](#targets)），选择您要控制的 Netatmo 温控设备。
6. 在该目标显示的动作中，在 **Netatmo** 下，选择 **Set preset mode with end date & time**。
7. 设置 **Preset mode** 和 **End date & time**。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Preset mode:
  description: 要设置的预设模式。可用的预设为 away 和 frost guard。
End date & time:
  description: 预设模式保持生效的截止日期和时间。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `netatmo.set_preset_mode_with_end_datetime`。一个基本示例如下：

{% example %}
action: |
  action: netatmo.set_preset_mode_with_end_datetime
  target:
    entity_id: climate.living_room
  data:
    preset_mode: away
    end_datetime: "2025-04-20 05:04:20"
{% endexample %}

这会将 `climate.living_room` 设置为 away 预设，直到给定的日期和时间。

### YAML 中的选项

{% options_yaml %}
preset_mode:
  description: 要设置的预设模式。可用的预设为 `away` 和 `frost_guard`。
  required: true
  type: string
end_datetime:
  description: 预设模式保持生效的截止日期和时间。
  required: true
  type: datetime
{% endoptions_yaml %}

{% include actions/targets.md entity_type="Netatmo thermostat" example="climate.living_room" %}

## 了解更多

- 当到达结束日期和时间时，温控设备将恢复其当前生效的计划。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
