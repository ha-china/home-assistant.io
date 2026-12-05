---
title: "设置生活热水覆盖"
action: evohome.set_dhw_override
domain: evohome
description: "覆盖生活热水的状态，可以无限期覆盖，也可以在设定的时间内覆盖。"
related_actions:
  - evohome.set_zone_override
  - evohome.set_system_mode
---

使用此操作可以覆盖 <abbr title="domestic hot water">DHW</abbr>（生活热水）控制器的计划状态，例如立即加热热水，而不用等待下一个计划时段。覆盖可以是无限期的，也可以运行一段设定的时间，之后控制器将恢复遵循其计划。

{% include actions/ui_header.md %}

要在自动化或脚本中覆盖热水状态：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见 [Targets](#targets)），选择您想要覆盖的热水控制器。
6. 在该目标显示的动作中，在 **Honeywell Total Connect Comfort (Europe)** 下，选择 **Set DHW override**。
7. 设置 **State**，以及可选的 **Duration**。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
State:
  description: 打开热水以加热至设定点，或关闭。
Duration:
  description: 覆盖持续多长时间后控制器恢复其计划。如果留空，覆盖为无限期。如果设置为零，覆盖将持续到下一个计划的状态变更。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `evohome.set_dhw_override`。一个基本示例如下：

{% example %}
action: |
  action: evohome.set_dhw_override
  target:
    entity_id: water_heater.dhw_controller
  data:
    state: true
    duration: "02:00"
{% endexample %}

这会加热热水两个小时，然后让控制器恢复其计划。

### YAML 中的选项

{% options_yaml %}
state:
  description: >
    打开热水（`true`）以加热至设定点，或关闭
    （`false`）。
  required: true
  type: boolean
  default: false
duration:
  description: >
    覆盖持续多长时间后控制器恢复其计划，最长 24 小时。如果省略，覆盖为无限期。如果设置
    为零，覆盖将持续到下一个计划的状态变更。
  required: false
  type: time
{% endoptions_yaml %}

{% include actions/targets.md domain="water_heater" %}

## 了解更多

- 将时长留空可获得永久覆盖，直到您手动更改为止。设置时长可获得临时覆盖，它会自动恢复。
- 时长为零是一种特殊情况：覆盖仅持续到下一个计划的状态变更。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在低谷电价开始时加热热水

当您的低谷电价时段开始时，将热水覆盖为开启两小时，以便在电价较低时加热。

- **Trigger**: State changed
  - **Entity**: Off peak tariff sensor
  - **To**: On
- **Action**: Honeywell Total Connect Comfort (Europe): Set DHW override
  - **Target**: Dhw controller water heater
  - **State**: On
  - **Duration**: `02:00`

{% details "YAML example for heating water off-peak" %}

{% example %}
automation: |
  alias: "Heat water during off-peak hours"
  triggers:
    - trigger: state
      entity_id: binary_sensor.off_peak_tariff
      to: "on"
  actions:
    - action: evohome.set_dhw_override
      target:
        entity_id: water_heater.dhw_controller
      data:
        state: true
        duration: "02:00"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
