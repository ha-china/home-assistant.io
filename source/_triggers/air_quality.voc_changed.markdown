---
title: "挥发性有机化合物浓度变化"
trigger: air_quality.voc_changed
domain: air_quality
description: "当一个或多个挥发性有机化合物浓度发生变化时触发。"
related_triggers:
  - air_quality.voc_crossed_threshold
---

**挥发性有机化合物浓度变化**（Volatile organic compounds level changed）触发器在一个或多个空气质量传感器的 <abbr title="volatile organic compounds">VOC</abbr> 读数发生变化后触发。挥发性有机化合物是由油漆、清洁产品、粘合剂、新家具、烹饪以及许多建筑材料释放的气体。那种"新家具的气味"或刚打扫过的浴室里刺鼻的味道？那就是 VOC。浓度升高会影响室内空气质量和舒适度，长期接触还会危害健康。

想象一下，当你刚粉刷过的房间里烟雾积聚时，排气扇自动开启，净化空气，让你无需反复查看。使用此触发器来加强通风、打开空气净化器，或记录空气质量变化。使用阈值类型来筛选哪些变化对你的自动化有意义。

{% include triggers/ui_header.md %}

{% include triggers/threshold_changed_steps.md
   title="Volatile organic compounds level changed"
   sensor="VOC sensor"
   areas="kitchen or workshop"
   unit_phrase_ui="a fixed level"
   has_unit="true"
   unit_label="concentration unit"
   unit_options="μg/m³ or mg/m³" %}

### 界面中的选项

{% include triggers/threshold_changed_options_ui.md
   unit_phrase_ui="a fixed level"
   has_unit="true"
   unit_label="concentration unit"
   unit_options_code="`μg/m³` or `mg/m³`" %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `air_quality.voc_changed`。一个基本示例如下：

{% example %}
trigger: |
  trigger: air_quality.voc_changed
  target:
    entity_id: sensor.kitchen_voc
  options:
    threshold:
      type: above
      value:
        number: 50
        unit_of_measurement: "μg/m³"
{% endexample %}

只要厨房 VOC 传感器的读数变化为高于 50 μg/m³ 的值，就会触发。若要在任何变化时触发，请使用 `type: any` 并省略 `value`。

### YAML 中的选项

{% include triggers/threshold_changed_options_yaml.md
   unit_phrase_yaml="literal number"
   has_unit="true"
   unit_label="concentration unit"
   unit_options_code="`μg/m³` or `mg/m³`"
   unit_default="μg/m³"
   unit_example_entity="input_number.voc_alert_level"
   unit_example_value="500" %}

{% include triggers/targets.md entity_type="volatile organic compounds sensor" example="sensor.living_room_voc" %}

## 须知

- VOC 传感器在厨房、浴室以及新装修的房间中尤其有用，因为这些地方常有气体释放。
- 阈值类型控制哪些变化会触发触发器。使用**高于**或**低于**仅在新浓度高于或低于某个值时触发，使用**在范围内**仅在浓度位于某个范围内时触发，使用**在范围外**仅在浓度位于某个范围外时触发。使用**任何变化**则在每次变化时都触发。
- 若只想在 VOC 浓度朝某个方向越过特定浓度时作出反应，请改用 [挥发性有机化合物浓度越过阈值](/home-assistant/triggers/air_quality.voc_crossed_threshold/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：粉刷后通风

刚粉刷过的房间起初闻起来很"新鲜"，但那些烟雾是你不想吸入数小时的 VOC。此自动化在 VOC 浓度变化为高于 100 μg/m³ 的值时打开排气扇，帮助更快驱散烟雾，让房间更早恢复宜人。

- **触发器**：挥发性有机化合物浓度变化
  - **目标**：工作间 VOC 传感器
  - **阈值类型**：高于 100 μg/m³
- **动作**：打开风扇

{% details "YAML example for VOC-driven ventilation" %}

{% example %}
automation: |
  alias: "Ventilate on VOC change"
  triggers:
    - trigger: air_quality.voc_changed
      target:
        entity_id: sensor.workshop_voc
      options:
        threshold:
          type: above
          value:
            number: 100
            unit_of_measurement: "μg/m³"
  actions:
    - action: fan.turn_on
      target:
        entity_id: fan.workshop_exhaust
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
