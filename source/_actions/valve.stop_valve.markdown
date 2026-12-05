---
title: "停止阀门"
action: valve.stop_valve
domain: valve
description: "停止正在移动的阀门。"
related_actions:
  - valve.close_valve
  - valve.open_valve
  - valve.set_valve_position
  - valve.toggle
---

使用此动作在阀门正在打开或关闭时将其停止，使其保持在当前位置。

{% include actions/ui_header.md %}

要从自动化或脚本中停止阀门：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您要停止的阀门。
6. 在该目标显示的动作中，选择 **停止阀门**。
7. 选择 **保存**。

### 用户界面中的选项

除了目标之外，此动作没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `valve.stop_valve`。一个基本示例如下：

{% example %}
action: |
  action: valve.stop_valve
  target:
    entity_id: valve.garden_water
{% endexample %}

这会使 `valve.garden_water` 停止在其当前位置。

### YAML 中的选项

除了目标之外，此动作没有其他 YAML 选项。

{% include actions/targets.md %}

## 了解更多

- 此动作仅适用于支持停止的阀门。
- 停止会使阀门保持在其当前位置，即完全打开和完全关闭之间的某个位置。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：检测到泄漏时停止阀门

当泄漏传感器报告有水时立即停止阀门，使其不再继续移动。

- **触发器**：状态改变：泄漏传感器打开
- **动作**：停止阀门
  - **目标**：花园水阀

{% details "显示示例 YAML" %}

{% example %}
automation: |
  - alias: "Stop the garden water valve on a leak"
    triggers:
      - trigger: state
        entity_id: binary_sensor.garden_leak
        to: "on"
    actions:
      - action: valve.stop_valve
        target:
          entity_id: valve.garden_water
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
