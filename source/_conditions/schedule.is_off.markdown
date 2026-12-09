---
title: "日程已关闭"
condition: schedule.is_off
domain: schedule
description: "测试一个或多个日程块当前是否未处于活动状态。"
related_conditions:
  - schedule.is_on
---

当自动化应仅在某日程处于非活动状态时才继续执行时，**日程已关闭**条件非常有用。可以使用它来避免在屏蔽时间段内被打断，或等待一个或多个已安排的例程完成。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **And if** 部分，选择 **Add condition**。
4. 选择要检查的内容。在 **By target** 下（参见[目标](#targets)），选择要检查的日程。你也可以选择区域、楼层、设备或标签。
5. 在该目标显示的条件中，选择 **Schedule is off**。
6. 在 **Condition passes if** 下（参见[行为](#behavior-with-multiple-targets)），选择 **Any** 或 **All**。
7. 在 **For at least** 下，设置日程必须已处于非活动状态多长时间。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Condition passes if:
  description: 当目标为多个日程时，控制是 **Any**（任一）目标日程必须处于非活动状态，还是 **All**（全部）目标日程必须处于非活动状态。
  required: false
  default: Any
For at least:
  description: 日程必须已处于非活动状态多长时间，条件才能通过。
  required: false
  default: 00:00:00
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `schedule.is_off`。一个基本示例如下：

{% example %}
condition: |
  condition: schedule.is_off
  target:
    entity_id: schedule.quiet_time
  options:
    for: "00:30:00"
{% endexample %}

当 `schedule.quiet_time` 已处于非活动状态 30 分钟时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: 当目标为多个日程时，控制是 `any`（任一）还是 `all`（全部）目标日程必须处于非活动状态。
  required: false
  type: string
  default: any
for:
  description: 日程必须已处于非活动状态多长时间，条件才能通过。接受时长字符串，例如 `00:05:00` 表示五分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 背景知识

{% include conditions/unavailable_targets.md entities="schedules" %}
- 如果使用 **For at least**，日程必须在整段时间内保持非活动状态。
- 要检查相反的状态，请使用[日程已开启](/home-assistant/conditions/schedule.is_on/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：在配送时间之外前门打开时发送提醒

如果你使用日程来跟踪预计配送的时间，可以在该时间段之外门打开时给自己发送提醒。

- **触发器**：状态改变：前门打开
- **条件**：日程已关闭
  - **目标**：配送日程
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "YAML example for sending a reminder when the front door opens outside your delivery schedule" %}

{% example %}
automation: |
  alias: "Send a reminder when the front door opens outside the delivery schedule"
  triggers:
    - trigger: state
      entity_id: binary_sensor.front_door
      to: "on"
  conditions:
    - condition: schedule.is_off
      target:
        entity_id: schedule.delivery_window
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The front door opened outside the delivery schedule."
{% endexample %}

{% enddetails %}

### 自动化：仅在两个安静时间日程都关闭时启动扫地机器人

如果你使用日程来保持某些时间段不受打扰，可以仅在两个日程都不再活动时启动扫地机器人。

- **触发器**：时间：14:00
- **条件**：日程已关闭
  - **目标**：安静时间日程、会议日程
  - **Condition passes if**：All
- **动作**：启动吸尘器
  - **目标**：客厅吸尘器

{% details "YAML example for starting the robot vacuum when both quiet-time schedules are off" %}

{% example %}
automation: |
  alias: "Start the robot vacuum when both quiet-time schedules are off"
  triggers:
    - trigger: time
      at: "14:00:00"
  conditions:
    - condition: schedule.is_off
      target:
        entity_id:
          - schedule.quiet_time
          - schedule.meeting_time
      options:
        behavior: all
  actions:
    - action: vacuum.start
      target:
        entity_id: vacuum.living_room
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
