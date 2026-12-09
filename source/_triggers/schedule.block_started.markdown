---
title: "日程块开始"
trigger: schedule.block_started
domain: schedule
description: "在日程块开始时触发。"
related_triggers:
  - schedule.block_ended
---

当你希望自动化（automation）恰好在某个计划时间段开始时启动，**日程块开始**触发器（trigger）就非常有用。可以用它在一项例行安排开始时打开某个设备，或在日程已运行一段时间后启动后续动作。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **当** 部分，选择 **添加触发器**。
4. 选择要监控的对象。在 **按目标** 下（参见[目标](#targets)），选择要监控的日程。你也可以选择一个区域、楼层、设备或标签。
5. 在该目标显示的触发器中，选择 **日程块开始**。
6. 在 **触发条件** 下（参见[行为](#behavior-with-multiple-targets)），选择 **每个**、**第一个** 或 **全部**。
7. 在 **至少持续** 下，设置日程块必须保持活动状态多久后触发器才会触发。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Trigger when:
  description: 当目标为多个日程时，控制触发器是为**每个**日程触发、仅为**第一个**日程触发，还是在**全部**目标日程都开始一个日程块后触发。
  required: false
  default: Each
For at least:
  description: 日程块必须保持活动状态多久后触发器才会触发。
  required: false
  default: 00:00:00
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `schedule.block_started`。一个基本示例如下：

{% example %}
trigger: |
  trigger: schedule.block_started
  target:
    entity_id: schedule.morning_routine
  options:
    for: "00:15:00"
{% endexample %}

当 `schedule.morning_routine` 已持续活动 15 分钟时，此触发器会触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: 当目标为多个日程时，控制触发器是为 `each`、`first` 还是 `all` 触发。
  required: false
  type: string
  default: each
for:
  description: 日程块必须保持活动状态多久后触发器才会触发。接受时长字符串，例如 `00:05:00` 表示五分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 了解更多

- 处于 `unknown` 或 `unavailable` 状态的日程不会触发此自动化。
- 如果日程在 **至少持续** 时间结束前停止活动，计时器将重置。
- 若想在日程块结束时做出反应，请使用[日程块结束](/home-assistant/triggers/schedule.block_ended/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：晚间日程开始时打开门廊灯

如果你使用日程来定义门廊灯应在何时开启，可以在该日程块开始时自动打开灯光。

- **触发器**：日程块开始
  - **目标**：晚间门廊灯日程
- **动作**：打开灯
  - **目标**：门廊灯

{% details "晚间日程开始时打开门廊灯的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn on the porch light when the evening schedule starts"
  triggers:
    - trigger: schedule.block_started
      target:
        entity_id: schedule.evening_porch_light
  actions:
    - action: light.turn_on
      target:
        entity_id: light.porch
{% endexample %}

{% enddetails %}

### 自动化：通风日程持续活动 10 分钟后启动厨房风扇

如果你希望在启动通风前有一小段延迟，可以等待日程块持续活动一段时间后再执行。

- **触发器**：日程块开始
  - **目标**：厨房通风日程
  - **至少持续**：00:10:00
- **动作**：打开风扇
  - **目标**：厨房风扇

{% details "通风日程持续活动 10 分钟后启动厨房风扇的 YAML 示例" %}

{% example %}
automation: |
  alias: "Start the kitchen fan after 10 minutes"
  triggers:
    - trigger: schedule.block_started
      target:
        entity_id: schedule.kitchen_ventilation
      options:
        for: "00:10:00"
  actions:
    - action: fan.turn_on
      target:
        entity_id: fan.kitchen
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
