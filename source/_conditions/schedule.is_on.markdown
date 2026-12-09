---
title: "日程处于开启状态"
condition: schedule.is_on
domain: schedule
description: "测试一个或多个日程块当前是否处于活动状态。"
related_conditions:
  - schedule.is_off
---

当自动化应仅在日程块处于活动状态时才继续运行时，**日程处于开启状态**条件非常有用。可以使用它将自动化限制在特定时间段内，或者在执行某些操作之前检查某个例程当前是否生效。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 选择要检查的内容。在 **按目标** 下（参见[目标](#targets)），选择要检查的日程。你也可以选择一个区域、楼层、设备或标签。
5. 在该目标显示的条件中，选择 **日程处于开启状态**。
6. 在 **条件满足条件** 下（参见[行为](#behavior-with-multiple-targets)），选择 **任意** 或 **全部**。
7. 在 **至少持续** 下，设置日程块必须已处于活动状态的时长。
8. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Condition passes if:
  description: 当目标为多个日程时，控制是 **任意** 一个目标日程处于活动状态，还是 **全部** 目标日程都处于活动状态时条件才满足。
  required: false
  default: Any
For at least:
  description: 日程块必须已处于活动状态的时长，条件才会满足。
  required: false
  default: 00:00:00
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `schedule.is_on`。一个基本示例如下：

{% example %}
condition: |
  condition: schedule.is_on
  target:
    entity_id: schedule.evening_routine
  options:
    for: "00:30:00"
{% endexample %}

当 `schedule.evening_routine` 已处于活动状态 30 分钟时，此条件满足。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: 当目标为多个日程时，控制是 `any`（任意）还是 `all`（全部）目标日程必须处于活动状态。
  required: false
  type: string
  default: any
for:
  description: 日程块必须已处于活动状态的时长，条件才会满足。接受时长字符串，例如 `00:05:00` 表示五分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 了解更多

{% include conditions/unavailable_targets.md entities="schedules" %}
- 如果使用 **至少持续**，日程必须在整段时间内保持活动状态。
- 要检查相反的状态，请使用[日程处于关闭状态](/home-assistant/conditions/schedule.is_off/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：在夜间日程期间检测到移动时打开走廊灯

如果你只想在特定时间段内运行基于移动的自动化，可以使用日程来决定它何时允许运行。

- **触发器**：状态改变：检测到移动
- **条件**：日程处于开启状态
  - **目标**：夜间走廊日程
- **动作**：打开灯
  - **目标**：走廊灯

{% details "在夜间日程期间打开走廊灯的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn on the hallway light during the night schedule"
  triggers:
    - trigger: state
      entity_id: binary_sensor.hallway_motion
      to: "on"
  conditions:
    - condition: schedule.is_on
      target:
        entity_id: schedule.night_hallway
  actions:
    - action: light.turn_on
      target:
        entity_id: light.hallway
{% endexample %}

{% enddetails %}

### 自动化：仅在早晨日程已处于活动状态 20 分钟后打开咖啡机

如果你希望早晨例程开始时有一点延迟，可以检查日程是否已经处于活动状态一段时间。

- **触发器**：时间：06:50
- **条件**：日程处于开启状态
  - **目标**：早晨厨房日程
  - **至少持续**：00:20:00
- **动作**：打开开关
  - **目标**：咖啡机插座

{% details "在早晨日程已处于活动状态 20 分钟后打开咖啡机的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn on the coffee machine after the morning schedule has been active for 20 minutes"
  triggers:
    - trigger: time
      at: "06:50:00"
  conditions:
    - condition: schedule.is_on
      target:
        entity_id: schedule.morning_kitchen
      options:
        for: "00:20:00"
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.coffee_machine
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
