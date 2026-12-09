---
title: "温控器正在除湿"
condition: climate.is_drying
domain: climate
description: "测试一个或多个温控器是否正在除湿。"
related_conditions:
  - climate.is_on
  - climate.is_cooling
  - climate.is_heating
  - climate.is_hvac_mode
---

当温控器{% term entity %}处于活动除湿模式、正在去除空气中多余的水分时，**温控器正在除湿**条件通过。这在具备除湿能力的空调系统中很常见。设置为除湿模式的温控器不会持续运行，而是循环运行以维持舒适的湿度水平。使用**温控器正在除湿**可确认系统正处于活动的除湿循环中，而不只是设置为除湿模式且处于空闲状态。

{% include conditions/ui_header.md %}

要在自动化中使用**温控器正在除湿**：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 选择你要检查的内容。在**按目标**下（参见[目标](#targets)），选择温控器所在的区域（例如客厅或卧室）。你也可以选择设备、特定实体或标签。
5. 从该目标显示的条件中，选择**温控器正在除湿**。
6. 在**条件通过如果**下（参见[当有多个目标时的行为](#behavior-with-multiple-targets)），选择**任意**或**全部**，以控制当面向多个温控器时检查的行为方式。
7. 在**至少持续**下，设置温控器必须持续活动除湿多久后条件才通过。保留为零则立即通过。
8. 选择**保存**。

### 界面中的选项

{% options_ui %}
Condition passes if:
  description: 当面向多个温控器时，控制结果的组合方式。选择**任意**，则只要至少有一个目标温控器正在活动除湿就通过；选择**全部**，则仅当所有目标温控器都在活动除湿时才通过。默认为**任意**。
For at least:
  description: 温控器必须持续除湿多久后条件才通过。默认为零（立即通过）。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，**温控器正在除湿**称为 `climate.is_drying`。一个基本示例如下：

{% example %}
condition: |
  condition: climate.is_drying
  target:
    entity_id: climate.living_room
{% endexample %}

当客厅温控器正在活动除湿模式下运行以去除多余水分时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当面向多个温控器时，控制结果的组合方式。接受 `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: >
    温控器必须持续除湿多久后条件才通过。接受 `HH:MM:SS` 格式的时长字符串。有关所有可接受格式的列表，请参阅[自动化与脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 须知

- 目标气候系统必须支持除湿模式。
- 温控器可能设置为除湿模式但并未活动除湿，如果它已达到舒适的湿度水平并处于空闲状态。如果你只关心模式设置，请使用[温控器 HVAC 模式](/home-assistant/conditions/climate.is_hvac_mode/)。
{% include conditions/unavailable_targets.md entities="thermostats" %}
- 此条件检查温控器的当前动作，而非其模式。要检查温控器是否只是开启（任意活动模式）或关闭，请使用[温控器已开启](/home-assistant/conditions/climate.is_on/)或[温控器已关闭](/home-assistant/conditions/climate.is_off/)。
- 除湿模式通常见于具备除湿功能的空调系统中。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：除湿时增强空气流通

当客厅温控器正在活动除湿时，提高吊扇转速以改善空气流通，并帮助将除湿后的空气分布到整个房间。这样仅在活动除湿循环期间优化水分去除。

- **触发器**：状态变化：客厅温控器开始除湿
- **条件**：温控器正在除湿
  - **目标**：客厅温控器
- **动作**：设置风扇转速
  - **目标**：客厅吊扇
  - **百分比**：`60` %

{% details "除湿时增强风扇的 YAML 示例" %}

{% example %}
automation: |
  alias: "Boost fan when drying"
  triggers:
    - trigger: state
      entity_id: climate.living_room
      attribute: hvac_action
      to: "drying"
  conditions:
    - condition: climate.is_drying
      target:
        entity_id: climate.living_room
  actions:
    - action: fan.set_percentage
      target:
        entity_id: fan.living_room_ceiling
      data:
        percentage: 60
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
