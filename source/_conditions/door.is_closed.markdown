---
title: "门已关闭"
condition: door.is_closed
domain: door
description: "测试一个或多个门是否已关闭。"
related_conditions:
  - door.is_open
---

当目标的一个或多个门当前处于关闭状态时，**门已关闭**条件通过。当自动化只应在门关上之后才继续执行时，可以使用它。

此条件适用于安全检查和依赖门已关闭的日常流程，例如只有在露台门关上后才启动扫地机器人，或者只有在所有出入口都关闭后才对住宅布防。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 在搜索框中搜索并选择 **门已关闭**。
5. 选择要检查的对象。在 **按目标** 下（参见[目标](#targets)），选择门所在的区域，例如入口或走廊。你也可以选择楼层、设备、特定实体或标签。
6. 在 **条件通过条件** 下（参见[行为](#behavior-with-multiple-targets)），选择 **任意** 或 **全部**。
7. 在 **至少持续** 下，输入门必须保持关闭多长时间后条件才通过。
8. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Condition passes if:
  description: 当目标为多个门时，控制结果的组合方式。选择 **任意** 表示只要至少一个目标门已关闭即通过，或选择 **全部** 表示只有所有目标门都已关闭才通过。
For at least:
  description: 门必须保持关闭多长时间后条件才通过。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `door.is_closed`。一个基本示例如下：

{% example %}
condition: |
  condition: door.is_closed
  target:
    entity_id: binary_sensor.front_door
{% endexample %}

当 `binary_sensor.front_door` 当前处于关闭状态时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标为多个门时，控制结果的组合方式。接受 `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: >
    门必须保持关闭多长时间后条件才通过。有关所有可接受格式的列表，请参阅[自动化和脚本中的持续时间](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md entity_type="door sensor or motorized door" example="binary_sensor.front_door" %}

{% include conditions/behavior.md %}

## 了解更多

- 目标必须是带有门设备类别的门磁传感器或卷帘（cover）。
- 车库门有自己的条件。要检查车库门是否已关闭，请使用[车库门已关闭](/home-assistant/conditions/garage_door.is_closed/)。
{% include conditions/unavailable_targets.md entities="doors" %}

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：露台门关闭 10 分钟后才启动扫地机器人

如果宠物会通过露台门进出，你可能不希望在该门仍在使用时启动扫地机器人。此自动化会等待计划的时间，然后检查露台门是否已关闭至少 10 分钟，之后才启动扫地机器人。

- **触发器**：时间
- **条件**：门已关闭
  - **目标**：露台门
  - **至少持续**：00:10:00
- **动作**：启动吸尘器

{% details "YAML example for delaying vacuum cleaning until the patio door is shut" %}

{% example %}
automation: |
  alias: "Start vacuum after patio door has been closed"
  triggers:
    - trigger: time
      at: "10:00:00"
  conditions:
    - condition: door.is_closed
      target:
        entity_id: binary_sensor.patio_door
      options:
        behavior: any
        for: "00:10:00"
  actions:
    - action: vacuum.start
      target:
        entity_id: vacuum.downstairs
{% endexample %}

{% enddetails %}

### 自动化：仅在所有外门都关闭时才在夜间对住宅布防

在就寝时间，此自动化只有在前门、后门和露台门全部关闭时才对住宅布防。这样可以避免在出入口仍然敞开时对住宅布防。

- **触发器**：时间
- **条件**：门已关闭
- **目标**：前门、后门和露台门
- **条件通过条件**：全部
- **动作**：外出模式布防警报
  - **目标**：家庭警报

{% details "YAML example for arming only after all doors are closed" %}

{% example %}
automation: |
  alias: "Arm house only when all doors are closed"
  triggers:
    - trigger: time
      at: "23:00:00"
  conditions:
    - condition: door.is_closed
      target:
        entity_id:
          - binary_sensor.front_door
          - binary_sensor.back_door
          - binary_sensor.patio_door
      options:
        behavior: all
  actions:
    - action: alarm_control_panel.alarm_arm_away
      target:
        entity_id: alarm_control_panel.home_alarm
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
