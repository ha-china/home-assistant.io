---
title: "挥发性有机化合物比率越过阈值"
trigger: air_quality.voc_ratio_crossed_threshold
domain: air_quality
description: "当一个或多个挥发性有机化合物比率越过阈值时触发。"
related_triggers:
  - air_quality.voc_ratio_changed
---

当一台或多台空气质量传感器上的挥发性有机化合物（volatile organic compounds，简称 <abbr title="volatile organic compounds">VOC</abbr>）比率读数越过特定水平时，**挥发性有机化合物比率越过阈值**触发器就会触发。VOC 浓度测量的是空气中 VOC 的质量（单位为 μg/m³），而 VOC 比率测量的是它们在空气中所占的份额，单位为十亿分之一（ppb）或百万分之一（ppm）。

想象一下，当烹饪油烟使 VOC 比率超过正常基线时，厨房排风扇立即启动，在异味扩散到整个房子之前净化空气。或者，当清洁用品导致比率飙升时，你的手机收到提醒，让你知道该开窗了。此触发器对空气质量的相对变化做出反应，非常适合捕捉突然的变化，即使不同传感器的绝对读数各不相同。

{% include triggers/ui_header.md %}

{% include triggers/threshold_crossed_steps.md
   title="Volatile organic compounds ratio crossed threshold"
   sensor="VOC ratio sensor"
   areas="kitchen or living room"
   unit_phrase_ui="a fixed level"
   has_unit="true"
   unit_label="ratio unit"
   unit_options="ppb or ppm" %}

### 用户界面中的选项

{% include triggers/threshold_crossed_options_ui.md
   unit_phrase_ui="a fixed level"
   has_unit="true"
   unit_label="ratio unit"
   unit_options_code="`ppb` or `ppm`" %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `air_quality.voc_ratio_crossed_threshold`。一个基本示例如下：

{% example %}
trigger: |
  trigger: air_quality.voc_ratio_crossed_threshold
  target:
    entity_id: sensor.kitchen_voc_ratio
  options:
    threshold:
      type: above
      value:
        number: 150
        unit_of_measurement: "ppb"
{% endexample %}

当厨房 VOC 比率传感器的读数升至 150 ppb 以上时，此触发器会触发。

### YAML 中的选项

{% include triggers/threshold_crossed_options_yaml.md
   unit_phrase_yaml="literal number"
   has_unit="true"
   unit_label="ratio unit"
   unit_options_code="`ppb` or `ppm`"
   unit_default="ppb"
   unit_example_entity="input_number.voc_ratio_alert_level"
   unit_example_value="60"
   entity_unit_note="When using the `entity` key, Home Assistant converts the value from the entity's unit: `ppb`, `ppm`, or `%`. An entity without a unit is read as a plain ratio, so 150 ppb is `0.00000015`." %}

{% include triggers/targets.md entity_type="volatile organic compounds ratio sensor" example="sensor.living_room_voc_ratio" %}

{% include triggers/behavior.md %}

## 背景知识

- 阈值类型决定了方向。选择**高于**时，当比率升至阈值以上时触发器触发。选择**低于**时，当比率降至阈值以下时触发。
- VOC 比率不同于绝对 VOC 浓度。请查阅传感器文档，了解它使用的量程或基线。
- 如果你想对比率的每一次变化都做出反应，可以将此触发器与[挥发性有机化合物比率变化](/home-assistant/triggers/air_quality.voc_ratio_changed/)配合使用。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：在油烟扩散前将其清除

煎炸和烧烤会产生大量油烟，迅速充满厨房。此自动化会在 VOC 比率升至 150 ppb 以上的那一刻打开排风扇，在烹饪异味飘散到屋内其他区域之前将其排出。

- **触发器**：挥发性有机化合物比率越过阈值
  - **目标**：厨房 VOC 比率传感器
  - **阈值类型**：高于 150 ppb
  - **触发时机**：每次
- **动作**：打开风扇（厨房排风扇）

{% details "YAML example for VOC ratio kitchen extractor" %}

{% example %}
automation: |
  alias: "Kitchen extractor on VOC ratio spike"
  triggers:
    - trigger: air_quality.voc_ratio_crossed_threshold
      target:
        entity_id: sensor.kitchen_voc_ratio
      options:
        threshold:
          type: above
          value:
            number: 150
            unit_of_measurement: "ppb"
  actions:
    - action: fan.turn_on
      target:
        entity_id: fan.kitchen_extractor
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
