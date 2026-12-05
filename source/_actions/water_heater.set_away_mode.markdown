---
title: "设置热水器离家模式"
action: water_heater.set_away_mode
domain: water_heater
description: "打开或关闭热水器的离家模式。"
related_actions:
  - water_heater.set_temperature
  - water_heater.set_operation_mode
  - water_heater.turn_on
  - water_heater.turn_off
---

使用此动作打开或关闭热水器的离家模式，例如在您离家时节省能源。

{% include actions/ui_header.md %}

要在自动化或脚本中设置离家模式：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您要设置的热水器。
6. 在该目标显示的动作中，选择 **设置热水器离家模式**。
7. 打开或关闭 **离家模式**。
8. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Away mode:
  description: 打开或关闭离家模式。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `water_heater.set_away_mode`。一个基本示例如下：

{% example %}
action: |
  action: water_heater.set_away_mode
  target:
    entity_id: water_heater.demo
  data:
    away_mode: true
{% endexample %}

这会为 `water_heater.demo` 打开离家模式。

### YAML 中的选项

{% options_yaml %}
away_mode:
  description: 打开或关闭离家模式。使用 `true` 启用离家模式，或使用 `false` 禁用它。
  required: true
  type: boolean
  default: false
{% endoptions_yaml %}

{% include actions/targets.md %}

## 需要了解的信息

- 此动作仅适用于支持离家模式的热水器实体（entity）。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：当所有人离开时启用离家模式

当最后一个人离开家时，为热水器打开离家模式。

- **触发器**：状态改变：Person 变为 not_home
- **动作**：设置热水器离家模式
  - **目标**：设备间热水器
  - **离家模式**：开

{% details "显示示例 YAML" %}

{% example %}
automation: |
  - alias: "Enable water heater away mode when everyone leaves"
    triggers:
      - trigger: state
        entity_id: person.alex
        to: "not_home"
    actions:
      - action: water_heater.set_away_mode
        target:
          entity_id: water_heater.utility_room
        data:
          away_mode: true
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
