---
title: "恒温器已开启"
condition: climate.is_on
domain: climate
description: "测试一个或多个恒温器是否已开启。"
related_conditions:
  - climate.is_off
  - climate.is_hvac_mode
  - climate.is_heating
---

当恒温器 {% term entity %} 当前处于开启状态（处于制热、制冷或仅送风等任何活动模式）时，**恒温器已开启**条件通过。用它来约束自动化，使其仅在特定恒温器（或所有目标恒温器）已处于活动状态时才运行。

当您将多个恒温器设为目标时，条件的**行为**选项控制检查结果的组合方式。您可以要求任意一个目标恒温器已开启，或要求全部目标恒温器都已开启。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在 **And if** 部分，选择**添加条件**。
4. 在搜索框中，搜索并选择**恒温器已开启**。
5. 在**目标**下，选择恒温器实体、区域、楼层或标签。
6. 在**条件通过如果**下，选择**任意**或**全部**，以控制当目标为多个恒温器时该检查的行为。
7. 选择**保存**。

### UI 中的选项

{% options_ui %}
Condition passes if:
  description: 当目标为多个恒温器时，控制结果如何组合。选择**任意**可在至少一个目标恒温器已开启时通过，选择**全部**则仅当所有目标恒温器都已开启时才通过。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，将此条件称为 `climate.is_on`。基本示例如下：

{% example %}
condition: |
  condition: climate.is_on
  target:
    entity_id: climate.living_room
{% endexample %}

当客厅恒温器当前处于任何活动模式下的开启状态时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标为多个恒温器时，控制结果如何组合。接受 `all` 或 `any`。
  required: false
  type: string
  default: any
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 须知

- 当恒温器处于任何活动 HVAC 模式（制热、制冷、制热/制冷、自动、干燥或仅送风）时，此条件通过。当恒温器关闭时，此条件不通过。
{% include conditions/unavailable_targets.md entities="thermostats" %}
- 若要改为以恒温器关闭为条件来约束自动化，请使用[恒温器已关闭](/home-assistant/conditions/climate.is_off/)。
- 若要检查特定的 HVAC 模式，请使用[恒温器 HVAC 模式](/home-assistant/conditions/climate.is_hvac_mode/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：温度下降时提升供暖

当室外温度降至 18°C 以下时，提高目标温度以帮助更快升温，但仅在供暖已运行时才执行。可防止在有人故意关闭恒温器时自动化仍去调整它。

- **触发器**：数值状态跨越阈值：温度低于 18°C
- **条件**：恒温器已开启
  - **目标**：客厅恒温器
- **动作**：设置恒温器目标温度

{% details "寒冷时提升供暖的 YAML 示例" %}

{% example %}
automation: |
  alias: "Boost heating when outdoor temperature drops"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.outdoor_temperature
      below: 18
  conditions:
    - condition: climate.is_on
      target:
        entity_id: climate.living_room
  actions:
    - action: climate.set_temperature
      target:
        entity_id: climate.living_room
      data:
        temperature: 22
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
