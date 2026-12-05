---
title: "选择最后一个选项"
action: select.select_last
domain: select
description: "选择 select 实体的最后一个选项。"
related_actions:
  - select.select_first
  - select.select_next
  - select.select_option
  - select.select_previous
---

使用此操作将 select 实体设置为其列表中的最后一个选项，例如跳转到预设列表的末尾。

{% include actions/ui_header.md %}

要从自动化或脚本中选择最后一个选项：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您想要设置的 select 实体。
6. 在该目标显示的动作中，选择 **选择最后一个选项**。
7. 选择 **保存**。

### UI 中的选项

除了目标之外，此操作没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `select.select_last`。一个基本示例如下：

{% example %}
action: |
  action: select.select_last
  target:
    entity_id: select.washing_machine_program
{% endexample %}

这会将 `select.washing_machine_program` 设置为其最后一个选项。

### YAML 中的选项

除了目标之外，此操作没有其他附加 YAML 选项。

{% include actions/targets.md %}

## 需要了解

- 此操作仅适用于 select 实体。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：通过按钮跳转到最后一个选项

当您按下按钮时，将 select 实体设置为其最后一个选项。

- **触发器**：状态改变
  - **实体**：Fan max helper
- **动作**：选择最后一个选项
  - **目标**：Fan speed preset

{% details "显示示例 YAML" %}

{% example %}
automation: |
  - alias: "Jump to the last fan speed preset"
    triggers:
      - trigger: state
        entity_id: input_button.fan_max
    actions:
      - action: select.select_last
        target:
          entity_id: select.fan_speed_preset
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
