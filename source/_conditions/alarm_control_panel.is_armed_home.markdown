---
title: "警报已在家布防"
condition: alarm_control_panel.is_armed_home
domain: alarm_control_panel
description: "检查一个或多个警报是否处于在家模式布防状态。"
related_conditions:
  - alarm_control_panel.is_armed
  - alarm_control_panel.is_disarmed
---

当一个或多个警报控制面板{% term entities %}处于在家模式布防状态时，**警报已在家布防**条件通过。用它来为夜间或居家日常例程的自动化把关，例如在外围运动灯保持活动的同时让室内运动传感器保持静默。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **And if** 部分中，选择 **添加条件**。
4. 选择你想要检查的内容。在 **按目标** 下（参见[目标](#targets)），选择你的警报面板所在的区域（例如你的走廊或玄关）。你也可以选择楼层、设备、特定实体或标签。
5. 从该目标显示的条件中，选择 **警报已在家布防**。
6. 在 **条件满足如果** 下（参见[多个目标时的行为](#behavior-with-multiple-targets)），选择 **任意** 或 **全部**，以控制当针对多个警报面板时的检查行为。
7. 在 **至少持续** 下，设置警报必须处于此状态多长时间后条件才通过。将其保留为零以立即通过。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Condition passes if:
  description: 当针对多个警报面板时，控制结果如何组合。选择 **任意** 以在至少一个目标警报已在家布防时通过，或选择 **全部** 以仅在每个目标警报都已在家布防时通过。
For at least:
  description: 警报必须处于在家模式布防状态多长时间后条件才通过。设置为零以立即通过。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，将此条件称为 `alarm_control_panel.is_armed_home`。基本示例如下：

{% example %}
condition: |
  condition: alarm_control_panel.is_armed_home
  target:
    entity_id: alarm_control_panel.hallway
{% endexample %}

当走廊警报面板当前处于在家模式布防状态时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当针对多个警报面板时，控制结果如何组合。接受 `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: >
    条件通过之前警报必须处于在家模式布防状态的持续时间。接受诸如 `00:05:00` 表示五分钟的持续时间字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的持续时间](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 须知

{% include conditions/unavailable_targets.md entities="alarm panels" %}
- 如果你想检查警报是否处于任意模式（不仅是在家）布防，请使用[警报已布防](/home-assistant/conditions/alarm_control_panel.is_armed/)。
- 要检查相反的状态，请使用[警报已撤防](/home-assistant/conditions/alarm_control_panel.is_disarmed/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅在家布防时激活外围运动灯

当外围运动传感器检测到移动时，打开门廊和车道灯，但仅在警报处于在家模式布防状态时。在白天警报撤防时，你大概不需要那些灯。

- **触发器**：状态已更改
  - **实体**：外围运动传感器
  - **到**：开
- **条件**：警报已在家布防
  - **目标**：走廊警报面板
- **动作**：打开灯（门廊、车道）

{% details "在家布防时外围运动灯的 YAML 示例" %}

{% example %}
automation: |
  alias: "Exterior motion lights when armed home"
  triggers:
    - trigger: state
      entity_id: binary_sensor.driveway_motion
      to: "on"
  conditions:
    - condition: alarm_control_panel.is_armed_home
      target:
        entity_id: alarm_control_panel.hallway
  actions:
    - action: light.turn_on
      target:
        entity_id:
          - light.porch
          - light.driveway
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
