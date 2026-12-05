---
title: "关闭开关"
action: switch.turn_off
domain: switch
description: "关闭一个开关。"
related_actions:
  - switch.turn_on
  - switch.toggle
---

使用此动作可以关闭开关。开关{% term entity %}表示具有简单开和关状态的事物，例如智能插头、墙壁插座、继电器，或者设备上可以启用和禁用的某项功能。

如果开关已经处于关闭状态，运行此动作不会产生任何变化。

{% include actions/ui_header.md %}

要从自动化或脚本中关闭开关：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要关闭的开关。您也可以选择一个区域、楼层、设备或标签。
6. 从该目标显示的动作中，选择 **Turn off switch**。
7. 选择 **Save**。

### UI 中的选项

除了目标之外，此动作没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `switch.turn_off`。一个基本示例如下：

{% example %}
action: |
  action: switch.turn_off
  target:
    entity_id: switch.coffee_machine
{% endexample %}

这会关闭 `switch.coffee_machine` 实体。

### YAML 中的选项

除了目标之外，此动作没有其他附加 YAML 选项。

{% include actions/targets.md %}

## 了解更多

- 关闭智能插头会切断其上所插设备的电源。对于需要正常关机的设备（例如计算机），请牢记这一点。
- 某些设备会将其设置以开关的形式呈现。关闭此类开关会禁用设备上的相应设置。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：离开时关闭加热毛巾架

当您离开家时关闭毛巾架，这样它就不会整天开着。

- **触发器**：离开地理位�置区域
  - **目标**：Paulus
  - **地理位�置区域**：Home
- **动作**：关闭开关
  - **目标**：加热毛巾架

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Switch off the towel rail when you leave"
    triggers:
      - trigger: zone.left
        target:
          entity_id: person.paulus
        options:
          zone: zone.home
    actions:
      - action: switch.turn_off
        target:
          entity_id: switch.heated_towel_rail
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
