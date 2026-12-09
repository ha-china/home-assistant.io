---
title: "降低风扇转速"
action: fan.decrease_speed
domain: fan
description: "降低风扇的转速。"
related_actions:
  - fan.increase_speed
  - fan.set_percentage
---

当您想要更柔和的风量而不必指定确切的最终值时，**降低风扇转速**动作非常有用。您可以用它将风扇转速降低一档，或降低您选择的百分比。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在创建自动化，请在 **当** 部分添加触发器。
4. 在 **那么执行** 部分，选择 **添加动作**。
5. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您要控制的风扇。您也可以选择区域、楼层、设备或标签。
6. 在该目标显示的动作中，选择 **降低风扇转速**。
7. 可选：在 **递减量** 下，设置转速应降低多少。
8. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Decrement:
  description: 转速应降低多少，以百分比表示。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `fan.decrease_speed`。一个基本示例如下：

{% example %}
action: |
  action: fan.decrease_speed
  target:
    entity_id: fan.bedroom
  data:
    percentage_step: 15
{% endexample %}

这会将 `fan.bedroom` 的转速降低 15%。

### YAML 中的选项

{% options_yaml %}
percentage_step:
  description: 转速应降低多少，以百分比表示。
  required: false
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- 此动作仅适用于支持转速控制的风扇。
- 如果将 **递减量** 留空，则由集成决定步长。
- 若要设置确切的转速，请使用[设置风扇转速](/home-assistant/actions/fan.set_percentage/)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在入睡之前降低卧室风扇转速

在夜幕降临后稍微减小风量。

- **触发器**：时间：23:00
- **动作**：降低风扇转速
  - **目标**：卧室风扇
  - **递减量**：`10`%

{% details "让睡前风扇更安静的 YAML 示例" %}

{% example %}
automation: |
  alias: "Decrease bedroom fan speed at night"
  triggers:
    - trigger: time
      at: "23:00:00"
  actions:
    - action: fan.decrease_speed
      target:
        entity_id: fan.bedroom
      data:
        percentage_step: 10
{% endexample %}

{% enddetails %}

### 自动化：日落后降低客厅风扇转速

当天色转凉后，您可能只需要更柔和的风量。

- **触发器**：状态改变
  - **实体**：太阳
  - **变为**：地平线以下
- **动作**：降低风扇转速
  - **目标**：客厅风扇
  - **递减量**：`20`%

{% details "日落时降低风扇转速的 YAML 示例" %}

{% example %}
automation: |
  alias: "Decrease living room fan after sunset"
  triggers:
    - trigger: state
      entity_id: sun.sun
      to: below_horizon
  actions:
    - action: fan.decrease_speed
      target:
        entity_id: fan.living_room
      data:
        percentage_step: 20
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
