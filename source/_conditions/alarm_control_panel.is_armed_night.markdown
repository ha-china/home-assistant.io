---
title: "警报已夜间布防"
condition: alarm_control_panel.is_armed_night
domain: alarm_control_panel
description: "测试一个或多个警报是否处于夜间模式布防状态。"
related_conditions:
  - alarm_control_panel.is_armed
  - alarm_control_panel.is_disarmed
---

当一个或多个警报控制面板{% term entities %}处于夜间模式布防状态时，**警报已夜间布防**条件通过。你可以用它来调整全家熟睡时住宅的运行方式。走廊灯光会调暗为柔和微光，而不是全亮；门铃不再通过扬声器响铃；那些会打扰睡眠的自动化则根本不会运行。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **And if** 部分，选择 **添加条件**。
4. 选择你想要检查的内容。在 **按目标** 下（参见[目标](#targets)），选择警报面板所在的区域（例如走廊或玄关）。你也可以选择楼层、设备、特定实体或标签。
5. 从该目标显示的条件中，选择 **警报已夜间布防**。
6. 在 **条件通过如果** 下（参见[行为](#behavior-with-multiple-targets)），选择 **任意** 或 **全部**，以控制当目标为多个警报面板时该检查的行为方式。
7. 在 **至少持续** 下，设置警报必须处于此状态多长时间后条件才通过。保留为零则立即通过。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Condition passes if:
  description: 当目标为多个警报面板时，控制结果如何合并。选择 **任意** 表示只要至少一个目标警报处于夜间布防状态即通过，选择 **全部** 表示仅当所有目标警报都处于夜间布防状态时才通过。
For at least:
  description: 条件通过前，警报必须处于夜间模式布防状态多长时间。设置为零则立即通过。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，将此条件称为 `alarm_control_panel.is_armed_night`。基本示例如下：

{% example %}
condition: |
  condition: alarm_control_panel.is_armed_night
  target:
    entity_id: alarm_control_panel.hallway
{% endexample %}

当走廊警报面板当前处于夜间模式布防状态时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标为多个警报面板时，控制结果如何合并。接受 `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: >
    条件通过前，警报必须处于夜间模式布防状态的持续时间。接受诸如 `00:05:00`（表示五分钟）的持续时间字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的持续时间](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 须知

{% include conditions/unavailable_targets.md entities="alarm panels" %}
- 如果你想检查警报是否处于任意模式的布防状态（而不仅是夜间），请使用[警报已布防](/home-assistant/conditions/alarm_control_panel.is_armed/)。
- 要检查相反的状态，请使用[警报已撤防](/home-assistant/conditions/alarm_control_panel.is_disarmed/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：夜间检测到移动时调暗走廊小夜灯

当走廊移动传感器检测到移动时，以 10% 亮度打开走廊灯，但仅在警报处于夜间模式布防状态时。白天时，你希望灯光全亮。

- **触发器**：状态改变
  - **实体**：走廊移动传感器
  - **至**：开
- **条件**：警报已夜间布防
  - **目标**：走廊警报面板
- **动作**：打开灯（亮度 10%）

{% details "夜间布防时调暗走廊小夜灯的 YAML 示例" %}

{% example %}
automation: |
  alias: "Dim hallway light on motion at night"
  triggers:
    - trigger: state
      entity_id: binary_sensor.hallway_motion
      to: "on"
  conditions:
    - condition: alarm_control_panel.is_armed_night
      target:
        entity_id: alarm_control_panel.hallway
  actions:
    - action: light.turn_on
      target:
        entity_id: light.hallway
      data:
        brightness_pct: 10
{% endexample %}

{% enddetails %}

### 自动化：全家熟睡时静音门铃

门铃通常会通过所有扬声器播报访客，但没人希望在凌晨 2 点听到这个。添加夜间模式检查，让扬声器在夜间保持静音，改为给你发送一条安静的手机通知。

- **触发器**：状态改变：门铃被按下
- **条件**：警报已夜间布防
- **动作**：发送通知消息（跳过扬声器播报）
  - **目标**：My Device (`notify.my_device`)

{% details "夜间静音门铃的 YAML 示例" %}

{% example %}
automation: |
  alias: "Quiet doorbell at night"
  triggers:
    - trigger: state
      entity_id: binary_sensor.doorbell
      to: "on"
  conditions:
    - condition: alarm_control_panel.is_armed_night
      target:
        entity_id: alarm_control_panel.home_alarm
      options:
        behavior: any
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Doorbell"
        message: "Someone is at the door."
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
