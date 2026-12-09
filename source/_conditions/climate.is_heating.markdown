---
title: "温控器正在加热"
condition: climate.is_heating
domain: climate
description: "测试一个或多个温控器是否正在加热。"
related_conditions:
  - climate.is_on
  - climate.is_cooling
  - climate.is_drying
  - climate.is_hvac_mode
---

当温控器{% term entity %}正在主动加热时，**温控器正在加热**条件通过。设置为制热模式的温控器不一定会持续运行。它会循环开启和关闭，以维持目标温度。使用**温控器正在加热**可以确认系统处于主动加热周期，而不只是设置为制热模式并处于空闲状态。

{% include conditions/ui_header.md %}

要在自动化中使用**温控器正在加热**：

1. 前往 {% my automations title="**设置** > **自动化和场景**" %}。
2. 打开一个现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**且如果**部分，选择**添加条件**。
4. 选择你想要检查的内容。在**按目标**下（参见[目标](#targets)），选择你的温控器所在的区域（例如客厅或卧室）。你也可以选择设备、特定实体或标签。
5. 从该目标显示的条件中，选择**温控器正在加热**。
6. 在**条件通过如果**下（参见[多目标时的行为](#behavior-with-multiple-targets)），选择**任意**或**全部**，以控制当定位多个温控器时该检查的行为方式。
7. 在**至少持续**下，设置温控器必须主动加热多长时间后条件才会通过。保留为零则立即通过。
8. 选择**保存**。

### 界面中的选项

{% options_ui %}
条件通过如果:
  description: 当定位多个温控器时，控制结果如何组合。选择**任意**表示至少有一个目标温控器正在主动加热时通过，或选择**全部**表示仅当所有目标温控器都在主动加热时才通过。默认为**任意**。
至少持续:
  description: 温控器必须持续加热多长时间后条件才会通过。默认为零（立即通过）。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，**温控器正在加热**被称为 `climate.is_heating`。一个基本示例如下所示：

{% example %}
condition: |
  condition: climate.is_heating
  target:
    entity_id: climate.bedroom
{% endexample %}

当卧室温控器正在主动运行加热器为空间供暖时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当定位多个温控器时，控制结果如何组合。接受 `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: >
    温控器必须持续加热多长时间后条件才会通过。接受 `HH:MM:SS` 格式的持续时间字符串。有关所有接受的格式列表，请参阅[自动化和脚本中的持续时间](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 须知

- 如果温控器已达到目标温度并处于空闲状态，它可能设置为制热模式但并未主动加热。如果你只关心模式设置，请使用[温控器 HVAC 模式](/home-assistant/conditions/climate.is_hvac_mode/)。
{% include conditions/unavailable_targets.md entities="thermostats" %}
- 此条件检查温控器的当前动作，而不是其模式。要检查温控器是否只是处于开启状态（任意活动模式）或关闭状态，请使用[温控器已开启](/home-assistant/conditions/climate.is_on/)或[温控器已关闭](/home-assistant/conditions/climate.is_off/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：加热激活时调节吊扇

当卧室温控器正在主动加热时，减慢吊扇速度，以帮助将暖空气从天花板向下推动，同时避免产生寒意。这样做仅在主动加热周期内优化热量分布。

- **触发器**：状态改变：卧室温控器开始加热
- **条件**：温控器正在加热
  - **目标**：卧室温控器
- **动作**：设置风扇速度
  - **目标**：卧室吊扇
  - **百分比**：`30` %

{% details "加热期间调节风扇的 YAML 示例" %}

{% example %}
automation: |
  alias: "Adjust fan when heating"
  triggers:
    - trigger: state
      entity_id: climate.bedroom
      attribute: hvac_action
      to: "heating"
  conditions:
    - condition: climate.is_heating
      target:
        entity_id: climate.bedroom
  actions:
    - action: fan.set_percentage
      target:
        entity_id: fan.bedroom_ceiling
      data:
        percentage: 30
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
