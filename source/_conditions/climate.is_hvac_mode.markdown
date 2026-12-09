---
title: "恒温器 HVAC 模式"
condition: climate.is_hvac_mode
domain: climate
description: "测试一个或多个恒温器是否设置为特定的 HVAC 模式。"
related_conditions:
  - climate.is_on
  - climate.is_off
  - climate.is_heating
  - climate.is_cooling
---

当恒温器{% term entity %}设置为特定的 HVAC 模式时，**恒温器 HVAC 模式**条件即通过。HVAC 模式控制恒温器的运行模式，通常包括**关闭**、**制热**、**制冷**、**制热/制冷**、**除湿**、**仅送风**和**自动**，但具体可用的模式取决于你的设备。使用**恒温器 HVAC 模式**可以让自动化仅在恒温器设置为特定模式时运行，例如确保只有在制冷激活时才关闭百叶窗。

当你以多个恒温器为目标时，条件的**条件通过如果**选项控制检查如何合并结果。你可以要求任意一个目标恒温器处于所选模式，或要求所有恒温器都处于所选模式。

{% include conditions/ui_header.md %}

要在自动化中使用**恒温器 HVAC 模式**：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分中，选择**添加条件**。
4. 选择你想要检查的内容。在**按目标**下（参见[目标](#targets)），选择恒温器所在的区域（例如客厅或卧室）。你也可以选择设备、特定实体或标签。
5. 从该目标显示的条件中，选择**恒温器 HVAC 模式**。
6. 在**HVAC 模式**下，选择一个或多个要检查的模式。仅显示目标设备上可用的模式。典型模式包括**关闭**、**制热**、**制冷**、**制热/制冷**、**自动**、**除湿**和**仅送风**。
7. 在**条件通过如果**下（参见[行为](#behavior-with-multiple-targets)），选择**任意**或**全部**，以控制当以多个恒温器为目标时检查的行为方式。
8. 在**至少持续**下，设置恒温器必须在所选模式下保持多长时间，条件才会通过。将其保留为零即可立即通过。
9. 选择**保存**。

### UI 中的选项

{% options_ui %}
HVAC mode:
  description: 要检查的 HVAC 模式。仅显示目标设备上可用的模式。典型模式包括**关闭**、**制热**、**制冷**、**制热/制冷**、**自动**、**除湿**和**仅送风**，但具体模式取决于你的设备。
Condition passes if:
  description: 当以多个恒温器为目标时，控制结果如何合并。选择**任意**，则只要至少一个目标恒温器处于所选模式即通过；选择**全部**，则仅当所有目标恒温器都处于所选模式时才通过。默认为**任意**。
For at least:
  description: 恒温器必须在所选模式下连续保持多长时间，条件才会通过。默认为零（立即通过）。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，**恒温器 HVAC 模式**被称为 `climate.is_hvac_mode`。一个基本示例如下：

{% example %}
condition: |
  condition: climate.is_hvac_mode
  target:
    entity_id: climate.living_room
  options:
    hvac_mode: "cool"
{% endexample %}

当客厅恒温器当前设置为制冷模式时，此条件通过。

要检查多个模式中的任意一个：

{% example %}
condition: |
  condition: climate.is_hvac_mode
  target:
    entity_id: climate.living_room
  options:
    hvac_mode:
      - "heat"
      - "heat_cool"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
hvac_mode:
  description: >
    要检查的 HVAC 模式。接受单个模式字符串或模式列表。典型模式包括 `off`、`heat`、`cool`、`heat_cool`、`auto`、`dry` 和 `fan_only`，但具体可用的模式取决于你的设备。
  required: true
  type: [string, list]
behavior:
  description: >
    当以多个恒温器为目标时，控制结果如何合并。接受 `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: >
    恒温器必须在所选模式下连续保持多长时间，条件才会通过。接受 `HH:MM:SS` 格式的持续时间字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的持续时间](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 须知

- 可用的 HVAC 模式完全取决于设备。请查看恒温器的文档或 Home Assistant 中实体的属性，以了解支持哪些模式。
- 此条件检查的是恒温器当前设置的模式，而不是它是否正在主动制热或制冷。要检查恒温器当前正在执行的动作，请参阅下面的相关条件。
- 要检查恒温器是否只是开启（任意活动模式）或关闭，请使用[恒温器已开启](/home-assistant/conditions/climate.is_on/)或[恒温器已关闭](/home-assistant/conditions/climate.is_off/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：在制冷激活时关闭百叶窗

当白天室外温度升至 28°C 以上时，关闭客厅百叶窗以帮助空调，但仅当恒温器已设置为制冷模式时才执行。

- **触发器**：数值状态跨越阈值：室外温度高于 28°C
- **条件**：太阳已升起
- **条件**：恒温器 HVAC 模式
  - **HVAC 模式**：制冷
  - **目标**：客厅恒温器
- **动作**：关闭窗帘

{% details "在制冷时关闭百叶窗的 YAML 示例" %}

{% example %}
automation: |
  alias: "Close blinds when cooling in hot weather"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.outdoor_temperature
      above: 28
  conditions:
    - condition: sun.is_up
    - condition: climate.is_hvac_mode
      target:
        entity_id: climate.living_room
      options:
        hvac_mode: "cool"
  actions:
    - action: cover.close_cover
      target:
        entity_id: cover.living_room_blinds
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
