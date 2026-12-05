---
title: "关闭阀门"
action: valve.close_valve
domain: valve
description: "关闭一个阀门。"
related_actions:
  - valve.open_valve
  - valve.set_valve_position
  - valve.stop_valve
  - valve.toggle
---

使用此动作完全关闭一个阀门，例如水阀、燃气阀或气阀。

{% include actions/ui_header.md %}

要从自动化或脚本中关闭阀门：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您想要关闭的阀门。
6. 在该目标显示的动作中，选择 **关闭阀门**。
7. 选择 **保存**。

### 用户界面中的选项

除了目标之外，此动作没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `valve.close_valve`。一个基本示例如下：

{% example %}
action: |
  action: valve.close_valve
  target:
    entity_id: valve.garden_water
{% endexample %}

这将关闭 `valve.garden_water`。

### YAML 中的选项

除了目标之外，此动作没有其他附加 YAML 选项。

{% include actions/targets.md %}

## 小贴士

- 此动作仅适用于支持关闭功能的阀门。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：夜间关闭阀门

在设定的时间关闭阀门，例如在夜间关闭供水。

- **触发器**：时间：23:00
- **动作**：关闭阀门
  - **目标**：主水阀

{% details "显示示例 YAML" %}

{% example %}
automation: |
  - alias: "Close the main water valve at night"
    triggers:
      - trigger: time
        at: "23:00:00"
    actions:
      - action: valve.close_valve
        target:
          entity_id: valve.main_water
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
