---
title: "挥发性有机化合物浓度超过阈值"
trigger: air_quality.voc_crossed_threshold
domain: air_quality
description: "当一个或多个挥发性有机化合物浓度超过阈值时触发。"
related_triggers:
  - air_quality.voc_changed
---

**挥发性有机化合物浓度超过阈值**（Volatile organic compounds level crossed threshold）触发器在一个或多个空气质量传感器上的 <abbr title="volatile organic compounds">VOC</abbr> 读数超过特定浓度时触发。VOC 是由油漆、清洁产品、新家具、粘合剂以及许多日常家居用品释放的看不见的气体。当 VOC 浓度升高到舒适限度以上时，你可能会感到头痛、眼睛不适，或总觉得空气"不太对劲"。

使用此触发器，一旦 VOC 读数超过你设定的限值，通风设备就会自动启动，无论是拖地还是刷墙引起的浓度飙升都能应对。你还会立即在手机上收到通知，因此你确切地知道什么时候该到户外呼吸新鲜空气。你的家会在后台自动照顾室内空气质量，你无需自己反复查看传感器。

{% include triggers/ui_header.md %}

{% include triggers/threshold_crossed_steps.md
   title="挥发性有机化合物浓度超过阈值"
   sensor="VOC 传感器"
   areas="办公室或卧室"
   unit_phrase_ui="固定浓度"
   has_unit="true"
   unit_label="浓度单位"
   unit_options="μg/m³ 或 mg/m³" %}

### 界面中的选项

{% include triggers/threshold_crossed_options_ui.md
   unit_phrase_ui="固定浓度"
   has_unit="true"
   unit_label="浓度单位"
   unit_options_code="`μg/m³` 或 `mg/m³`" %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `air_quality.voc_crossed_threshold`。一个基本示例如下：

{% example %}
trigger: |
  trigger: air_quality.voc_crossed_threshold
  target:
    entity_id: sensor.office_voc
  options:
    threshold:
      type: above
      value:
        number: 300
        unit_of_measurement: "μg/m³"
{% endexample %}

当办公室 VOC 传感器读数升至 300 μg/m³ 以上时触发。

### YAML 中的选项

{% include triggers/threshold_crossed_options_yaml.md
   unit_phrase_yaml="字面数字"
   has_unit="true"
   unit_label="浓度单位"
   unit_options_code="`μg/m³` 或 `mg/m³`"
   unit_default="μg/m³"
   unit_example_entity="input_number.voc_alert_level"
   unit_example_value="500" %}

{% include triggers/targets.md entity_type="挥发性有机化合物传感器" example="sensor.living_room_voc" %}

{% include triggers/behavior.md %}

## 了解更多

- 阈值类型决定触发方向。选择**高于**时，浓度升到阈值以上时触发；选择**低于**时，浓度降到阈值以下时触发。
- VOC 读数在清洁、刷漆或烹饪后常常会飙升。设置一个与正常基线相符的阈值，有助于避免日常活动中的误报。
- 如果你想对浓度的每一次变化都做出反应，可以将此触发器与[挥发性有机化合物浓度变化](/home-assistant/triggers/air_quality.voc_changed/)配合使用。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：在长时间工作期间保持家庭办公室舒适

在密闭房间里长时间专注工作，会让家具、地毯和电子设备释放的 VOC 逐渐积累。此自动化在 VOC 读数升至 300 μg/m³ 以上时打开办公室通风，保持空气清新，让你保持专注、远离头痛。

- **触发器**：挥发性有机化合物浓度超过阈值
  - **目标**：办公室 VOC 传感器
  - **阈值类型**：高于 300 μg/m³
  - **触发时机**：每次
- **动作**：打开风扇（办公室通风）

{% details "基于 VOC 的办公室通风 YAML 示例" %}

{% example %}
automation: |
  alias: "Office ventilation on high VOC"
  triggers:
    - trigger: air_quality.voc_crossed_threshold
      target:
        entity_id: sensor.office_voc
      options:
        threshold:
          type: above
          value:
            number: 300
            unit_of_measurement: "μg/m³"
  actions:
    - action: fan.turn_on
      target:
        entity_id: fan.office_ventilation
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
