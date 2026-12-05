---
title: "打开阀门"
action: valve.open_valve
domain: valve
description: "打开一个阀门。"
related_actions:
  - valve.close_valve
  - valve.set_valve_position
  - valve.stop_valve
  - valve.toggle
---

使用此动作可以完全打开一个阀门，例如水阀、燃气阀或空气阀。

{% include actions/ui_header.md %}

要从自动化或脚本中打开阀门：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您想要打开的阀门。
6. 在该目标显示的动作中，选择 **打开阀门**。
7. 选择 **保存**。

### 用户界面中的选项

除了目标之外，此动作没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `valve.open_valve`。一个基本示例如下：

{% example %}
action: |
  action: valve.open_valve
  target:
    entity_id: valve.garden_water
{% endexample %}

这将打开 `valve.garden_water`。

### YAML 中的选项

除了目标之外，此动作没有其他附加 YAML 选项。

{% include actions/targets.md %}

## 了解更多

- 此动作仅适用于支持打开操作的阀门。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在早晨打开阀门

在设定的时间打开阀门，例如开始给花园浇水。

- **触发器**：时间：07:15
- **动作**：打开阀门
  - **目标**：花园水阀

{% details "显示示例 YAML" %}

{% example %}
automation: |
  - alias: "Open the garden water valve in the morning"
    triggers:
      - trigger: time
        at: "07:15:00"
    actions:
      - action: valve.open_valve
        target:
          entity_id: valve.garden_water
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
