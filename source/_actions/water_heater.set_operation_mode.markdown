---
title: "设置热水器运行模式"
action: water_heater.set_operation_mode
domain: water_heater
description: "设置热水器的运行模式。"
related_actions:
  - water_heater.set_temperature
  - water_heater.set_away_mode
  - water_heater.turn_on
  - water_heater.turn_off
---

使用此动作设置热水器的运行模式，例如切换到节能模式或高需求模式。可用的模式及每种模式的功能取决于设备。

{% include actions/ui_header.md %}

要在自动化或脚本中设置运行模式：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您要设置的热水器。
6. 在该目标显示的动作中，选择 **Set water heater operation mode**。
7. 设置您要应用的 **Operation mode**。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Operation mode:
  description: 要设置的运行模式。必须是您的热水器支持的模式之一，例如 "eco"、"electric" 或 "heat_pump"。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `water_heater.set_operation_mode`。一个基本示例如下：

{% example %}
action: |
  action: water_heater.set_operation_mode
  target:
    entity_id: water_heater.demo
  data:
    operation_mode: eco
{% endexample %}

这会将 `water_heater.demo` 设置为 `eco` 运行模式。

### YAML 中的选项

{% options_yaml %}
operation_mode:
  description: 要设置的运行模式。必须是您的热水器支持的模式之一，例如 "eco"、"electric" 或 "heat_pump"。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- 此动作仅适用于热水器实体（entity）。
- 如果您提供的模式不是热水器支持的模式，此动作将失败。请查阅提供该热水器集成的文档，了解其可用模式。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：早上将热水器切换到节能模式

在设定的时间将热水器设置为特定的运行模式。

- **Trigger**: Time: 07:15
- **Action**: Set water heater operation mode
  - **Target**: Utility room water heater
  - **Operation mode**: eco

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Switch the water heater to eco mode"
    triggers:
      - trigger: time
        at: "07:15:00"
    actions:
      - action: water_heater.set_operation_mode
        target:
          entity_id: water_heater.utility_room
        data:
          operation_mode: eco
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
