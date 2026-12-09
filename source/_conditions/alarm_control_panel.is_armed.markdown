---
title: "警报已布防"
condition: alarm_control_panel.is_armed
domain: alarm_control_panel
description: "测试一个或多个警报是否已布防。"
related_conditions:
  - alarm_control_panel.is_disarmed
  - alarm_control_panel.is_triggered
---

当有一个或多个警报控制面板{% term entities %}当前处于布防状态时（无论布防模式如何），**警报已布防**条件即通过。使用该条件可确保自动化仅在警报确实已设置时运行，这样当无人在家观看时，由运动触发的灯光就会保持安静。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **And if** 部分，选择 **添加条件**。
4. 选择你要检查的内容。在 **按目标** 下（参见[目标](#targets)），选择警报面板所在的区域（例如走廊或入口处）。你也可以选择楼层、设备、特定实体或标签。
5. 从该目标显示的条件中，选择 **警报已布防**。
6. 在 **条件通过条件**（参见[多个目标时的行为](#behavior-with-multiple-targets)）下，选择 **任意** 或 **全部**，以控制当目标为多个警报面板时该检查的行为方式。
7. 在 **至少持续** 下，设置警报必须在布防状态下持续多久条件才能通过。保留为零则立即通过。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Condition passes if:
  description: 当目标为多个警报面板时，控制结果如何组合。选择 **任意** 表示只要至少有一个目标警报已布防即通过；选择 **全部** 表示仅当所有目标警报都已布防时才通过。
For at least:
  description: 警报必须在布防状态下持续多久条件才能通过。设置为零则立即通过。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，将此条件称为 `alarm_control_panel.is_armed`。基本示例如下：

{% example %}
condition: |
  condition: alarm_control_panel.is_armed
  target:
    entity_id: alarm_control_panel.hallway
{% endexample %}

当走廊警报面板当前以任意模式布防时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标为多个警报面板时，控制结果如何组合。接受 `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: >
    警报必须在布防状态下持续多久条件才能通过。接受诸如 `00:05:00` 表示五分钟的时长字符串。有关所有可接受格式的列表，请参阅[自动化与脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 须知

- 此条件会匹配任意布防模式，包括离家、在家、夜间、度假和自定义旁路。如果你需要检查特定模式，请使用该模式的专用条件，例如[警报已离家布防](/home-assistant/conditions/alarm_control_panel.is_armed_away/)或[警报已在家布防](/home-assistant/conditions/alarm_control_panel.is_armed_home/)。
{% include conditions/unavailable_targets.md entities="alarm panels" %}
- 要检查相反状态，请使用[警报已撤防](/home-assistant/conditions/alarm_control_panel.is_disarmed/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：如果警报已布防，则在午夜关闭闲置电器

在午夜，关闭电视和咖啡机等待机电器，但仅在警报已布防时才执行。如果没有人费心去布防警报，那可能还有人醒着并在使用它们。

- **触发器**：时间：00:00
- **条件**：警报已布防
- **目标**：走廊警报面板
- **条件通过条件**：任意
- **动作**：关闭开关
  - **目标**：电视插座、咖啡机

{% details "午夜布防时关闭电器的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn off appliances at midnight when armed"
  triggers:
    - trigger: time
      at: "00:00:00"
  conditions:
    - condition: alarm_control_panel.is_armed
      target:
        entity_id: alarm_control_panel.hallway
      options:
        behavior: any
  actions:
    - action: switch.turn_off
      target:
        entity_id:
          - switch.tv_plug
          - switch.coffee_maker
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
