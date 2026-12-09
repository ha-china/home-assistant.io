---
title: "温控器已关闭"
condition: climate.is_off
domain: climate
description: "测试一个或多个温控器是否处于关闭状态。"
related_conditions:
  - climate.is_on
  - climate.is_hvac_mode
---

当温控器{% term entity %}当前处于关闭状态时，**温控器已关闭**条件通过。用它来约束自动化，使其仅在特定温控器（或所有目标温控器）已处于非活动状态时才运行。

当您将多个温控器作为目标时，条件的**行为**选项控制检查结果如何组合。您可以要求任一目标温控器已关闭，或要求全部目标温控器都已关闭。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **And if** 部分中，选择 **添加条件**。
4. 在搜索框中，搜索并选择 **温控器已关闭**。
5. 在 **目标** 下，选择温控器实体、区域、楼层或标签。
6. 在 **条件通过如果** 下，选择 **任一** 或 **全部**。
7. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Condition passes if:
  description: 当以多个温控器为目标时，控制结果如何组合。选择 **任一** 可在至少一个目标温控器已关闭时通过，或选择 **全部** 仅在每个目标温控器都已关闭时通过。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，将此条件称为 `climate.is_off`。一个基本示例如下：

{% example %}
condition: |
  condition: climate.is_off
  target:
    entity_id: climate.bedroom
{% endexample %}

当卧室温控器当前处于关闭状态时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当以多个温控器为目标时，控制结果如何组合。接受 `all` 或 `any`。
  required: false
  type: string
  default: any
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 须知

{% include conditions/unavailable_targets.md entities="thermostats" %}
- 若要改为以温控器处于开启状态来约束自动化，请使用[温控器已开启](/home-assistant/conditions/climate.is_on/)。
- 与[温控器已关闭](/home-assistant/triggers/climate.turned_off/)触发器搭配使用，仅在发生向关闭状态的转变时作出反应。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：寒冷且温控器已关闭时开启供暖

当冬季室外温度降至 10°C 以下时，自动开启所有处于关闭状态的温控器并将其设置为制热模式。这样可避免在供暖被意外关闭时室内变得过冷。

- **触发器**：数值状态越过阈值：温度低于 10°C
- **条件**：状态：季节为冬季
- **条件**：温控器已关闭
  - **目标**：所有温控器
  - **条件通过如果**：任一
- **动作**：设置温控器 HVAC 模式
  - **目标**：客厅、卧室和办公室温控器
  - **HVAC 模式**：制热

{% example %}
automation: |
  alias: "Auto-enable heating in cold weather"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.outdoor_temperature
      below: 10
  conditions:
    - condition: state
      entity_id: sensor.season
      state: "winter"
    - condition: climate.is_off
      target:
        entity_id:
          - climate.living_room
          - climate.bedroom
          - climate.office
  actions:
    - action: climate.set_hvac_mode
      target:
        entity_id:
          - climate.living_room
          - climate.bedroom
          - climate.office
      data:
        hvac_mode: heat
{% endexample %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
