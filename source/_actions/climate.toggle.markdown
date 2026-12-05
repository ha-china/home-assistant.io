---
title: "切换恒温器"
action: climate.toggle
domain: climate
description: "切换气候设备（climate device）的开启或关闭状态。"
related_actions:
  - climate.turn_on
  - climate.turn_off
  - climate.set_hvac_mode
---

使用此动作来切换气候设备（climate device）：如果它处于关闭状态则将其打开，如果处于打开状态则将其关闭。

{% include actions/ui_header.md %}

要从自动化或脚本中切换气候设备：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要切换的气候设备。
6. 从该目标显示的动作中，选择 **Toggle thermostat**。
7. 选择 **Save**。

### 用户界面中的选项

除了目标之外，此动作没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `climate.toggle`。一个基本示例如下：

{% example %}
action: |
  action: climate.toggle
  target:
    entity_id: climate.living_room
{% endexample %}

这会在开启和关闭之间切换 `climate.living_room`。

### YAML 中的选项

除了目标之外，此动作没有其他附加 YAML 选项。

{% include actions/targets.md %}

## 谨记

- 此动作仅支持可被开启和关闭的气候设备。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：通过按钮切换恒温器

每次按下按钮时切换气候设备。

- **触发器**：状态已改变
  - **实体**：Toggle thermostat 辅助元素
- **动作**：Toggle thermostat
  - **目标**：客厅恒温器

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Toggle the living room thermostat with a button"
    triggers:
      - trigger: state
        entity_id: input_button.toggle_thermostat
    actions:
      - action: climate.toggle
        target:
          entity_id: climate.living_room
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
