---
title: "日程块结束"
trigger: schedule.block_ended
domain: schedule
description: "在日程块结束时触发。"
related_triggers:
  - schedule.block_started
---

当你希望在计划时间段一结束就执行某些操作时，**日程块结束**触发器非常有用。可以用它在例程结束时关闭某个设备，或者等待日程一段时间不活动后再继续执行。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **当** 部分，选择 **添加触发器**。
4. 选择要监控的对象。在 **按目标** 下（参见[目标](#targets)），选择要监控的日程。你也可以选择区域、楼层、设备或标签。
5. 在该目标显示的触发器中，选择 **日程块结束**。
6. 在 **触发条件** 下（参见[行为](#behavior-with-multiple-targets)），选择 **每个**、**第一个** 或 **全部**。
7. 在 **至少持续** 下，设置日程必须保持不活动多长时间后触发器才会触发。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Trigger when:
  description: 当目标为多个日程时，控制触发器是为**每个**日程触发、仅为**第一个**日程触发，还是在**全部**目标日程都结束一个块后触发。
  required: false
  default: Each
For at least:
  description: 日程必须保持不活动多长时间后触发器才会触发。
  required: false
  default: 00:00:00
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `schedule.block_ended`。基本示例如下：

{% example %}
trigger: |
  trigger: schedule.block_ended
  target:
    entity_id: schedule.focus_time
  options:
    for: "00:30:00"
{% endexample %}

当 `schedule.focus_time` 已保持不活动 30 分钟时触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: 当目标为多个日程时，控制触发器是为 `each`、`first` 还是 `all` 触发。
  required: false
  type: string
  default: each
for:
  description: 日程必须保持不活动多长时间后触发器才会触发。接受时长字符串，例如 `00:05:00` 表示五分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 背景知识

- 处于 `unknown` 或 `unavailable` 状态的日程不会触发此自动化。
- 如果在 **至少持续** 时间结束前另一个日程块开始，计时器将重置。
- 若要在日程块开始时做出反应，请使用[日程块开始](/home-assistant/triggers/schedule.block_started/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：办公室日程结束时关闭加热器

如果你使用日程来定义办公时间，可以在该日程块一结束就关闭取暖器。

- **触发器**：日程块结束
  - **目标**：办公室供暖日程
- **动作**：关闭开关
  - **目标**：办公室加热器

{% details "办公室日程结束时关闭加热器的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn off the heater when the office schedule ends"
  triggers:
    - trigger: schedule.block_ended
      target:
        entity_id: schedule.office_heating
  actions:
    - action: switch.turn_off
      target:
        entity_id: switch.office_heater
{% endexample %}

{% enddetails %}

### 自动化：安静时段结束 15 分钟后发送提醒

如果安静时段已结束并保持不活动一段时间，你可以给自己发送一条提醒，告知房间可以重新使用了。

- **触发器**：日程块结束
  - **目标**：安静时段日程
  - **至少持续**：00:15:00
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "安静时段结束后发送提醒的 YAML 示例" %}

{% example %}
automation: |
  alias: "Send a reminder after quiet time has ended"
  triggers:
    - trigger: schedule.block_ended
      target:
        entity_id: schedule.quiet_time
      options:
        for: "00:15:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Quiet time ended 15 minutes ago."
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
