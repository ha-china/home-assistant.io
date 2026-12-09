---
title: "二氧化硫水平越过阈值"
trigger: air_quality.so2_crossed_threshold
domain: air_quality
description: "当一个或多个二氧化硫水平越过阈值时触发。"
related_triggers:
  - air_quality.so2_changed
---

**二氧化硫水平越过阈值**触发器（trigger）在一个或多个空气质量传感器的二氧化硫（SO2）读数越过特定水平时触发。二氧化硫是一种气味刺鼻的气体，由燃烧含硫化石燃料、火山活动以及某些工业过程产生。世界卫生组织（WHO）建议将 24 小时 SO2 暴露量保持在每立方米 40 微克以下，因为浓度升高会刺激呼吸系统并加重哮喘等疾病。

如果您住在工业区附近或火山活动活跃的地区，此触发器尤其有价值。让您的智能窗户在室外 SO2 越过安全限值的那一刻自动关闭，或者在手机上收到提醒，以便您知道在空气好转之前待在室内。您的家会实时应对不断变化的环境，把刺激性气体挡在门外。

{% include triggers/ui_header.md %}

{% include triggers/threshold_crossed_steps.md
   title="Sulphur dioxide level crossed threshold"
   sensor="sulphur dioxide sensor"
   areas="garden or balcony"
   unit_phrase_ui="a fixed level"
   has_unit="true"
   unit_label="concentration unit"
   unit_options="ppb or μg/m³" %}

### 用户界面中的选项

{% include triggers/threshold_crossed_options_ui.md
   unit_phrase_ui="a fixed level"
   has_unit="true"
   unit_label="concentration unit"
   unit_options_code="`ppb` or `μg/m³`" %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `air_quality.so2_crossed_threshold`。一个基本示例如下：

{% example %}
trigger: |
  trigger: air_quality.so2_crossed_threshold
  target:
    entity_id: sensor.outdoor_so2
  options:
    threshold:
      type: above
      value:
        number: 40
        unit_of_measurement: "μg/m³"
{% endexample %}

当室外 SO2 传感器读数升至 40 μg/m³ 以上时触发。

### YAML 中的选项

{% include triggers/threshold_crossed_options_yaml.md
   unit_phrase_yaml="literal number"
   has_unit="true"
   unit_label="concentration unit"
   unit_options_code="`ppb` or `μg/m³`"
   unit_default="μg/m³"
   unit_example_entity="input_number.so2_alert_level"
   unit_example_value="20" %}

{% include triggers/targets.md entity_type="sulphur dioxide sensor" example="sensor.living_room_sulphur_dioxide" %}

{% include triggers/behavior.md %}

## 良好须知

- 阈值类型决定方向。选择**高于**时，水平升至阈值以上时触发。选择**低于**时，水平降至阈值以下时触发。
- WHO 关于 24 小时 SO2 暴露的指导值为 40 μg/m³。如果您住在工业区附近或火山活动活跃的地区，以该值附近的阈值作为起点是不错的选择。
- 如果您想对水平的每一次变化都做出反应，可以将此触发器与[二氧化硫水平变化](/home-assistant/triggers/air_quality.so2_changed/)搭配使用。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：工业或火山 SO2 飙升时封闭房屋

如果您住在工厂下风向或火山地区，SO2 水平变化很快。此自动化会在室外 SO2 升至 40 μg/m³ 以上时立即关闭您的智能窗户，把那种刺鼻的刺激性气体挡在屋外，让您的家人呼吸顺畅。

- **触发器**：二氧化硫水平越过阈值
  - **目标**：室外 SO2 传感器
  - **阈值类型**：高于 40 μg/m³
  - **触发时机**：每次
- **动作**：关闭窗帘（窗户）

{% details "YAML example for closing windows on high SO2" %}

{% example %}
automation: |
  alias: "Close windows on high SO2"
  triggers:
    - trigger: air_quality.so2_crossed_threshold
      target:
        entity_id: sensor.outdoor_so2
      options:
        threshold:
          type: above
          value:
            number: 40
            unit_of_measurement: "μg/m³"
  actions:
    - action: cover.close_cover
      target:
        entity_id: cover.living_room_windows
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
