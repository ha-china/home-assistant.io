---
title: "一氧化氮数值"
condition: air_quality.is_no_value
domain: air_quality
description: "测试一个或多个实体的一氧化氮水平。"
related_conditions:
  - air_quality.is_no2_value
  - air_quality.is_n2o_value
---

当一氧化氮（NO）传感器的读数达到特定水平时，**一氧化氮数值**条件即通过。NO 是一种反应性气体，主要出现在汽车尾气和工业活动附近。如果你住在繁忙道路附近，高峰时段的交通会明显提高 NO 水平。此条件可让你的自动化响应这种模式：在早高峰通勤期间 NO 骤升时关闭车库通风，并在读数回落后重新开启。

{% include conditions/ui_header.md %}

{% include conditions/threshold_value_steps.md
   title="Nitrogen monoxide value"
   sensor="nitrogen monoxide sensor"
   areas="garage or garden"
   value_long="a fixed level directly, for example `100`"
   has_unit="true"
   unit_label="concentration unit"
   unit_options="ppb or μg/m³" %}

### 界面中的选项

{% include conditions/threshold_value_options_ui.md
   value_short="a fixed level"
   has_unit="true"
   unit_label="concentration unit"
   unit_options_code="`ppb` or `μg/m³`" %}

{% include conditions/yaml_header.md %}

在 YAML 中，将此条件称为 `air_quality.is_no_value`。一个基本示例如下：

{% example %}
condition: |
  condition: air_quality.is_no_value
  target:
    entity_id: sensor.outdoor_no
  options:
    threshold:
      type: above
      value:
        number: 100
        unit_of_measurement: "μg/m³"
    behavior: any
{% endexample %}

当室外 NO 传感器的读数高于 100 μg/m³ 时，此条件通过。

### YAML 中的选项

{% include conditions/threshold_value_options_yaml.md
   has_unit="true"
   unit_default="μg/m³"
   unit_example_entity="input_number.no_alert_level"
   unit_example_value="150"
   threshold_required="true" %}

{% include conditions/targets.md entity_type="nitrogen monoxide sensor" example="sensor.living_room_nitrogen_monoxide" %}

{% include conditions/behavior.md %}

## 须知

{% include conditions/unavailable_targets.md entities="sensors" %}
- 一氧化氮与二氧化氮（NO2）密切相关。关于 NO2 读数，请参阅[二氧化氮数值](/home-assistant/conditions/air_quality.is_no2_value/)。关于一氧化二氮，请参阅[一氧化二氮数值](/home-assistant/conditions/air_quality.is_n2o_value/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：在早高峰通勤期间保持车库封闭

如果你住在繁忙道路附近，高峰时段的尾气会迅速提高室外 NO 水平。此自动化在上午 7:30 触发，并检查室外 NO 读数。如果水平高于 100 μg/m³，车库通风会关闭，使废气留在室外。在交通较少的早晨，通风照常保持开启。

- **触发器**：时间
  - **在时间**：上午 `07:30:00`
- **条件**：一氧化氮数值
  - **目标**：室外 NO 传感器
  - **阈值类型**：高于 100 μg/m³
- **动作**：关闭遮盖
  - **目标**：车库通风

{% details "YAML example for closing the garage during the morning commute" %}

{% example %}
automation: |
  alias: "Seal garage during morning commute"
  triggers:
    - trigger: time
      at: "07:30:00"
  conditions:
    - condition: air_quality.is_no_value
      target:
        entity_id: sensor.outdoor_no
      options:
        threshold:
          type: above
          value:
            number: 100
            unit_of_measurement: "μg/m³"
  actions:
    - action: cover.close_cover
      target:
        entity_id: cover.garage_ventilation
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
