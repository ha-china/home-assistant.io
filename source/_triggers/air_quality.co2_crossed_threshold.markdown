---
title: "二氧化碳浓度超过阈值"
trigger: air_quality.co2_crossed_threshold
domain: air_quality
description: "当一个或多个二氧化碳浓度超过阈值时触发。"
related_triggers:
  - air_quality.co2_changed
---

**二氧化碳浓度超过阈值**（Carbon dioxide level crossed threshold）触发器在一个或多个空气质量传感器上的二氧化碳（CO2）读数超过特定数值时触发。CO2 会因呼吸、烹饪和取暖而在有人居住的房间中自然积聚。一旦浓度超过 1,000 ppm，房间会让人感到闷，注意力下降，此时就该通风换气了。

想象一下，当您睡觉时 CO2 浓度一旦超过 1,000 ppm，卧室的通风风扇就会自动开启，无需您动手就能保持空气清新。或者在聚会期间客厅变得闷热时，您的手机会收到一个温和的提醒，提示您开窗。这个触发器让您的家在污浊空气刚成为问题时就立即做出响应。

{% include triggers/ui_header.md %}

{% include triggers/threshold_crossed_steps.md
   title="Carbon dioxide level crossed threshold"
   sensor="carbon dioxide sensor"
   areas="bedroom or office"
   unit_phrase_ui="a fixed level in ppm" %}

### 界面中的选项

{% include triggers/threshold_crossed_options_ui.md
   unit_phrase_ui="a fixed level in ppm" %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `air_quality.co2_crossed_threshold`。一个基本示例如下：

{% example %}
trigger: |
  trigger: air_quality.co2_crossed_threshold
  target:
    entity_id: sensor.bedroom_co2
  options:
    threshold:
      type: above
      value:
        number: 1000
{% endexample %}

当卧室 CO2 传感器读数超过 1,000 ppm 时触发。

### YAML 中的选项

{% include triggers/threshold_crossed_options_yaml.md
   unit_phrase_yaml="literal value in ppm"
   example_value="1000" %}

{% include triggers/targets.md entity_type="carbon dioxide sensor" example="sensor.living_room_co2" %}

{% include triggers/behavior.md %}

## 良好须知

- 阈值类型决定方向。选择**高于**（Above）时，当浓度超过阈值时触发。选择**低于**（Below）时，当浓度低于阈值时触发。
- 室内 CO2 浓度通常在约 400 ppm（通风良好）到超过 1,000 ppm（房间闷热）之间。对于大多数通风自动化，800 到 1,000 ppm 左右的阈值效果较好。
- 如果您想对浓度的每次变化都做出反应，可以将此触发器与[二氧化碳浓度变化](/home-assistant/triggers/air_quality.co2_changed/)配合使用。
- 阈值单位为 ppm。以其他单位报告 CO2 的传感器永远不会匹配。如果您使用实体作为阈值，它也必须以 ppm 为单位报告。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：睡觉时保持卧室空气清新

闷热的空气会让人整夜难眠。这个自动化在 CO2 超过 1,000 ppm 时开启卧室通风风扇，让您醒来时神清气爽，而不是昏昏沉沉。

- **触发器**：二氧化碳浓度超过阈值
- **目标**：卧室 CO2 传感器
- **阈值类型**：高于 1000 ppm
- **触发时机**：每次
- **动作**：打开风扇

{% details "YAML example for CO2-based bedroom ventilation" %}

{% example %}
automation: |
  alias: "Ventilate bedroom on high CO2"
  triggers:
    - trigger: air_quality.co2_crossed_threshold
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

{% include triggers/stuck.md %}

{% include triggers/related.md %}
