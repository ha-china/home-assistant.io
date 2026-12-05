---
title: "选择第一个选项"
action: select.select_first
domain: select
description: "选择 select 实体的第一个选项。"
related_actions:
  - select.select_last
  - select.select_next
  - select.select_option
  - select.select_previous
---

使用此动作将 select 实体设置为其列表中的第一个选项，例如跳回到预设列表的开头。

{% include actions/ui_header.md %}

要从自动化或脚本中选择第一个选项：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要设置的 select 实体。
6. 从该目标显示的动作中，选择 **Select first option**。
7. 选择 **Save**。

### UI 中的选项

除目标外，此动作没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `select.select_first`。一个基本示例如下：

{% example %}
action: |
  action: select.select_first
  target:
    entity_id: select.washing_machine_program
{% endexample %}

这会将 `select.washing_machine_program` 设置为其第一个选项。

### YAML 中的选项

除目标外，此动作没有其他附加 YAML 选项。

{% include actions/targets.md %}

## 了解更多

- 此动作仅适用于 select 实体。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：每天早上将 select 重置为其第一个选项

在设定的时间将 select 实体重置回其第一个选项，例如让每一天都从一个已知的预设开始。

- **触发器**：时间：06:00
- **动作**：Select first option
  - **目标**：Thermostat preset

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Reset the thermostat preset each morning"
    triggers:
      - trigger: time
        at: "06:00:00"
    actions:
      - action: select.select_first
        target:
          entity_id: select.thermostat_preset
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
