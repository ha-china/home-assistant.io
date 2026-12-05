---
title: "关闭热水器"
action: water_heater.turn_off
domain: water_heater
description: "关闭热水器。"
related_actions:
  - water_heater.turn_on
  - water_heater.set_temperature
  - water_heater.set_operation_mode
  - water_heater.set_away_mode
---

使用此动作关闭热水器，例如在您外出时停止加热水。

{% include actions/ui_header.md %}

要从自动化或脚本中关闭热水器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您要关闭的热水器。
6. 在该目标显示的动作中，选择 **关闭热水器**。
7. 选择 **保存**。

### 用户界面中的选项

除目标外，此动作没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `water_heater.turn_off`。一个基本示例如下：

{% example %}
action: |
  action: water_heater.turn_off
  target:
    entity_id: water_heater.demo
{% endexample %}

这将关闭 `water_heater.demo`。

### YAML 中的选项

除目标外，此动作没有其他附加 YAML 选项。

{% include actions/targets.md %}

## 了解更多

- 此动作仅适用于热水器实体（entity）。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在夜间关闭热水器

在设定的时间关闭热水器，例如在所有人睡觉时节省能源。

- **触发器**：时间：23:30
- **动作**：关闭热水器
  - **目标**：设备间热水器

{% details "显示示例 YAML" %}

{% example %}
automation: |
  - alias: "Turn off the water heater overnight"
    triggers:
      - trigger: time
        at: "23:30:00"
    actions:
      - action: water_heater.turn_off
        target:
          entity_id: water_heater.utility_room
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
