---
title: "挥发性有机化合物比率变化"
trigger: air_quality.voc_ratio_changed
domain: air_quality
description: "当一个或多个挥发性有机化合物比率发生变化时触发。"
related_triggers:
  - air_quality.voc_ratio_crossed_threshold
---

**挥发性有机化合物比率变化**（Volatile organic compounds ratio changed）触发器在一个或多个空气质量传感器上的 <abbr title="volatile organic compounds">VOC</abbr> 比率读数发生变化后触发。有些传感器以比率形式报告 VOC：即它们在空气中所占的份额，单位为十亿分比（ppb）或百万分比（ppm），而不是以 μg/m³ 为单位的质量。比率上升意味着空气质量正在变差。它特别适合用于长期跟踪新家具、新刷的油漆或清洁产品的挥发物释放。

想象一下，当你打扫完客厅后，空气质量一开始下降你就立即收到通知，这样你就知道该开窗通风了。使用此触发器可以实现通风自动化、发送警报或记录趋势。使用阈值类型来筛选哪些变化对你的自动化有意义。

{% include triggers/ui_header.md %}

{% include triggers/threshold_changed_steps.md
   title="Volatile organic compounds ratio changed"
   sensor="VOC ratio sensor"
   areas="living room or bedroom"
   unit_phrase_ui="a fixed level"
   has_unit="true"
   unit_label="ratio unit"
   unit_options="ppb or ppm" %}

### 用户界面中的选项

{% include triggers/threshold_changed_options_ui.md
   unit_phrase_ui="a fixed level"
   has_unit="true"
   unit_label="ratio unit"
   unit_options_code="`ppb` or `ppm`" %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `air_quality.voc_ratio_changed`。一个基本示例如下：

{% example %}
trigger: |
  trigger: air_quality.voc_ratio_changed
  target:
    entity_id: sensor.living_room_voc_ratio
  options:
    threshold:
      type: above
      value:
        number: 150
        unit_of_measurement: "ppb"
{% endexample %}

每当客厅的 VOC 比率变为高于 150 ppb 的值时，就会触发。若要在任何变化时触发，请使用 `type: any` 并省略 `value`。

### YAML 中的选项

{% include triggers/threshold_changed_options_yaml.md
   unit_phrase_yaml="literal number"
   has_unit="true"
   unit_label="ratio unit"
   unit_options_code="`ppb` or `ppm`"
   unit_default="ppb"
   unit_example_entity="input_number.voc_ratio_alert_level"
   unit_example_value="60"
   entity_unit_note="When using the `entity` key, Home Assistant converts the value from the entity's unit: `ppb`, `ppm`, or `%`. An entity without a unit is read as a plain ratio, so 150 ppb is `0.00000015`." %}

{% include triggers/targets.md entity_type="volatile organic compounds ratio sensor" example="sensor.living_room_voc_ratio" %}

## 了解更多

- VOC 比率提供的是相对读数。比率上升意味着空气质量相对于传感器的基线正在恶化。
- 阈值类型控制哪些变化会触发触发器。使用 **Above**（高于）或 **Below**（低于）仅在新比率高于或低于某个值时触发，使用 **In range**（在范围内）仅在其位于某个范围内时触发，使用 **Outside range**（在范围外）仅在其位于某个范围外时触发。使用 **Any change**（任何变化）则在每次变化时触发。
- 若只想在 VOC 比率朝某个方向越过特定值时作出反应，请改用 [挥发性有机化合物比率越过阈值](/home-assistant/triggers/air_quality.voc_ratio_crossed_threshold/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：客厅空气质量变化时发出警报

也许有人刚喷了清洁剂，或者新沙发正在释放挥发物。当客厅的 VOC 比率变为高于 150 ppb 的值时，此自动化会发送通知，这样你就知道该查明原因并打开窗户了。

- **触发器**：挥发性有机化合物比率变化
  - **目标**：客厅 VOC 比率传感器
  - **阈值类型**：高于 150 ppb
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "YAML example for VOC ratio alert" %}

{% example %}
automation: |
  alias: "Alert on VOC ratio change"
  triggers:
    - trigger: air_quality.voc_ratio_changed
      target:
        entity_id: sensor.living_room_voc_ratio
      options:
        threshold:
          type: above
          value:
            number: 150
            unit_of_measurement: "ppb"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "VOC ratio changed"
        message: "The VOC ratio in the living room is above 150 ppb. Check ventilation."
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
