---
title: "二氧化碳数值"
condition: air_quality.is_co2_value
domain: air_quality
description: "测试一个或多个实体的二氧化碳水平。"
related_conditions:
  - air_quality.is_voc_value
---

当二氧化碳（CO2）传感器的读数达到特定水平时，**二氧化碳数值**条件即通过。闷热的会议室、电影之夜挤满人的客厅，或整夜关着门的卧室，都会使 CO2 水平高于你的预期。此条件让你的自动化只在 CO2 确实升高时才执行动作，因此通风风扇会在真正需要时启动，而在空气良好时保持关闭。

{% include conditions/ui_header.md %}

{% include conditions/threshold_value_steps.md
   title="Carbon dioxide value"
   sensor="carbon dioxide sensor"
   areas="bedroom or office"
   value_long="a fixed level directly, for example `1000` for 1000 ppm" %}

### 用户界面中的选项

{% include conditions/threshold_value_options_ui.md
   value_short="a fixed level in ppm" %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `air_quality.is_co2_value`。一个基本示例如下：

{% example %}
condition: |
  condition: air_quality.is_co2_value
  target:
    entity_id: sensor.office_co2
  options:
    threshold:
      type: above
      value:
        number: 1000
    behavior: any
{% endexample %}

当办公室 CO2 传感器读数高于 1000 ppm 时，此条件通过。

### YAML 中的选项

{% include conditions/threshold_value_options_yaml.md
   range_note="ppm"
   number_final="a value in ppm"
   threshold_required="true"
   entity_unit="`ppm`" %}

{% include conditions/targets.md entity_type="carbon dioxide sensor" example="sensor.living_room_co2" %}

{% include conditions/behavior.md %}

## 了解更多

{% include conditions/unavailable_targets.md entities="sensors" %}
- 室外 CO2 水平通常在 420 ppm 左右。室内水平高于 1000 ppm 通常表明房间需要更好的通风。
- 阈值单位为 ppm。以其他单位报告 CO2 的传感器永远不会匹配。如果你使用实体（entity）作为阈值，它也必须以 ppm 为单位报告。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅在 CO2 升高时在就寝时间开启通风

当你在客厅度过一个关着门的夜晚后，到你准备睡觉时，CO2 水平有时会高于你的预期。此自动化在你通常的就寝时间触发，并检查卧室的 CO2 读数。如果水平高于 1000 ppm，通风风扇将开启，让你在新鲜空气中入睡。而在房间空气流通已经良好的夜晚，风扇保持关闭。

- **触发器**：时间：22:30
- **条件**：二氧化碳数值
  - **目标**：卧室 CO2 传感器
  - **阈值类型**：高于 1000 ppm
- **动作**：开启风扇
  - **目标**：卧室通风

{% details "YAML example for bedtime ventilation on high CO2" %}

{% example %}
automation: |
  alias: "Bedtime ventilation if CO2 is high"
  triggers:
    - trigger: time
      at: "22:30:00"
  conditions:
    - condition: air_quality.is_co2_value
      target:
        entity_id: sensor.bedroom_co2
      options:
        threshold:
          type: above
          value:
            number: 1000
  actions:
    - action: fan.turn_on
      target:
        entity_id: fan.bedroom_ventilation
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
