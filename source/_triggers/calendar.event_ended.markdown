---
title: "日历事件结束"
trigger: calendar.event_ended
domain: calendar
description: "在一个或多个日历事件结束时触发。"
related_triggers:
  - calendar.event_started
---

**日历事件结束**触发器（trigger）会在日历事件结束时触发。你也可以将该触发器设置为在事件结束之前或之后触发。

可以使用它根据日历事件的结束来自动执行操作。

{% include triggers/ui_header.md %}

要在自动化（automation）中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **当** 部分，选择 **添加触发器**。
4. 在搜索框中搜索并选择 **日历事件结束**。
5. 在 **目标** 下（参见[目标](#targets)），选择 **添加目标**，然后选择要监视的对象。例如，选择包含要监视事件的日历实体（entity）。你也可以选择设备或标签。
6. 可选：设置偏移量，以便在事件结束之前或之后触发：
   - 在 **偏移量** 下，选择 **之前** 或 **之后**。
   - 在 **持续时间** 下，输入距离事件结束多长时间触发，例如 15 分钟。
7. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Offset:
  description: |
    是在事件结束之前还是之后触发：

    - **无偏移量**：在事件结束时准确触发。这是默认值。
    - **之前**：在事件结束前你输入的持续时间时触发。
    - **之后**：在事件结束后你输入的持续时间时触发。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `calendar.event_ended`。一个基本示例如下：

{% example %}
trigger: |
  trigger: calendar.event_ended
  target:
    entity_id: calendar.personal
  options:
    offset:
      minutes: 30
{% endexample %}

这会在 `calendar.personal` 中某个事件结束 30 分钟后触发。

### YAML 中的选项

{% options_yaml %}
offset:
  description: >
    距离事件结束的时间长度。接受以 `hours`、`minutes`、`seconds` 和 `days` 表示的时间段映射。也接受 `HH:MM:SS` 格式的持续时间字符串。负值（例如 `minutes: -30` 或 `"-00:30:00"`）会在事件结束之前触发。正值则在之后触发。
  required: false
  type: time
  default: "00:00:00"
{% endoptions_yaml %}

<!-- Keep the "include" below if your integration supports targets -->
{% include triggers/targets.md custom_trigger_variables="true" %}

### 触发器变量

当触发器响应时，`trigger` 变量包含以下数据：

- `trigger.entity_id`：日历的实体 ID。
- `trigger.event`：`end`。
- `trigger.offset`：偏移量的 Timedelta 对象。如果触发器没有偏移量，则偏移量为零。
- `trigger.calendar_event`：日历事件，包含其 `summary`、`start`、`end`、`all_day`、`description` 和 `location`。

例如，在动作（action）中使用 `{{ trigger.calendar_event.summary }}`，可以在通知中包含事件的标题。

有关日历事件的所有属性，请参阅[日历触发器](/home-assistant/docs/automation/trigger-data/#calendar-triggers)。

## 了解更多

- 请注意，日历每 15 分钟读取一次。测试时，请确保不要计划距离当前时间不足 15 分钟的事件，否则你的{% term trigger %}可能不会触发。
- 你也可以基于日历{% term entity %}的状态创建自动化。
- 日历触发器通常不应使用 `single` 自动化模式，以确保在多个事件同时结束时触发器能够触发。例如，改用 `queued` 或 `parallel`。有关这些模式的详细信息，请参阅[自动化模式](/home-assistant/docs/automation/modes/)页面。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：家庭聚会后关灯

在预定的家庭聚会于家中举行后，此自动化会关闭客厅中的特定灯光。

- **触发器**：日历事件结束
- **动作**：关闭灯光

{% details "YAML example for turning off specific lights after a family gathering" %}

{% example %}
automation: |
  alias: "Turn off lights after a family gathering"
  triggers:
    - trigger: calendar.event_ended
      target:
        entity_id: calendar.my_family_events
  actions:
    - action: light.turn_off
      target:
        label_id: cozy_lights_living_room
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
