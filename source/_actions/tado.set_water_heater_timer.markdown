---
title: "设置热水器定时器"
action: tado.set_water_heater_timer
domain: tado
description: "将 Tado 热水器开启一段设定的时间。"
related_actions:
  - tado.set_climate_timer
  - tado.set_climate_temperature_offset
  - tado.add_meter_reading
---

**Tado: 设置热水器定时器** 动作会将 Tado 热水器开启一段设定的时间。这相当于一次手动增压：热水器会在你选择的时段内运行，然后恢复为原来的日程安排。

你可以选择性地设置热水器在增压期间应达到的目标温度。

{% include actions/ui_header.md %}

要从自动化或脚本中设置热水器定时器：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器。它们会在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Tado: 设置热水器定时器**。
6. 在 **目标** 下，选择要控制的热水器实体。
7. 输入 **时间段**，以及可选的 **温度**。
8. 选择 **保存**。

{% include actions/targets.md domain="water_heater" %}

### UI 中的选项

{% options_ui %}
Time period:
  description: 增压应持续的时间长度，例如 01:30:00。
  required: true
Temperature:
  description: 要为热水器设置的目标温度。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，请将此动作称为 `tado.set_water_heater_timer`。一个基本示例如下所示：

{% example %}
action: |
  action: tado.set_water_heater_timer
  target:
    entity_id: water_heater.hot_water
  data:
    time_period: "01:30:00"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
time_period:
  description: >
    增压应持续的时间长度，例如 01:30:00。
  required: true
  type: string
  default: "01:00:00"
temperature:
  description: >
    要为热水器设置的目标温度。
  required: false
  type: float
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
