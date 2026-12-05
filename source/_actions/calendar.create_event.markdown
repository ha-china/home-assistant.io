---
title: "创建日历事件"
action: calendar.create_event
domain: calendar
description: "向日历中添加一个新事件。"
related_actions:
  - calendar.get_events
---

使用此动作向日历中添加一个新事件，例如用于预留时间或记录某件事已发生。

{% include actions/ui_header.md %}

要从自动化或脚本创建日历事件：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开一个现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置一个新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器。它们在其他内容调用它们时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的内容。在 **By target** 下（请参阅[目标](#targets)），选择您想要添加事件的日历。
6. 从该目标显示的动作中，选择 **Create calendar event**。
7. 设置 **Summary** 以及事件的开始和结束时间。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Summary:
  description: 事件的标题。
Description:
  description: 比摘要更详细的事件描述。
  required: false
Start time:
  description: 事件应开始的日期和时间。
  required: false
End time:
  description: 事件应结束的日期和时间。结束时间不包含在内。
  required: false
Start date:
  description: 全天事件应开始的日期。
  required: false
End date:
  description: 全天事件应结束的日期。结束日期不包含在内。
  required: false
In:
  description: 在从现在起若干天或若干周后创建事件。
  required: false
Location:
  description: 事件的地点。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `calendar.create_event`。一个基本示例如下：

{% example %}
action: |
  action: calendar.create_event
  target:
    entity_id: calendar.family
  data:
    summary: "Bowling night"
    start_date_time: "2024-03-10 20:00:00"
    end_date_time: "2024-03-10 23:00:00"
    location: "Bowling center"
{% endexample %}

这会向 `calendar.family` 添加一个 Bowling night 事件。

### YAML 中的选项

{% options_yaml %}
summary:
  description: 事件的标题。
  required: true
  type: string
description:
  description: 比摘要更详细的事件描述。
  required: false
  type: string
start_date_time:
  description: 事件应开始的日期和时间，例如 2024-03-10 20:00:00。
  required: false
  type: string
end_date_time:
  description: 事件应结束的日期和时间（不包含在内），例如 2024-03-10 23:00:00。
  required: false
  type: string
start_date:
  description: 全天事件应开始的日期，例如 2024-03-10。
  required: false
  type: string
end_date:
  description: 全天事件应结束的日期（不包含在内），例如 2024-03-11。
  required: false
  type: string
in:
  description: "在从现在起若干天或若干周后创建事件，例如 days: 2 或 weeks: 2。"
  required: false
  type: map
location:
  description: 事件的地点。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md %}

## 须知

- 通过以下三种方式之一设置事件的时间：开始和结束时间、全天事件的开始和结束日期，或使用 `in` 在从现在起若干天或若干周后创建它。
- 事件的结束时间不包含在内，因此 2024-03-10 的全天事件使用 2024-03-11 作为结束日期。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在洗衣机完成时记录

当洗衣机完成时，将其记录到日历上，以便您掌握洗衣完成时间的历史记录。

- **触发器**：状态变化
  - **实体**：洗衣机状态传感器
  - **变为**：空闲
- **动作**：创建日历事件
  - **目标**：家庭日志
  - **摘要**：洗衣完成

{% details "显示示例 YAML" %}

{% example %}
automation: |
  alias: "Log when the washing machine finishes"
  triggers:
    - trigger: state
      entity_id: sensor.washing_machine_status
      to: idle
  actions:
    - action: calendar.create_event
      target:
        entity_id: calendar.home_log
      data:
        summary: "Laundry finished"
        start_date_time: "2024-03-10 18:00:00"
        end_date_time: "2024-03-10 18:01:00"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
