---
title: "设置阀门位置"
action: valve.set_valve_position
domain: valve
description: "将阀门移动到指定位置。"
related_actions:
  - valve.close_valve
  - valve.open_valve
  - valve.stop_valve
  - valve.toggle
---

使用此动作将阀门移动到指定位置，例如将水阀半开而不是完全打开。

{% include actions/ui_header.md %}

要在自动化或脚本中设置阀门位置：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您要设置的阀门。
6. 在该目标显示的动作中，选择 **Set valve position**。
7. 设置您要应用的 **Position**。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Position:
  description: 阀门要移动到的位置，从 0（完全关闭）到 100（完全打开）。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `valve.set_valve_position`。一个基本示例如下：

{% example %}
action: |
  action: valve.set_valve_position
  target:
    entity_id: valve.garden_water
  data:
    position: 50
{% endexample %}

这会将 `valve.garden_water` 移动到半开位置。

### YAML 中的选项

{% options_yaml %}
position:
  description: 阀门要移动到的位置，从 0（完全关闭）到 100（完全打开）。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- 此动作仅支持支持设置指定位置的阀门。
- 位置是一个百分比，从 0（完全关闭）到 100（完全打开）。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：半开阀门以减小流量

将阀门移动到部分打开的位置，例如在白天降低水流量。

- **触发器**：时间：12:00
- **动作**：设置阀门位置
  - **目标**：花园水阀
  - **位置**：50

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Reduce the garden water flow at midday"
    triggers:
      - trigger: time
        at: "12:00:00"
    actions:
      - action: valve.set_valve_position
        target:
          entity_id: valve.garden_water
        data:
          position: 50
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
