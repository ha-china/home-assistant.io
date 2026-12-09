---
title: "打开开关"
action: switch.turn_on
domain: switch
description: "打开一个开关。"
related_actions:
  - switch.turn_off
  - switch.toggle
---

使用此动作来打开开关。开关{% term entity %}代表具有简单开和关状态的事物，例如智能插头、墙壁插座、继电器，或者设备上可以启用和禁用的功能。

如果开关已经处于打开状态，运行此动作不会产生任何变化。

{% include actions/ui_header.md %}

要从自动化或脚本中打开开关：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 选择您想要控制的对象。在**按目标**下（参见[目标](#targets)），选择您想要打开的开关。您也可以选择一个区域、楼层、设备或标签。
6. 从该目标显示的动作中，选择**打开开关**。
7. 选择**保存**。

### UI 中的选项

除了目标之外，此动作没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `switch.turn_on`。一个基本示例如下：

{% example %}
action: |
  action: switch.turn_on
  target:
    entity_id: switch.coffee_machine
{% endexample %}

这会打开 `switch.coffee_machine` 实体。

### YAML 中的选项

除了目标之外，此动作没有其他附加 YAML 选项。

{% include actions/targets.md %}

## 了解更多

- 开关只有开和关两种状态。如果您想控制亮度或颜色，请改用灯光实体和[打开灯](/home-assistant/actions/light.turn_on/)动作。
- 某些设备会将其设置以开关的形式呈现。打开此类开关即可在设备上启用该设置。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：早上启动咖啡机

打开为咖啡机供电的智能插头，以便在您起床时咖啡机已准备就绪。

- **触发器**：时间：06:45
- **动作**：打开开关
  - **目标**：咖啡机

{% details "显示示例 YAML" %}

{% example %}
automation: |
  - alias: "Start the coffee machine in the morning"
    triggers:
      - trigger: time
        at: "06:45:00"
    actions:
      - action: switch.turn_on
        target:
          entity_id: switch.coffee_machine
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
