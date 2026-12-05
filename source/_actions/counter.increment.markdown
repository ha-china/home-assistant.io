---
title: "递增计数器"
action: counter.increment
domain: counter
description: "按步长增加计数器。"
related_actions:
  - counter.decrement
  - counter.reset
  - counter.set_value
---

使用此动作可按配置的步长增加计数器，例如统计某件事发生的频率，比如门打开或例程运行。步长默认为 1，但你可以在创建计数器时设置不同的步长。

如果计数器有最大值，它会在达到该最大值时停止，不会继续增大。

{% include actions/ui_header.md %}

要从自动化或脚本中递增计数器：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择**创建自动化** > **创建新自动化**。
3. 如果要设置新自动化，请在**当**部分添加触发器。脚本不需要触发器。当其他对象调用它们时，它们会运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 选择要控制的对象。在**按目标**下（参见[目标](#targets)），选择要递增的计数器。
6. 在该目标所显示的动作中，在**计数器**下，选择**递增计数器**。
7. 选择**保存**。

### UI 中的选项

除目标外，此动作没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `counter.increment`。基本示例如下：

{% example %}
action: |
  action: counter.increment
  target:
    entity_id: counter.front_door_openings
{% endexample %}

这会将 `counter.front_door_openings` 按其步长增加。

### YAML 中的选项

除目标外，此动作没有其他 YAML 选项。

{% include actions/targets.md %}

## 须知

- 计数器按其步长增加，并不总是增加 1。步长是创建计数器时设置的任何值。
- 当计数器达到最大值时，它会保持在该值，不再继续增加。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：统计前门打开的次数

每当传感器报告事件时增加计数器，例如统计前门打开的次数。

- **触发器**：状态变化
  - **实体**：前门传感器
  - **到**：打开
- **动作**：计数器：递增计数器
  - **目标**：前门打开次数

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Count front door openings"
    triggers:
      - trigger: state
        entity_id: binary_sensor.front_door
        to: "on"
    actions:
      - action: counter.increment
        target:
          entity_id: counter.front_door_openings
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
