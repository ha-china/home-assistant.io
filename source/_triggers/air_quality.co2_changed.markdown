---
title: "二氧化碳浓度变化"
trigger: air_quality.co2_changed
domain: air_quality
description: "当一个或多个二氧化碳浓度发生变化时触发。"
related_triggers:
  - air_quality.co2_crossed_threshold
---

**二氧化碳浓度变化**（Carbon dioxide level changed）触发器在一个或多个空气质量传感器的二氧化碳（CO2）读数发生变化后触发。二氧化碳会在有人的房间中因呼吸、烹饪和取暖而自然积聚。夜间关着门的卧室或午餐后挤满人的会议室，都是 CO2 在无人察觉的情况下悄然升高的典型场所。CO2 升高是空间需要新鲜空气的最明显信号之一。

想象一下，你的卧室通风扇在深夜自动启动，因为睡觉时 CO2 升高了，这样你醒来时神清气爽，而不是昏昏沉沉。使用此触发器可以实现通风自动化、记录室内空气质量趋势，或在 CO2 升高时提醒家人开窗。使用阈值类型可以筛选哪些变化对你的自动化有意义。

{% include triggers/ui_header.md %}

{% include triggers/threshold_changed_steps.md
   title="Carbon dioxide level changed"
   sensor="carbon dioxide sensor"
   areas="bedroom or office"
   unit_phrase_ui="a fixed level in ppm" %}

### 用户界面中的选项

{% include triggers/threshold_changed_options_ui.md
   unit_phrase_ui="a fixed level in ppm" %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `air_quality.co2_changed`。一个基本示例如下：

{% example %}
trigger: |
  trigger: air_quality.co2_changed
  target:
    entity_id: sensor.bedroom_co2
  options:
    threshold:
      type: above
      value:
        number: 1000
{% endexample %}

只要卧室 CO2 传感器的读数变化为高于 1000 ppm 的值，就会触发。若要在任何变化时触发，请使用 `type: any` 并省略 `value`。

### YAML 中的选项

{% include triggers/threshold_changed_options_yaml.md
   unit_phrase_yaml="literal value in ppm" %}

{% include triggers/targets.md entity_type="carbon dioxide sensor" example="sensor.living_room_co2" %}

## 须知

- 室内 CO2 浓度通常在约 400 ppm（通风良好）到超过 1,000 ppm（闷热的房间）之间。对于大多数通风自动化，800 到 1,000 ppm 左右的阈值效果较好。
- 阈值类型控制哪些变化会触发触发器。使用 **Above**（高于）或 **Below**（低于）仅在新浓度高于或低于某个值时触发，使用 **In range**（在范围内）仅在浓度位于某个范围内时触发，使用 **Outside range**（在范围外）仅在浓度位于某个范围外时触发。使用 **Any change**（任何变化）则在每次变化时触发。
- 阈值单位为 ppm。以其他单位报告 CO2 的传感器永远不会匹配。如果你使用实体（entity）作为阈值，它也必须以 ppm 为单位。
- 若只想在 CO2 沿某个方向越过特定浓度时作出反应，请改用 [二氧化碳浓度越过阈值](/home-assistant/triggers/air_quality.co2_crossed_threshold/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：卧室 CO2 升高时通风

在关闭的卧室中睡觉会让 CO2 在夜间积聚，让你早晨昏昏沉沉。此自动化会在 CO2 浓度变化为高于 1000 ppm 的值时打开卧室通风扇，保持空气清新，让你醒来时精神饱满。

- **触发器**：二氧化碳浓度变化
- **目标**：卧室 CO2 传感器
- **阈值类型**：高于 1000 ppm
- **动作**：打开风扇

{% details "YAML example for CO2-based bedroom ventilation" %}

{% example %}
automation: |
  alias: "Ventilate bedroom on CO2 change"
  triggers:
    - trigger: air_quality.co2_changed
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
