---
title: "设置区域覆盖"
action: evohome.set_zone_override
domain: evohome
description: "覆盖供暖区域的设定温度，可以无限期持续，也可以持续一段设定的时间。"
related_actions:
  - evohome.set_dhw_override
  - evohome.set_system_mode
---

使用此动作可以覆盖供暖区域按计划设定的温度，例如让客厅比计划时间提前升温。覆盖可以是无限期的，也可以持续一段设定的时间，之后该区域将恢复遵循其原有计划。

{% include actions/ui_header.md %}

要在自动化或脚本中覆盖某个区域的设定温度：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在创建新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您想要覆盖的供暖区域。
6. 在该目标显示的动作中，在 **Honeywell Total Connect Comfort (Europe)** 下，选择 **设置区域覆盖**。
7. 设置 **设定温度**，以及可选的 **持续时间**。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Setpoint:
  description: 用于替代计划设定温度的温度值。
Duration:
  description: 覆盖持续多长时间后该区域恢复遵循其计划。如果留空，覆盖将无限期持续。如果设置为零，覆盖将持续到下一个计划设定温度。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `evohome.set_zone_override`。一个基本示例如下：

{% example %}
action: |
  action: evohome.set_zone_override
  target:
    entity_id: climate.lounge_room
  data:
    setpoint: 19.5
    duration: "02:00"
{% endexample %}

这会将客厅保持在 19.5 °C 两小时，然后让其恢复遵循原有计划。

### YAML 中的选项

{% options_yaml %}
setpoint:
  description: >
    用于替代计划设定温度的温度值，范围在 4 到
    35 °C 之间。
  required: true
  type: float
duration:
  description: >
    覆盖持续多长时间后该区域恢复遵循其计划，最长
    24 小时。如果省略，覆盖将无限期持续。如果设置为零，
    覆盖将持续到下一个计划设定温度。
  required: false
  type: time
{% endoptions_yaml %}

{% include actions/targets.md domain="climate" %}

## 温馨提示

- 如果希望覆盖一直保持有效直到您手动更改，请将持续时间留空。如果希望覆盖在一段时间后自动恢复，请设置持续时间。
- 持续时间为零是一种特殊情况：覆盖仅持续到下一个计划设定温度。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在早晨闹钟前预热浴室

在工作日闹钟响起前半小时，将浴室区域覆盖为舒适的温度，然后让其恢复遵循原有计划。

- **触发器**：时间，工作日 06:00
- **动作**：Honeywell Total Connect Comfort (Europe)：设置区域覆盖
  - **目标**：浴室恒温器
  - **设定温度**：`21`
  - **持续时间**：`01:00`

{% details "预热浴室的 YAML 示例" %}

{% example %}
automation: |
  alias: "Warm the bathroom before the alarm"
  triggers:
    - trigger: time
      at: "06:00:00"
  conditions:
    - condition: time
      weekday:
        - mon
        - tue
        - wed
        - thu
        - fri
  actions:
    - action: evohome.set_zone_override
      target:
        entity_id: climate.bathroom
      data:
        setpoint: 21
        duration: "01:00"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
