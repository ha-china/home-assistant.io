---
title: "减少计数器"
action: counter.decrement
domain: counter
description: "按步长减少计数器的值。"
related_actions:
  - counter.increment
  - counter.reset
  - counter.set_value
---

使用此动作按计数器配置的步长减少其值，例如在消耗物资时对库存进行倒计数。步长默认为 1，但你可以在创建计数器时设置不同的步长。

如果计数器有最小值，它会在该最小值处停止，不会低于该值。

{% include actions/ui_header.md %}

要从自动化或脚本中减少计数器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择你想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择你想要减少的计数器。
6. 在该目标显示的动作中，在 **Counter** 下，选择 **Decrement counter**。
7. 选择 **Save**。

### 界面中的选项

此动作除了目标之外没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `counter.decrement`。一个基本示例如下：

{% example %}
action: |
  action: counter.decrement
  target:
    entity_id: counter.dishwasher_tablets
{% endexample %}

这会按步长减少 `counter.dishwasher_tablets` 的值。

### YAML 中的选项

此动作除了目标之外没有其他附加 YAML 选项。

{% include actions/targets.md %}

## 值得了解

- 计数器按其步长减少，并不总是减少 1。步长是你在创建计数器时设置的值。
- 当计数器达到其最小值时，它会保持在该值，不再继续减少。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：对物资库存进行倒计数

每次使用物品时减少计数器，例如用于跟踪你还剩多少洗碗机洗碗块。

- **触发器**：状态已更改
  - **实体**：洗碗机传感器
  - **To**：Finished
- **动作**：Counter: Decrement counter
  - **目标**：洗碗机洗碗块

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Count down dishwasher tablets"
    triggers:
      - trigger: state
        entity_id: sensor.dishwasher
        to: "finished"
    actions:
      - action: counter.decrement
        target:
          entity_id: counter.dishwasher_tablets
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
