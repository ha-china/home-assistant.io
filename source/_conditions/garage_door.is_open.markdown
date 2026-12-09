---
title: "车库门处于打开状态"
condition: garage_door.is_open
domain: garage_door
description: "测试一个或多个车库门是否处于打开状态。"
related_conditions:
  - garage_door.is_closed
---

当目标中的一个或多个车库门当前处于打开状态时，**车库门处于打开状态**条件通过。当自动化只有在运行时车库门仍处于打开状态才应继续执行时，可以使用此条件。

此条件适用于提醒、安全检查，以及应在车库门被遗忘打开时向您发出警告的日常流程。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 在搜索框中搜索并选择 **车库门处于打开状态**。
5. 选择要检查的对象。在 **按目标** 下（参见[目标](#targets)），选择车库门所在的区域，例如车库或车道。您也可以选择楼层、设备、特定实体或标签。
6. 在 **条件通过条件** 下（参见[行为](#behavior-with-multiple-targets)），选择 **任意** 或 **全部**。
7. 在 **至少持续** 下，输入车库门必须保持打开状态多长时间后条件才通过。
8. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Condition passes if:
  description: 当目标为多个车库门时，控制结果的组合方式。选择 **任意** 表示只要至少一个目标车库门打开即通过，或选择 **全部** 表示只有所有目标车库门都打开才通过。
For at least:
  description: 车库门必须保持打开状态多长时间后条件才通过。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `garage_door.is_open`。一个基本示例如下：

{% example %}
condition: |
  condition: garage_door.is_open
  target:
    entity_id: cover.garage_door
{% endexample %}

当 `cover.garage_door` 当前处于打开状态时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标为多个车库门时，控制结果的组合方式。接受 `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: >
    车库门必须保持打开状态多长时间后条件才通过。有关所有可接受格式的列表，请参阅[自动化和脚本中的持续时间](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md entity_type="garage door sensor or motorized garage door" example="cover.garage_door" %}

{% include conditions/behavior.md %}

## 了解更多

- 目标必须是带有车库门设备类别的车库门接触传感器，或带有车库设备类别的车库门卷帘（cover）。
{% include conditions/unavailable_targets.md entities="garage doors" %}

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：就寝时如果车库门仍打开则提醒您

如果您已创建用于标记就寝时间的 {% term helper %}，此自动化可以使用它在您就寝前检查车库门是否仍处于打开状态。

- **触发器**：状态改变
  - **实体**：就寝模式辅助元素
  - **到**：On
- **条件**：车库门处于打开状态
  - **目标**：车库门
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "就寝时车库门提醒的 YAML 示例" %}

{% example %}
automation: |
  alias: "Remind me at bedtime if the garage door is still open"
  triggers:
    - trigger: state
      entity_id: input_boolean.bedtime_mode
      to: "on"
  conditions:
    - condition: garage_door.is_open
      target:
        entity_id: cover.garage_door
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Garage door is open"
        message: "The garage door is still open at bedtime."
{% endexample %}

{% enddetails %}

### 自动化：离开家后如果车库门仍打开则向您发出警报

当 Frenck 离开家时，此自动化会检查车库门是否仍处于打开状态。如果是，Home Assistant 会发送警报，以便 Frenck 在走远之前将其关闭。

- **触发器**：离开地理区域（zone）
  - **目标**：Frenck
  - **地理区域**：Home
- **条件**：车库门处于打开状态
  - **目标**：车库门
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "离开家时检查车库门的 YAML 示例" %}

{% example %}
automation: |
  alias: "Alert me if the garage door is open when leaving home"
  triggers:
    - trigger: zone.left
      target:
        entity_id: person.frenck
      options:
        zone: zone.home
  conditions:
    - condition: garage_door.is_open
      target:
        entity_id: binary_sensor.garage_door_contact
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Garage door is open"
        message: "The garage door is still open, and you just left home."
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
