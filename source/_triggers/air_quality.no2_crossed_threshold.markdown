---
title: "二氧化氮水平越过阈值"
trigger: air_quality.no2_crossed_threshold
domain: air_quality
description: "当一个或多个二氧化氮水平越过阈值时触发。"
related_triggers:
  - air_quality.no2_changed
---

**二氧化氮水平越过阈值**触发器（trigger）在一个或多个空气质量传感器的二氧化氮（NO2）读数越过特定水平时触发。二氧化氮是一种带有刺激性气味的红棕色气体，主要来源于车辆交通和燃气设备。高浓度的 NO2 会刺激呼吸道并加重哮喘等呼吸系统疾病，因此世界卫生组织（WHO）建议将短期暴露量保持在每立方米 25 微克以下。

如果你住在繁忙的道路附近，这个触发器会带来很大改变。当路边的 NO2 超过你设定的限值时，让通风系统自动关闭新风进气口，把交通污染挡在屋外。或者在高峰时段在手机上收到提醒，让你知道在水平下降之前让孩子待在室内。你的家会替你监测空气，并在条件变化的瞬间做出反应。

{% include triggers/ui_header.md %}

{% include triggers/threshold_crossed_steps.md
   title="Nitrogen dioxide level crossed threshold"
   sensor="nitrogen dioxide sensor"
   areas="kitchen or street-facing room"
   unit_phrase_ui="a fixed level"
   has_unit="true"
   unit_label="concentration unit"
   unit_options="ppb, ppm, or μg/m³" %}

### 用户界面中的选项

{% include triggers/threshold_crossed_options_ui.md
   unit_phrase_ui="a fixed level"
   has_unit="true"
   unit_label="concentration unit"
   unit_options_code="`ppb`, `ppm`, or `μg/m³`" %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `air_quality.no2_crossed_threshold`。一个基本示例如下：

{% example %}
trigger: |
  trigger: air_quality.no2_crossed_threshold
  target:
    entity_id: sensor.street_side_no2
  options:
    threshold:
      type: above
      value:
        number: 40
        unit_of_measurement: "μg/m³"
{% endexample %}

当路边 NO2 传感器读数升至 40 μg/m³ 以上时触发。

### YAML 中的选项

{% include triggers/threshold_crossed_options_yaml.md
   unit_phrase_yaml="literal number"
   has_unit="true"
   unit_label="concentration unit"
   unit_options_code="`ppb`, `ppm`, or `μg/m³`"
   unit_default="μg/m³"
   unit_example_entity="input_number.no2_alert_level"
   unit_example_value="25" %}

{% include triggers/targets.md entity_type="nitrogen dioxide sensor" example="sensor.living_room_nitrogen_dioxide" %}

{% include triggers/behavior.md %}

## 须知

- 阈值类型决定了方向。选择**高于**时，当水平升至阈值以上时触发。选择**低于**时，当水平降至阈值以下时触发。
- WHO 关于短期 NO2 暴露的指导值为 25 μg/m³。如果你住在繁忙的道路附近，将阈值设在该范围内有助于保护室内空气质量。
- 如果你想对水平的每一次变化都做出反应，可以将此触发器与[二氧化氮水平变化](/home-assistant/triggers/air_quality.no2_changed/)配合使用。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：高峰时段阻挡交通污染

住在繁忙道路附近意味着每个高峰时段 NO2 都会飙升。这条自动化会在你的路边传感器升至 40 μg/m³ 以上的那一刻关闭通风系统的新风进气口，在你享受晚间时光的同时把汽车尾气挡在屋外。

- **触发器**：二氧化氮水平越过阈值
  - **目标**：路边 NO2 传感器
  - **阈值类型**：高于 40 μg/m³
  - **触发时机**：每次
- **动作**：关闭卷帘（新风进气口）

{% details "YAML example for closing intake on high NO2" %}

{% example %}
automation: |
  alias: "Close intake on high NO2"
  triggers:
    - trigger: air_quality.no2_crossed_threshold
      target:
        entity_id: sensor.street_side_no2
      options:
        threshold:
          type: above
          value:
            number: 40
            unit_of_measurement: "μg/m³"
  actions:
    - action: cover.close_cover
      target:
        entity_id: cover.fresh_air_intake
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
