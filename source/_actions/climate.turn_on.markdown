---
title: "打开恒温器"
action: climate.turn_on
domain: climate
description: "打开气候（climate）设备。"
related_actions:
  - climate.turn_off
  - climate.toggle
  - climate.set_hvac_mode
---

使用此动作可以打开气候设备，例如恒温器或空调。

{% include actions/ui_header.md %}

要从自动化或脚本中打开气候设备：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的设备。在 **按目标** 下（参见[目标](#targets)），选择您想要打开的气候设备。
6. 在该目标显示的动作中，选择 **打开恒温器**。
7. 选择 **保存**。

### 用户界面中的选项

除了目标之外，此动作没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `climate.turn_on`。一个基本示例如下：

{% example %}
action: |
  action: climate.turn_on
  target:
    entity_id: climate.living_room
{% endexample %}

这会打开 `climate.living_room`。

### YAML 中的选项

除了目标之外，此动作没有其他附加 YAML 选项。

{% include actions/targets.md %}

## 了解更多

- 此动作仅适用于支持被打开的气候设备。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：早上打开恒温器

在设定的时间打开气候设备，例如在您起床前预热房间。

- **触发器**：时间：06:30
- **动作**：打开恒温器
  - **目标**：客厅恒温器

{% details "显示示例 YAML" %}

{% example %}
automation: |
  - alias: "Turn on the living room thermostat in the morning"
    triggers:
      - trigger: time
        at: "06:30:00"
    actions:
      - action: climate.turn_on
        target:
          entity_id: climate.living_room
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
