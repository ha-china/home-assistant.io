---
title: "关闭恒温器"
action: climate.turn_off
domain: climate
description: "关闭气候设备。"
related_actions:
  - climate.turn_on
  - climate.toggle
  - climate.set_hvac_mode
---

使用此动作关闭气候设备，例如恒温器或空调。

{% include actions/ui_header.md %}

要从自动化或脚本中关闭气候设备：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的设备。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要关闭的气候设备。
6. 在为该目标显示的动作中，选择 **Turn off thermostat**。
7. 选择 **Save**。

### 用户界面中的选项

除了目标之外，此动作没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `climate.turn_off`。一个基本示例如下：

{% example %}
action: |
  action: climate.turn_off
  target:
    entity_id: climate.living_room
{% endexample %}

这会关闭 `climate.living_room`。

### YAML 中的选项

除了目标之外，此动作没有其他 YAML 选项。

{% include actions/targets.md %}

## 背景知识

- 此动作仅适用于支持被关闭的气候设备。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：离开时关闭恒温器

当家中无人时关闭气候设备，例如为了节省能源。

- **触发器**：状态已更改
  - **实体**：Home owner person
  - **到**：Away
- **动作**：Turn off thermostat
  - **目标**：客厅恒温器

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Turn off the living room thermostat when you leave"
    triggers:
      - trigger: state
        entity_id: person.home_owner
        to: not_home
    actions:
      - action: climate.turn_off
        target:
          entity_id: climate.living_room
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
