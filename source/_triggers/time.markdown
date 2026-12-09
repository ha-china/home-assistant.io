---
title: "时间"
trigger: time
domain: homeassistant
description: "在特定时间，或根据日期/时间辅助元素或时间戳样式的传感器触发。"
related_triggers:
  - time_pattern
  - state
---

当您希望自动化在特定时间运行时，**时间**触发器非常有用。它适用于日常例程、基于日期的提醒，或跟随辅助元素（helper）或时间戳传感器的自动化。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择要添加的触发器类型。
5. 选择**时间**。
6. 选择一个固定时间，或选择一个日期/时间辅助元素或时间戳传感器。
7. 可选：在**星期几**下，将触发器限制为特定的几天。
8. 选择**保存**。

### UI 中的选项

{% options_ui %}
At time:
  description: Home Assistant 应使用的时间或基于时间的实体。
Days of the Week:
  description: 可选的星期几过滤条件。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，使用 `trigger: time`。一个基本示例如下：

{% example %}
trigger: |
  trigger: time
  at: "07:00:00"
{% endexample %}

这会在每天早上 7:00 运行。

### YAML 中的选项

{% options_yaml %}
trigger:
  description: 触发器类型。对于此触发器，使用 `time`。
  required: true
  type: string
at:
  description: 触发的时间。您可以使用时间字符串、`input_datetime` 实体、时间戳传感器、包含 `entity_id` 和 `offset` 的映射、受限模板，或一个列表。
  required: true
  type: string
weekday:
  description: 可选的星期几过滤条件，使用 `mon`、`tue`、`wed`、`thu`、`fri`、`sat` 或 `sun`。
  required: false
  type: string
{% endoptions_yaml %}

在 YAML 中，`at` 支持固定时间字符串、[`input_datetime`](/home-assistant/integrations/input_datetime/)、时间戳传感器、包含 `entity_id` 和 `offset` 的映射、受限模板，或混合这些格式的列表。

对于固定时间字符串，请使用 `HH:MM` 或 `HH:MM:SS`。如果省略秒，Home Assistant 会使用 `:00`。

当您使用 [`input_datetime`](/home-assistant/integrations/input_datetime/) 时，触发器的行为取决于该辅助元素的配置方式：

- 仅时间的辅助元素会在每天的该时间触发。
- 仅日期的辅助元素会在该日期的午夜触发一次。
- 同时包含日期和时间的辅助元素会在该日期和时间触发一次。

当您使用带有 `entity_id` 和 `offset` 的时间戳传感器时，Home Assistant 会将偏移量加到该传感器的时间上。使用负偏移量可以在传感器时间之前运行。

您还可以在 `at` 中提供多个值。YAML 列表可以组合固定时间、辅助元素、时间戳传感器以及实体加偏移量的映射。

`at` 中也支持[受限模板](/home-assistant/docs/templating/limited-templates/)。Home Assistant 会在触发器设置时对它们进行求值。

`weekday` 选项接受单个星期几（如 `mon`）或星期几的列表。它适用于所有受支持的 `at` 格式，包括 `input_datetime` 实体。

## 背景知识

- 您可以使用固定时间、日期/时间辅助元素或时间戳样式的传感器。
- 如果源实体的状态为 `unknown` 或 `unavailable`，触发器会等待直到它再次具有有效值。
- YAML 还支持在一个触发器中使用多个 `at` 值。
- 对于基于实体的时间，如果源实体在偏移量到达之前更新，则正偏移量可能永远不会触发。

{% include triggers/try_it.md %}

对于此触发器，没有可更改的目标实体。要测试它，请将触发器设置为未来几分钟，或使用一个可以从 UI 中调整的辅助元素。

{% include triggers/more_examples.md %}

### 自动化：在工作日早上 7:00 打开灯

如果您想要一个简单的工作日例程，此自动化会在每个工作日的早晨打开一盏灯。

- **触发器**：时间
  - **时间**：`07:00:00`
  - **星期几**：周一至周五
- **动作**：打开灯

{% details "工作日灯光计划的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn on the kitchen light on weekday mornings"
  triggers:
    - trigger: time
      at: "07:00:00"
      weekday:
        - mon
        - tue
        - wed
        - thu
        - fri
  actions:
    - action: light.turn_on
      target:
        entity_id: light.kitchen
{% endexample %}

{% enddetails %}

### 自动化：当辅助元素的时间到达时发送提醒

如果您在 {% term helper %} 中存储了提醒时间，此自动化可以在该时间到达时通知您。该辅助元素必须单独创建。

- **触发器**：时间
  - **时间**：提醒辅助元素
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "基于辅助元素的提醒的 YAML 示例" %}

{% example %}
automation: |
  alias: "Send my daily reminder"
  triggers:
    - trigger: time
      at: input_datetime.daily_reminder
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "It is time for your daily reminder."
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
