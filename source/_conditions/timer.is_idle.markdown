---
title: "计时器处于空闲状态"
condition: timer.is_idle
domain: timer
description: "测试一个或多个计时器是否处于空闲状态。"
related_conditions:
  - timer.is_active
  - timer.is_paused
---

当计时器未在运行时，**计时器处于空闲状态**（Timer is idle）条件通过。当自动化应仅在计时器尚未启动、已完成或已被取消时才继续执行时，可以使用此条件。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 选择要检查的内容。在 **按目标** 下（参见[目标](#targets)），选择要检查的计时器。你也可以选择区域、楼层、设备或标签。
5. 在为该目标显示的条件中，选择 **计时器处于空闲状态**。
6. 在 **条件通过条件** 下（参见[行为](#behavior-with-multiple-targets)），选择 **任意** 或 **全部**。
7. 在 **至少持续** 下，设置计时器必须保持空闲多长时间条件才通过。保持默认值则仅检查当前状态。
8. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Condition passes if:
  description: 当目标为多个计时器时，控制结果的组合方式。选择 **任意** 表示只要至少一个目标计时器处于空闲状态即通过，或选择 **全部** 表示仅当所有目标计时器都处于空闲状态时才通过。
For at least:
  description: 计时器必须保持空闲多长时间条件才通过。默认为 `00:00:00`。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `timer.is_idle`。一个基本示例如下：

{% example %}
condition: |
  condition: timer.is_idle
  target:
    entity_id: timer.guest_room
{% endexample %}

当 `timer.guest_room` 处于空闲状态时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: 当目标为多个计时器时，控制结果的组合方式。接受 `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: 计时器必须保持空闲多长时间条件才通过。接受 `HH:MM:SS` 格式的时长字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 了解更多

- 当计时器尚未启动、已完成或已被取消时，它处于空闲状态。
{% include conditions/unavailable_targets.md entities="timers" %}

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅在计时器空闲时打开客房灯

如果客房计时器尚未运行，你可以安全地启动一个新的定时照明流程。

- **触发器**：时间：19:00
- **条件**：计时器处于空闲状态
  - **目标**：客房计时器
- **条件通过条件**：任意
- **动作**：打开灯

{% details "在打开灯之前检查计时器是否处于空闲状态的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn on the guest room light only if the timer is idle"
  triggers:
    - trigger: time
      at: "19:00:00"
  conditions:
    - condition: timer.is_idle
      target:
        entity_id: timer.guest_room
  actions:
    - action: light.turn_on
      target:
        entity_id: light.guest_room
{% endexample %}

{% enddetails %}

### 自动化：仅在离家计时器空闲时布防警报

使用此条件可避免在离家计时器仍在运行时布防警报。

- **触发器**：离开地理位置区域
  - **目标**：Alex
  - **地理位置区域**：Home
- **条件**：计时器处于空闲状态
  - **目标**：离家计时器
- **条件通过条件**：任意
- **动作**：离家模式布防警报
  - **目标**：Home 警报

{% details "在布防警报之前检查离家计时器是否处于空闲状态的 YAML 示例" %}

{% example %}
automation: |
  alias: "Arm the alarm only if the departure timer is idle"
  triggers:
    - trigger: zone.left
      target:
        entity_id: person.alex
      options:
        zone: zone.home
  conditions:
    - condition: timer.is_idle
      target:
        entity_id: timer.departure
  actions:
    - action: alarm_control_panel.alarm_arm_away
      target:
        entity_id: alarm_control_panel.home
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
