---
title: "一氧化碳浓度变化"
trigger: air_quality.co_changed
domain: air_quality
description: "当一个或多个一氧化碳浓度发生变化时触发。"
related_triggers:
  - air_quality.co_crossed_threshold
---

**一氧化碳浓度变化**触发器（trigger）在一个或多个空气质量传感器的一氧化碳（CO）读数发生变化后触发。一氧化碳是一种无色无味的气体，由燃气、燃油、木材和木炭等燃料不完全燃烧产生。故障的锅炉、堵塞的烟囱，或停在相连车库中未熄火的汽车，都会在没有任何可见警示的情况下释放一氧化碳。室内一氧化碳浓度即使只有小幅上升也值得您关注，因为长时间暴露是危险的。

想象一下，当车库的一氧化碳传感器检测到变化时，您的手机立即收到警报，让您有时间在情况变得严重之前进行通风。使用此触发器来启动通风流程、发送安全通知，或记录浓度变化。使用阈值类型来筛选哪些变化对您的自动化（automation）有意义。

{% include triggers/ui_header.md %}

{% include triggers/threshold_changed_steps.md
   title="Carbon monoxide level changed"
   sensor="carbon monoxide sensor"
   areas="garage or living room"
   unit_phrase_ui="a fixed level"
   has_unit="true"
   unit_label="concentration unit"
   unit_options="ppb, ppm, mg/m³, or μg/m³" %}

### 用户界面中的选项

{% include triggers/threshold_changed_options_ui.md
   unit_phrase_ui="a fixed level"
   has_unit="true"
   unit_label="concentration unit"
   unit_options_code="`ppb`, `ppm`, `mg/m³`, or `μg/m³`" %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `air_quality.co_changed`。一个基本示例如下：

{% example %}
trigger: |
  trigger: air_quality.co_changed
  target:
    entity_id: sensor.living_room_co
  options:
    threshold:
      type: above
      value:
        number: 9
        unit_of_measurement: "ppm"
{% endexample %}

只要客厅一氧化碳传感器的读数变化为高于 9 ppm 的值，就会触发。若要在任何变化时触发，请使用 `type: any` 并省略 `value`。

### YAML 中的选项

{% include triggers/threshold_changed_options_yaml.md
   unit_phrase_yaml="literal number"
   has_unit="true"
   unit_label="concentration unit"
   unit_options_code="`ppb`, `ppm`, `mg/m³`, or `μg/m³`"
   unit_default="ppm"
   unit_example_entity="input_number.co_alert_level"
   unit_example_value="9" %}

{% include triggers/targets.md entity_type="carbon monoxide sensor" example="sensor.hallway_carbon_monoxide" %}

## 背景知识

- 一氧化碳由燃气灶、壁炉、锅炉以及停在相连车库中运转的车辆产生。一氧化碳浓度突然上升是一个安全问题。
- 阈值类型控制哪些变化会触发此触发器。使用**高于**或**低于**仅在新的浓度高于或低于某个值时触发，使用**在范围内**仅在浓度位于某个范围内时触发，使用**在范围外**仅在浓度位于某个范围之外时触发。使用**任何变化**则在每次变化时都触发。
- 若只想在一氧化碳沿某个方向越过特定浓度时做出反应，请改用[一氧化碳浓度越过阈值](/home-assistant/triggers/air_quality.co_crossed_threshold/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：车库一氧化碳升高时发出警报

也许有人让汽车怠速运转，或者工作间的取暖器出了问题。当车库中的一氧化碳浓度变化为高于 10 ppm 的值时，此自动化会向您的手机发送通知，让您知道该打开车库门或立即排查源头。

- **触发器**：一氧化碳浓度变化
  - **目标**：车库一氧化碳传感器
  - **阈值类型**：高于 10 ppm
- **动作**：发送通知消息
  - **目标**：My Device (`notify.my_device`)

{% details "YAML example for a garage CO alert" %}

{% example %}
automation: |
  alias: "Alert on garage CO change"
  triggers:
    - trigger: air_quality.co_changed
      target:
        entity_id: sensor.garage_co
      options:
        threshold:
          type: above
          value:
            number: 10
            unit_of_measurement: "ppm"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Carbon monoxide change"
        message: "CO level in the garage is above 10 ppm. Check ventilation."
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
