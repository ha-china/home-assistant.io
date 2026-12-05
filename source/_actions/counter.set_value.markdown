---
title: "设置计数器数值"
action: counter.set_value
domain: counter
description: "将计数器设置为特定数值。"
related_actions:
  - counter.increment
  - counter.decrement
  - counter.reset
---

使用此动作将计数器设置为特定数值，而不是逐步递增或递减。当您确切知道想要的数字时，这非常方便，例如在购买新的一包之后补充用品计数器的数量。

{% include actions/ui_header.md %}

要从自动化或脚本中将计数器设置为特定数值：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要设置的计数器。
6. 在该目标显示的动作中，在 **Counter** 下，选择 **Set counter value**。
7. 设置您想要应用的 **Value**。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Value:
  description: 要为计数器设置的数值。必须是整数。允许负数。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `counter.set_value`。一个基本示例如下：

{% example %}
action: |
  action: counter.set_value
  target:
    entity_id: counter.paper_towels
  data:
    value: 12
{% endexample %}

这会将 `counter.paper_towels` 设置为 12。

### YAML 中的选项

{% options_yaml %}
value:
  description: 要为计数器设置的数值。必须是整数。允许负数。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md %}

## 需要了解的内容

- 数值必须是整数。允许负数，例如 `-5`。
- 数值必须是计数器步长的倍数，并且在配置的最小值和最大值范围内。否则，该动作将失败。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：补充用品计数器

在补充库存时将计数器设置为已知数量，例如在购买新的一包后重置纸巾计数。

- **触发器**：状态已改变
  - **实体**：Paper towels restocked 辅助元素
- **动作**：Counter: Set counter value
  - **目标**：Paper towels
  - **数值**：`12`

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Restock the paper towel counter"
    triggers:
      - trigger: state
        entity_id: input_button.paper_towels_restocked
    actions:
      - action: counter.set_value
        target:
          entity_id: counter.paper_towels
        data:
          value: 12
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
