---
title: "一氧化二氮数值"
condition: air_quality.is_n2o_value
domain: air_quality
description: "测试一个或多个实体的一氧化二氮水平。"
related_conditions:
  - air_quality.is_no_value
  - air_quality.is_no2_value
---

当一氧化二氮（N2O）传感器的读数达到特定水平时，**一氧化二氮数值**条件通过。N2O 是一种温室气体，常见于农业环境、温室和一些工业场所。如果您监控温室或车间，此条件可让您的自动化仅在一氧化二氮水平确实需要关注时开启通风，在正常读数时保持风扇关闭，从而节省能源并降低噪音。

{% include conditions/ui_header.md %}

{% include conditions/threshold_value_steps.md
   title="一氧化二氮数值"
   sensor="一氧化二氮传感器"
   areas="温室或车间"
   value_long="直接输入固定水平，例如 `900` 表示 900 μg/m³" %}

### 用户界面中的选项

{% include conditions/threshold_value_options_ui.md
   value_short="以 μg/m³ 为单位的固定水平" %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `air_quality.is_n2o_value`。一个基本示例如下：

{% example %}
condition: |
  condition: air_quality.is_n2o_value
  target:
    entity_id: sensor.greenhouse_n2o
  options:
    threshold:
      type: above
      value:
        number: 900
    behavior: any
{% endexample %}

当温室 N2O 传感器读数高于 900 μg/m³ 时，此条件通过。

### YAML 中的选项

{% include conditions/threshold_value_options_yaml.md
   range_note="μg/m³"
   number_final="以 μg/m³ 为单位的数值"
   threshold_required="true"
   entity_unit="`μg/m³`" %}

{% include conditions/targets.md entity_type="一氧化二氮传感器" example="sensor.living_room_nitrous_oxide" %}

{% include conditions/behavior.md %}

## 背景知识

{% include conditions/unavailable_targets.md entities="sensors" %}
- 有关其他氮类污染物，请参阅[一氧化氮数值](/home-assistant/conditions/air_quality.is_no_value/)和[二氧化氮数值](/home-assistant/conditions/air_quality.is_no2_value/)。
- 阈值单位为 μg/m³。以其他单位报告 N2O 的传感器永远不会匹配。如果您使用实体作为阈值，它也必须以 μg/m³ 为单位报告。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅当 N2O 升高时，每天早晨为温室通风

在封闭的温室中，肥料释放的气体会使 N2O 水平在夜间升高，尤其是在温暖的夜晚。此自动化每天早晨日出时运行并检查当前读数。如果 N2O 高于 900 μg/m³，通风风扇将开启，以便在您开始工作前空气保持清新。在水平保持较低的早晨，风扇保持关闭，从而保持温室温暖并节省能源。

- **触发器**：日出
- **条件**：一氧化二氮数值
  - **目标**：温室 N2O 传感器
  - **阈值类型**：高于 900 μg/m³
- **动作**：开启风扇
  - **目标**：温室通风

{% details "N2O 过高时早晨温室通风的 YAML 示例" %}

{% example %}
automation: |
  alias: "Morning greenhouse ventilation if N2O is high"
  triggers:
    - trigger: sun.sunrise
  conditions:
    - condition: air_quality.is_n2o_value
      target:
        entity_id: sensor.greenhouse_n2o
      options:
        threshold:
          type: above
          value:
            number: 900
  actions:
    - action: fan.turn_on
      target:
        entity_id: fan.greenhouse_ventilation
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
