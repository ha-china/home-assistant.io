---
title: "门处于打开状态"
condition: door.is_open
domain: door
description: "测试一扇或多扇门是否处于打开状态。"
related_conditions:
  - door.is_closed
---

当一扇或多扇目标门当前处于打开状态时，**门处于打开状态**条件通过。当自动化只有在自动化运行的那一刻门仍处于打开状态才应继续时，请使用此条件。

此条件适用于提醒、安全检查，以及当前门、庭院门或后门尚未关闭时应当停止或提醒你的例行程序。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有的自动化，或者选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 在搜索框中，搜索并选择 **门处于打开状态**。
5. 选择你想要检查的内容。在 **按目标** 下（参见 [目标](#targets)），选择你的门所在的区域，例如你的玄关或走廊。你也可以选择楼层、设备、特定实体或标签。
6. 在 **条件通过如果** 下（参见 [多个目标时的行为](#behavior-with-multiple-targets)），选择 **任意** 或 **全部**。
7. 在 **至少持续** 下，输入在条件通过之前门必须保持打开状态的时长。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Condition passes if:
  description: 当以多扇门为目标时，控制结果的组合方式。选择 **任意**，只要至少有一扇目标门处于打开状态即通过；选择 **全部**，则仅当所有目标门都处于打开状态时才通过。
For at least:
  description: 在条件通过之前，门必须保持打开状态的时长。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，将此条件称为 `door.is_open`。一个基本示例如下所示：

{% example %}
condition: |
  condition: door.is_open
  target:
    entity_id: binary_sensor.patio_door
{% endexample %}

当 `binary_sensor.patio_door` 当前处于打开状态时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    When multiple doors are targeted, controls how results combine. Accepts `all` or `any`.
  required: false
  type: string
  default: any
for:
  description: >
    How long the door must have stayed open before the condition passes. For a list of all accepted formats, refer to [Durations in automations and scripts](/home-assistant/docs/automation/durations/).
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md entity_type="door sensor or motorized door" example="binary_sensor.front_door" %}

{% include conditions/behavior.md %}

## 须知

- 目标必须是具有门设备类别的接触传感器或遮盖设备。
- 车库门有各自的条件。要检查车库门是否处于打开状态，请使用 [车库门处于打开状态](/home-assistant/conditions/garage_door.is_open/)。
{% include conditions/unavailable_targets.md entities="doors" %}

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：就寝时若有任何外门仍处于打开状态则提醒你

如果你已创建一个用于标记就寝时间的{% term helper %}，此自动化可以使用它来检查是否有任何外门仍处于打开状态。如果有，Home Assistant 会发送通知，而不是让你之后才发现。

- **触发器**：状态改变
  - **实体**：就寝模式辅助元素
  - **变为**：开启
- **条件**：门处于打开状态
  - **目标**：前门、庭院门和后门
  - **条件通过如果**：任意
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "就寝时检查门的 YAML 示例" %}

{% example %}
automation: |
  alias: "Warn if a door is open at bedtime"
  triggers:
    - trigger: state
      entity_id: input_boolean.bedtime_mode
      to: "on"
  conditions:
    - condition: door.is_open
      target:
        entity_id:
          - binary_sensor.front_door
          - binary_sensor.patio_door
          - binary_sensor.back_door
      options:
        behavior: any
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "A door is still open"
        message: "Check the front door, patio door, or back door before bed."
{% endexample %}

{% enddetails %}

### 自动化：离家时若后门仍处于打开状态则提醒你

当 Frenck 离家时，此自动化会检查后门是否仍处于打开状态。如果是，Home Assistant 会发送提醒，以便 Frenck 在走得太远之前将其关闭。

- **触发器**：离开地理位置区域
  - **目标**：Frenck
  - **区域**：家
- **条件**：门处于打开状态
  - **目标**：后门
  - **条件通过如果**：任意
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "离家时检查后门的 YAML 示例" %}

{% example %}
automation: |
  alias: "Warn if back door is open when leaving home"
  triggers:
    - trigger: zone.left
      target:
        entity_id: person.frenck
      options:
        zone: zone.home
  conditions:
    - condition: door.is_open
      target:
        entity_id: binary_sensor.back_door
      options:
        behavior: any
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Back door is open"
        message: "The back door is still open, and you just left home."
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
