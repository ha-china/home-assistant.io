---
title: "恒温器正在制冷"
condition: climate.is_cooling
domain: climate
description: "测试一个或多个恒温器是否正在制冷。"
related_conditions:
  - climate.is_on
  - climate.is_heating
  - climate.is_drying
  - climate.is_hvac_mode
---

当恒温器 {% term entity %} 正在主动制冷时，**恒温器正在制冷** 条件通过。设置为制冷模式的恒温器不一定持续运行。它会循环开启和关闭，以维持目标温度。使用 **恒温器正在制冷** 可以确认系统正处于主动制冷循环，而不仅仅是设置为制冷模式并处于空闲状态。

{% include conditions/ui_header.md %}

要在自动化中使用 **恒温器正在制冷**：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分中，选择 **添加条件**。
4. 选择你要检查的内容。在 **按目标**（参见[目标](#targets)）下，选择你的恒温器所在的区域（例如客厅或卧室）。你也可以选择设备、特定实体或标签。
5. 从该目标显示的条件中，选择 **恒温器正在制冷**。
6. 在 **条件满足时**（参见[行为](#behavior-with-multiple-targets)）下，选择 **任意** 或 **全部**，以控制当以多个恒温器为目标时该检查的行为方式。
7. 在 **至少持续** 下，设置恒温器必须持续制冷多长时间后条件才通过。将其保留为零即可立即通过。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Condition passes if:
  description: 当以多个恒温器为目标时，控制结果如何组合。选择 **任意** 可在至少一个目标恒温器正在主动制冷时通过，或选择 **全部** 仅在每个目标恒温器都正在主动制冷时通过。默认值为 **任意**。
For at least:
  description: 恒温器必须持续制冷多长时间后条件才通过。默认值为零（立即通过）。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，**恒温器正在制冷** 被称为 `climate.is_cooling`。一个基本示例如下：

{% example %}
condition: |
  condition: climate.is_cooling
  target:
    entity_id: climate.living_room
{% endexample %}

当客厅恒温器正在主动运行空调为该空间制冷时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当以多个恒温器为目标时，控制结果如何组合。接受 `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: >
    恒温器必须持续制冷多长时间后条件才通过。接受 `HH:MM:SS` 格式的时长字符串。有关所有可接受格式的列表，请参阅[自动化与脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 注意事项

- 如果恒温器已达到目标温度并处于空闲状态，则它可能已设置为制冷模式，但并未主动制冷。如果你只关心模式设置，请使用[恒温器 HVAC 模式](/home-assistant/conditions/climate.is_hvac_mode/)。
{% include conditions/unavailable_targets.md entities="thermostats" %}
- 此条件检查恒温器的当前动作，而不是其模式。要检查恒温器是否只是开启（任何活动模式）或关闭，请使用[恒温器已开启](/home-assistant/conditions/climate.is_on/)或[恒温器已关闭](/home-assistant/conditions/climate.is_off/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：空调运行时关闭百叶窗

当客厅恒温器正在主动制冷且太阳高悬于天空时，关闭百叶窗以减少热量进入。这有助于空调更高效地工作，而无需猜测它是否真的在运行。

- **触发器**：状态变化：客厅恒温器开始制冷
- **条件**：太阳高度角
  - **阈值类型**：高于 `30`°
- **条件**：恒温器正在制冷
  - **目标**：客厅恒温器
- **动作**：关闭窗帘

{% details "YAML example for closing blinds during cooling" %}

{% example %}
automation: |
  alias: "Close blinds when cooling"
  triggers:
    - trigger: state
      entity_id: climate.living_room
      attribute: hvac_action
      to: "cooling"
  conditions:
    - condition: sun.elevation
      options:
        threshold:
          type: above
          value:
            number: 30
    - condition: climate.is_cooling
      target:
        entity_id: climate.living_room
  actions:
    - action: cover.close_cover
      target:
        entity_id: cover.living_room_blinds
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
