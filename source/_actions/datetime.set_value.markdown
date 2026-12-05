---
title: "设置日期/时间"
action: datetime.set_value
domain: datetime
description: "设置日期/时间实体的值。"
---

使用此动作将日期/时间实体设置为特定的日期和时间，例如下一次出发时刻、提醒，或您在 Home Assistant 中跟踪的任何其他时间戳。

{% include actions/ui_header.md %}

要从自动化或脚本中设置日期和时间：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要设置的日期/时间实体。
6. 在该目标显示的动作中，选择 **Set date/time**。
7. 设置您想要应用的 **Date & Time**。
8. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Date & Time:
  description: 要在实体上设置的日期和时间。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `datetime.set_value`。一个基本示例如下：

{% example %}
action: |
  action: datetime.set_value
  target:
    entity_id: datetime.next_departure
  data:
    datetime: "2024-11-01T07:15:00"
{% endexample %}

这会将 `datetime.next_departure` 设置为 2024 年 11 月 1 日 07:15。

### YAML 中的选项

{% options_yaml %}
datetime:
  description: 要在实体上设置的日期和时间。如果未包含时区，则使用 Home Assistant 实例的时区。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- 此动作仅适用于日期/时间实体。
- 如果您省略时区，Home Assistant 将使用其自身配置的时区。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在您上班出发时设置出发时间

更新日期/时间实体为固定时刻，例如记录下一次计划出发的时间。

- **触发器**：状态改变：Work mode 打开
- **动作**：Set date/time
  - **目标**：Next departure
  - **日期和时间**：您选择的时刻

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Set the next departure time"
    triggers:
      - trigger: state
        entity_id: input_boolean.work_mode
        to: "on"
    actions:
      - action: datetime.set_value
        target:
          entity_id: datetime.next_departure
        data:
          datetime: "2024-11-01T07:15:00"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
