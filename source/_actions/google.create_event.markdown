---
title: "在 Google 日历中创建活动"
action: google.create_event
domain: google
description: "向 Google 日历中的日历添加新活动。"
related_actions:
  - calendar.create_event
  - calendar.get_events
---

使用此操作向您在 Google 日历中的某个日历添加新活动，例如用于预留时间或记录某件事已经发生。

仅当您在集成选项中授予 Home Assistant 对日历的读写权限时，此操作才可用。如果只有只读权限，则无法创建活动。

{% include actions/ui_header.md %}

要从自动化或脚本中创建 Google 日历活动：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您要添加活动的日历。
6. 在该目标显示的动作中，在 **Google Calendar** 下，选择 **Create event in Google Calendar**。
7. 设置 **Summary** 以及活动的开始和结束时间。
8. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Summary:
  description: 活动的标题。
Description:
  description: 比摘要更详细的活动描述。
  required: false
Start time:
  description: 活动应开始的日期和时间。
  required: false
End time:
  description: 活动应结束的日期和时间。
  required: false
Start date:
  description: 全天活动应开始的日期。
  required: false
End date:
  description: 全天活动应结束的日期。
  required: false
In:
  description: 从现在起若干天或若干周后创建活动。
  required: false
Location:
  description: 活动的地点。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作引用为 `google.create_event`。一个基本示例如下：

{% example %}
action: |
  action: google.create_event
  target:
    entity_id: calendar.personal
  data:
    summary: "Bowling night"
    start_date_time: "2024-03-10 20:00:00"
    end_date_time: "2024-03-10 23:00:00"
    location: "Bowling center"
{% endexample %}

这会向 `calendar.personal` 添加一个 Bowling night 活动。

### YAML 中的选项

{% options_yaml %}
summary:
  description: 活动的标题。
  required: true
  type: string
description:
  description: 比摘要更详细的活动描述。
  required: false
  type: string
start_date_time:
  description: 活动应开始的日期和时间，例如 2024-03-10 20:00:00。
  required: false
  type: string
end_date_time:
  description: 活动应结束的日期和时间，例如 2024-03-10 23:00:00。
  required: false
  type: string
start_date:
  description: 全天活动应开始的日期，例如 2024-03-10。
  required: false
  type: string
end_date:
  description: 全天活动应结束的日期，例如 2024-03-11。
  required: false
  type: string
in:
  description: "从现在起若干天或若干周后创建活动，例如 days: 2 或 weeks: 2。"
  required: false
  type: map
location:
  description: 活动的地点。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="calendar" %}

## 须知

- 仅当您在集成选项中授予 Home Assistant 对日历的读写权限时，此操作才有效。
- 通过以下三种方式之一设置活动的时间：开始和结束时间、全天活动的开始和结束日期，或使用 `in` 从现在起若干天或若干周后创建活动。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：记录洗衣机完成时间

当洗衣机完成时，将其记录到日历上，以便您拥有洗衣时间的历史记录。

- **触发器**：状态改变
  - **实体**：洗衣机状态传感器
  - **到**：Idle
- **动作**：Google Calendar: Create event in Google Calendar
  - **目标**：Home log
  - **Summary**：`Laundry finished`
  - **开始时间**：`2024-03-10 18:00:00`
  - **结束时间**：`2024-03-10 18:01:00`

{% details "Show example YAML" %}

{% example %}
automation: |
  alias: "Log when the washing machine finishes"
  triggers:
    - trigger: state
      entity_id: sensor.washing_machine_status
      to: idle
  actions:
    - action: google.create_event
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
