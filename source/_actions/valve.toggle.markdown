---
title: "切换阀门"
action: valve.toggle
domain: valve
description: "切换阀门的打开或关闭状态。"
related_actions:
  - valve.close_valve
  - valve.open_valve
  - valve.set_valve_position
  - valve.stop_valve
---

使用此动作切换阀门。如果阀门是打开的，则将其关闭；如果是关闭的，则将其打开。

{% include actions/ui_header.md %}

要在自动化或脚本中切换阀门：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要切换的阀门。
6. 在该目标显示的动作中，选择 **Toggle valve**。
7. 选择 **Save**。

### 界面中的选项

除目标外，此动作没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `valve.toggle`。一个基本示例如下：

{% example %}
action: |
  action: valve.toggle
  target:
    entity_id: valve.garden_water
{% endexample %}

这会在打开和关闭之间切换 `valve.garden_water`。

### YAML 中的选项

除目标外，此动作没有其他附加 YAML 选项。

{% include actions/targets.md %}

## 了解更多

- 此动作仅适用于同时支持打开和关闭的阀门。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：通过按钮切换阀门

每当您按下物理按钮或仪表盘按钮时切换阀门。

- **触发器**：状态改变
  - **实体**：花园用水辅助元素
- **动作**：切换阀门
  - **目标**：花园用水阀门

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Toggle the garden water valve with a button"
    triggers:
      - trigger: state
        entity_id: input_button.garden_water
    actions:
      - action: valve.toggle
        target:
          entity_id: valve.garden_water
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
