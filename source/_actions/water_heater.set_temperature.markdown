---
title: "设置热水器目标温度"
action: water_heater.set_temperature
domain: water_heater
description: "设置热水器的目标温度。"
related_actions:
  - water_heater.set_operation_mode
  - water_heater.set_away_mode
  - water_heater.turn_on
  - water_heater.turn_off
---

使用此动作设置热水器的目标温度，例如将储存的水保持在安全舒适的温度。

{% include actions/ui_header.md %}

要从自动化或脚本中设置目标温度：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您要设置的热水器。
6. 在该目标显示的动作中，选择 **Set water heater target temperature**。
7. 设置您要应用的 **Temperature**。可选地，同时设置要使用的 **Operation mode**。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Temperature:
  description: 要设置的目标温度，使用您配置的测量单位。
Operation mode:
  description: 设置目标温度时使用的运行模式。有关可能的模式列表，请参阅提供该热水器的集成的文档。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `water_heater.set_temperature`。一个基本示例如下：

{% example %}
action: |
  action: water_heater.set_temperature
  target:
    entity_id: water_heater.demo
  data:
    temperature: 60
{% endexample %}

这会将 `water_heater.demo` 的目标温度设置为 60 度。

### YAML 中的选项

{% options_yaml %}
temperature:
  description: 要设置的目标温度，使用您配置的测量单位。
  required: true
  type: float
operation_mode:
  description: 设置目标温度时使用的运行模式。有关可能的模式列表，请参阅提供该热水器的集成的文档。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md %}

## 值得了解

- 此动作仅适用于热水器实体（entity）。
- 为降低军团菌滋生的风险，请将储存的水保持在 60°C (140°F) 或更高。25°C 至 45°C (77°F 至 113°F) 之间的温度会让细菌滋生。
- 可接受的温度范围取决于您的热水器。如果数值超出设备支持的范围，动作将失败。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在早晨设置热水器温度

在设定的时间将热水器设置为特定的温度和模式。

- **Trigger**: Time: 07:15
- **Action**: Set water heater target temperature
  - **Target**: Utility room water heater
  - **Temperature**: 60
  - **Operation mode**: eco

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Set the water heater temperature in the morning"
    triggers:
      - trigger: time
        at: "07:15:00"
    actions:
      - action: water_heater.set_temperature
        target:
          entity_id: water_heater.utility_room
        data:
          temperature: 60
          operation_mode: eco
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
