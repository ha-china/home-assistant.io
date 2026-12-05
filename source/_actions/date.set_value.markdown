---
title: "设置日期"
action: date.set_value
domain: date
description: "设置日期实体的值。"
---

使用此操作将日期实体设置为特定日期，例如下次维护日期、假期开始日期，或您在 Home Assistant 中跟踪的任何其他日期。

{% include actions/ui_header.md %}

要从自动化或脚本中设置日期：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要设置的日期实体。
6. 在该目标显示的操作中，选择 **Set date**。
7. 设置您想要应用的 **Date**。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Date:
  description: 要在实体上设置的日期，格式为 `YYYY-MM-DD`。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作称为 `date.set_value`。一个基本示例如下：

{% example %}
action: |
  action: date.set_value
  target:
    entity_id: date.next_service
  data:
    date: "2024-11-01"
{% endexample %}

这会将 `date.next_service` 设置为 2024 年 11 月 1 日。

### YAML 中的选项

{% options_yaml %}
date:
  description: 要在实体上设置的日期，格式为 `YYYY-MM-DD`。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- 此操作仅适用于日期实体。
- 请以 `YYYY-MM-DD` 格式提供日期，例如 `2024-11-01`。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：任务完成时设置提醒日期

每当维护任务被标记为完成时，将日期实体向前推移。

- **触发器**：状态改变：Filter replaced 变为 _on_
- **动作**：设置日期
  - **目标**：Next filter change
  - **日期**：您选择的日期

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Set the next filter change date"
    triggers:
      - trigger: state
        entity_id: input_boolean.filter_replaced
        to: "on"
    actions:
      - action: date.set_value
        target:
          entity_id: date.next_filter_change
        data:
          date: "2024-11-01"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
