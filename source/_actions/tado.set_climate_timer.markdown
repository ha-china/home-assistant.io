---
title: "设置气候定时器"
action: tado.set_climate_timer
domain: tado
description: "在设定的时间内开启 Tado 气候实体。"
related_actions:
  - tado.set_water_heater_timer
  - tado.set_climate_temperature_offset
  - tado.add_meter_reading
---

**Tado: 设置气候定时器** 动作会将 Tado 气候设备（例如散热器阀门）切换到目标温度并保持设定的时间。这相当于手动增强：设备会加热到你选择的温度，然后恢复到原有日程。

你可以设置固定的时间段，也可以选择一个覆盖（overlay）来决定更改何时结束，例如保持到下一个日程时间段。

{% include actions/ui_header.md %}

要从自动化或脚本中设置气候定时器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在创建新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他对象调用时运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Tado: 设置气候定时器**。
6. 在 **目标** 下，选择要控制的气候实体。
7. 输入 **温度**，并可选地输入 **时间段** 或 **覆盖**。
8. 选择 **保存**。

{% include actions/targets.md domain="climate" %}

### 界面中的选项

{% options_ui %}
Temperature:
  description: 要将气候实体设置到的目标温度。
  required: true
Time period:
  description: 该更改应持续的时间长度，例如 01:30:00。请选择此项或一个覆盖。
  required: false
Overlay:
  description: "请选择此项或一个时间段。它决定更改何时结束：NEXT_TIME_BLOCK 会保持到下一个日程时间段，MANUAL 会保持到你将其移除，TADO_DEFAULT 则使用 Tado 应用中的设置。"
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `tado.set_climate_timer`。一个基本示例如下：

{% example %}
action: |
  action: tado.set_climate_timer
  target:
    entity_id: climate.heating
  data:
    temperature: 20.5
    time_period: "01:30:00"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
temperature:
  description: >
    要将气候实体设置到的目标温度。
  required: true
  type: float
time_period:
  description: >
    该更改应持续的时间长度，例如 01:30:00。
    请选择此项或一个覆盖。
  required: false
  type: string
requested_overlay:
  description: >
    请选择此项或一个时间段。它决定更改何时结束：
    NEXT_TIME_BLOCK 会保持到下一个日程时间段，MANUAL 会保持到
    你将其移除，TADO_DEFAULT 则使用 Tado 应用中的设置。
  required: false
  type: string
{% endoptions_yaml %}

## 注意事项

- 请设置时间段或覆盖中的一项，不要同时设置两者。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 脚本：同时提升供暖和热水

使用单个脚本同时提升散热器和热水的温度。在寒冷的早晨作为仪表盘按钮非常方便。

- **动作**：Tado: 设置气候定时器
  - **目标**：供暖
  - **温度**：`25`°
  - **时间段**：`01:30:00`
- **动作**：Tado: 设置热水器定时器
  - **目标**：热水
  - **时间段**：`01:30:00`

{% details "YAML example for boosting heating and hot water" %}

{% example %}
script: |
  alias: "Boost heating and hot water"
  sequence:
    - action: tado.set_climate_timer
      target:
        entity_id: climate.heating
      data:
        temperature: 25
        time_period: "01:30:00"
    - action: tado.set_water_heater_timer
      target:
        entity_id: water_heater.hot_water
      data:
        time_period: "01:30:00"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
