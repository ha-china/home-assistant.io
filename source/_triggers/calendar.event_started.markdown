---
title: "日历事件开始"
trigger: calendar.event_started
domain: calendar
description: "在一个或多个日历事件开始时触发。"
related_triggers:
  - calendar.event_ended
---

**日历事件开始**触发器（trigger）会在日历事件开始时触发。您还可以设置触发器在事件开始之前或之后触发。

使用它可以根据日历事件的开始自动执行操作。

{% include triggers/ui_header.md %}

要在自动化（automation）中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 在搜索框中搜索并选择**日历事件开始**。
5. 在**目标**下（参见[目标](#targets)），选择**添加目标**并选择要监视的对象。例如，选择包含要监视的事件的日历实体（entity）。您也可以选择设备或标签。
6. 可选：设置偏移量，以便在事件开始之前或之后触发：
   - 在**偏移量**下，选择**之前**或**之后**。
   - 在**时长**下，输入距离事件开始多长时间触发，例如 15 分钟。
7. 选择**保存**。

### 界面中的选项

{% options_ui %}
Offset:
  description: |
    是在事件开始之前还是之后触发：

    - **无偏移量**：在事件开始时准确触发。这是默认值。
    - **之前**：在事件开始前您输入的时长触发。
    - **之后**：在事件开始后您输入的时长触发。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `calendar.event_started`。一个基本示例如下：

{% example %}
trigger: |
  trigger: calendar.event_started
  target:
    entity_id: calendar.personal
  options:
    offset:
      hours: -1
      minutes: -15
      seconds: -5
      days: -1
{% endexample %}

这会在 `calendar.personal` 中某个事件开始前 1 天、1 小时、15 分钟和 5 秒触发。

### YAML 中的选项

{% options_yaml %}
offset:
  description: >
    距离事件开始的时间长度。接受以 `hours`、`minutes`、`seconds` 和 `days` 表示的时间段映射。也接受 `HH:MM:SS` 格式的时长字符串。负值（例如 `minutes: -30` 或 `"-00:30:00"`）会在事件开始之前触发。正值则在之后触发。
  required: false
  type: time
  default: "00:00:00"
{% endoptions_yaml %}

<!-- Keep the "include" below if your integration supports targets -->
{% include triggers/targets.md custom_trigger_variables="true" %}

### 触发器变量

当触发器响应时，`trigger` 变量包含以下数据：

- `trigger.entity_id`：日历的实体 ID。
- `trigger.event`：`start`。
- `trigger.offset`：偏移量的 Timedelta 对象。如果触发器没有偏移量，则偏移量为零。
- `trigger.calendar_event`：日历事件，包含其 `summary`、`start`、`end`、`all_day`、`description` 和 `location`。

例如，在动作（action）中使用 `{{ trigger.calendar_event.summary }}` 可以在通知中包含事件的标题。

有关日历事件的所有属性，请参阅[日历触发器](/home-assistant/docs/automation/trigger-data/#calendar-triggers)。

## 了解更多

- 请注意，日历每 15 分钟读取一次。测试时，请确保您规划的事件距离当前时间不少于 15 分钟，否则您的 {% term trigger %} 可能不会触发。
- 您还可以基于日历 {% term entity %} 的状态创建自动化。
- 日历触发器通常不应使用 `single` 自动化模式，以确保在多个事件同时开始时触发器能够触发。例如，请改用 `queued` 或 `parallel`。有关这些模式的详细信息，请参阅[自动化模式](/home-assistant/docs/automation/modes/)页面。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：日历事件开始时发送通知

对于日历实体 `calendar.my_calendar`，在任何日历事件开始时，此自动化会发送一条在 Home Assistant 通知面板中可见的通知。此自动化允许多个事件同时开始。

- **触发器**：日历事件开始
- **动作**：发送持久通知

{% details "发送日历事件通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Calendar notification"
  triggers:
    - trigger: calendar.event_started
      target:
        entity_id: calendar.my_calendar
  actions:
    - action: notify.persistent_notification
      data:
        message: Event started!
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
