---
title: "重置计数器"
action: counter.reset
domain: counter
description: "将计数器重置为其初始值。"
related_actions:
  - counter.increment
  - counter.decrement
  - counter.set_value
---

使用此操作将计数器恢复为其初始值，例如开始一个新的计数周期。初始值是您创建计数器时设置的值，默认为 0。

一个常见的用法是在午夜重置每日计数器，使其每天重新开始计数。

{% include actions/ui_header.md %}

要从自动化或脚本中重置计数器：

1. 进入 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您要重置的计数器。
6. 在该目标显示的动作中，在 **计数器** 下，选择 **重置计数器**。
7. 选择 **保存**。

### UI 中的选项

此操作除了目标之外没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `counter.reset`。一个基本示例如下：

{% example %}
action: |
  action: counter.reset
  target:
    entity_id: counter.daily_reminders
{% endexample %}

这会将 `counter.daily_reminders` 恢复为其初始值。

### YAML 中的选项

此操作除了目标之外没有其他附加 YAML 选项。

{% include actions/targets.md %}

## 了解更多

- 计数器会恢复到其初始值，即您创建它时设置的值。它并不总是 0。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在午夜重置每日计数器

在设定的时间将计数器恢复为其初始值，例如每天从零重新开始计数。

- **触发器**：时间：00:00
- **动作**：计数器：重置计数器
  - **目标**：每日提醒

{% details "显示示例 YAML" %}

{% example %}
automation: |
  - alias: "Reset the daily reminder counter at midnight"
    triggers:
      - trigger: time
        at: "00:00:00"
    actions:
      - action: counter.reset
        target:
          entity_id: counter.daily_reminders
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
