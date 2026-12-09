---
title: "二氧化氮水平变化"
trigger: air_quality.no2_changed
domain: air_quality
description: "当一个或多个二氧化氮水平发生变化时触发。"
related_triggers:
  - air_quality.no2_crossed_threshold
---

**二氧化氮水平变化**触发器在一个或多个空气质量传感器的二氧化氮（NO2）读数发生变化后触发。二氧化氮是一种带有刺激性气味的红棕色气体，主要由交通、发电厂和燃气灶产生。它会刺激呼吸道，并导致烟雾和酸雨。在室内，燃气灶往往是最大的来源。每次你点燃灶具时，厨房里的 NO2 水平都会升高。

想象一下，当你开始做饭时，抽油烟机自动开启，在燃烧副产物扩散到整个房屋之前将其清除。使用此触发器来启动通风、关闭面向繁忙道路的窗户，或发送健康提醒。使用阈值类型来筛选哪些变化对你的自动化有意义。

{% include triggers/ui_header.md %}

{% include triggers/threshold_changed_steps.md
   title="Nitrogen dioxide level changed"
   sensor="nitrogen dioxide sensor"
   areas="kitchen or street-facing room"
   unit_phrase_ui="a fixed level"
   has_unit="true"
   unit_label="concentration unit"
   unit_options="ppb, ppm, or μg/m³" %}

### 用户界面中的选项

{% include triggers/threshold_changed_options_ui.md
   unit_phrase_ui="a fixed level"
   has_unit="true"
   unit_label="concentration unit"
   unit_options_code="`ppb`, `ppm`, or `μg/m³`" %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `air_quality.no2_changed`。一个基本示例如下：

{% example %}
trigger: |
  trigger: air_quality.no2_changed
  target:
    entity_id: sensor.street_side_no2
  options:
    threshold:
      type: above
      value:
        number: 10
        unit_of_measurement: "ppb"
{% endexample %}

只要临街一侧的 NO2 传感器读数变化为高于 10 ppb 的值，就会触发。若要在任何变化时触发，请使用 `type: any` 并省略 `value`。

### YAML 中的选项

{% include triggers/threshold_changed_options_yaml.md
   unit_phrase_yaml="literal number"
   has_unit="true"
   unit_label="concentration unit"
   unit_options_code="`ppb`, `ppm`, or `μg/m³`"
   unit_default="ppb"
   unit_example_entity="input_number.no2_alert_level"
   unit_example_value="50" %}

{% include triggers/targets.md entity_type="nitrogen dioxide sensor" example="sensor.living_room_nitrogen_dioxide" %}

## 背景知识

- 室内的燃气灶和取暖器是家中 NO2 的常见来源。将厨房 NO2 传感器与此触发器结合使用，可以帮助你自动化抽油烟机通风。
- 阈值类型控制哪些变化会触发该触发器。使用 **Above**（高于）或 **Below**（低于）仅在新水平高于或低于某个值时触发，使用 **In range**（在范围内）仅在其处于某个范围内时触发，使用 **Outside range**（在范围外）仅在其超出某个范围时触发。使用 **Any change**（任何变化）则在每次变化时都触发。
- 若只想在 NO2 朝某个方向越过特定浓度时作出反应，请改用 [二氧化氮水平越过阈值](/home-assistant/triggers/air_quality.no2_crossed_threshold/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：做饭产生 NO2 时打开抽油烟机

每次你点燃燃气灶时，厨房里的 NO2 水平都会升高。此自动化会在厨房 NO2 水平变化为高于 15 ppb 的值时立即打开抽油烟机，在燃烧副产物扩散到整个房屋之前将其清除。

- **触发器**：二氧化氮水平变化
  - **目标**：厨房 NO2 传感器
  - **阈值类型**：高于 15 ppb
- **动作**：打开开关

{% details "YAML example for NO2-driven range hood" %}

{% example %}
automation: |
  alias: "Range hood on NO2 change"
  triggers:
    - trigger: air_quality.no2_changed
      target:
        entity_id: sensor.kitchen_no2
      options:
        threshold:
          type: above
          value:
            number: 15
            unit_of_measurement: "ppb"
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.range_hood
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
