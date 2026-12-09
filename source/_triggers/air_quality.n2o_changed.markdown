---
title: "一氧化二氮水平变化"
trigger: air_quality.n2o_changed
domain: air_quality
description: "当一个或多个一氧化二氮水平发生变化时触发。"
related_triggers:
  - air_quality.n2o_crossed_threshold
---

**一氧化二氮水平变化**（Nitrous oxide level changed）触发器在一个或多个空气质量传感器上的一氧化二氮（N2O）读数发生变化后触发。一氧化二氮是一种强效温室气体，由农业活动、工业过程和化石燃料燃烧产生。虽然与其他污染物相比，家庭中较少监测它，但专用传感器会在温室、农业作业附近的工坊以及实验室或医疗环境中对其进行跟踪。

想象一下，在施肥后 N2O 升高时，温室的通风扇自动启动，无需您额外跑一趟室外就能保持种植环境的健康。使用此触发器来记录环境数据、启动通风，或在您的 N2O 传感器报告变化时发送警报。使用阈值类型来筛选哪些变化对您的自动化有意义。

{% include triggers/ui_header.md %}

{% include triggers/threshold_changed_steps.md
   title="Nitrous oxide level changed"
   sensor="nitrous oxide sensor"
   areas="greenhouse or workshop"
   unit_phrase_ui="a fixed level in μg/m³" %}

### 用户界面中的选项

{% include triggers/threshold_changed_options_ui.md
   unit_phrase_ui="a fixed level in μg/m³" %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `air_quality.n2o_changed`。一个基本示例如下：

{% example %}
trigger: |
  trigger: air_quality.n2o_changed
  target:
    entity_id: sensor.greenhouse_n2o
  options:
    threshold:
      type: above
      value:
        number: 900
{% endexample %}

只要温室 N2O 传感器的读数变化为高于 900 μg/m³ 的值，就会触发。若要在任何变化时触发，请使用 `type: any` 并省略 `value`。

### YAML 中的选项

{% include triggers/threshold_changed_options_yaml.md
   unit_phrase_yaml="literal value in μg/m³" %}

{% include triggers/targets.md entity_type="nitrous oxide sensor" example="sensor.living_room_nitrous_oxide" %}

## 谨记

- 一氧化二氮是一种强效温室气体，其增温潜势约为二氧化碳的 300 倍。监测它对环境追踪很有价值。
- 阈值类型控制哪些变化会触发触发器。使用**高于**或**低于**仅在新的水平高于或低于某个值时触发，使用**在范围内**仅在水平位于某个范围内时触发，使用**在范围外**仅在水平位于某个范围之外时触发。使用**任何变化**则在每次变化时都触发。
- 若只想在 N2O 朝某个方向越过特定浓度时做出反应，请改用[一氧化二氮水平越过阈值](/home-assistant/triggers/air_quality.n2o_crossed_threshold/)。
- 阈值单位为 μg/m³。以其他单位报告 N2O 的传感器永远不会匹配。如果您使用实体作为阈值，它也必须以 μg/m³ 报告。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：N2O 变化时为温室通风

施肥后，温室中的 N2O 水平往往会攀升。此自动化在 N2O 水平变化为高于 900 μg/m³ 的值时打开通风扇，无需您额外跑一趟室外检查，就能为您的植物保持健康的种植环境。

- **触发器**：一氧化二氮水平变化
  - **目标**：温室 N2O 传感器
  - **阈值类型**：高于 900 μg/m³
- **动作**：打开风扇

{% details "YAML example for N2O greenhouse ventilation" %}

{% example %}
automation: |
  alias: "Ventilate greenhouse on N2O change"
  triggers:
    - trigger: air_quality.n2o_changed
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

{% include triggers/stuck.md %}

{% include triggers/related.md %}
