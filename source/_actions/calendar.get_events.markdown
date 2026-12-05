---
title: "获取日历事件"
action: calendar.get_events
domain: calendar
response: required
description: "获取日历在某个日期范围内的事件。"
related_actions:
  - calendar.create_event
---

使用此动作获取一个或多个日历在某个日期范围内的事件，例如读取您的日程安排或将其发送到通知中。

{% include actions/ui_header.md %}

要从自动化或脚本中获取日历事件：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要读取的日历。
6. 在该目标显示的动作中，选择 **Get calendar events**。
7. 使用 **Start time** 以及 **End time** 或 **Duration** 来设置时间范围。
8. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Start time:
  description: 返回此时间之后的事件。未设置时，默认为当前时间。
  required: false
End time:
  description: 返回此时间之前的事件。结束时间是排他的，不能与持续时间一起使用。
  required: false
Duration:
  description: 返回从开始时间起此持续时间内的事件。不能与结束时间一起使用。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `calendar.get_events`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: calendar.get_events
  target:
    entity_id:
      - calendar.school
      - calendar.work
  data:
    duration:
      hours: 24
  response_variable: agenda
{% endexample %}

这将返回 `calendar.school` 和 `calendar.work` 在接下来 24 小时内的事件。

### YAML 中的选项

{% options_yaml %}
start_date_time:
  description: 返回此时间之后的事件，例如 2024-03-10 20:00:00。未设置时，默认为当前时间。
  required: false
  type: string
end_date_time:
  description: 返回此时间之前的事件（排他的），例如 2024-03-10 23:00:00。不能与持续时间一起使用。
  required: false
  type: string
duration:
  description: "返回从开始时间起此持续时间内的事件，例如 hours: 24。不能与结束时间一起使用。"
  required: false
  type: map
{% endoptions_yaml %}

{% include actions/targets.md %}

## 响应数据

{% include actions/response.md %}

此动作返回您所针对的每个日历的匹配事件。响应以日历为键，包含一个 `events` 列表。每个事件包含以下字段：

- `summary`：事件的标题。
- `description`：事件的详细描述（如果有的话）。
- `start`：事件开始的日期或日期和时间。
- `end`：事件结束的日期或日期和时间。结束时间是排他的。
- `location`：事件的位置（如果有的话）。

响应的简化示例如下：

```yaml
calendar.school:
  events:
    - summary: "Parents evening"
      start: "2024-03-10 19:00:00"
      end: "2024-03-10 20:00:00"
      location: "Main hall"
calendar.work:
  events:
    - summary: "Team standup"
      start: "2024-03-10 09:00:00"
      end: "2024-03-10 09:15:00"
```

## 注意事项

- 使用开始时间以及结束时间或持续时间来设置时间范围，但结束时间和持续时间不能同时使用。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
