---
title: "一氧化氮浓度超过阈值"
trigger: air_quality.no_crossed_threshold
domain: air_quality
description: "当一个或多个一氧化氮浓度超过阈值时触发。"
related_triggers:
  - air_quality.no_changed
---

**一氧化氮浓度超过阈值**（Nitrogen monoxide level crossed threshold）触发器在一个或多个空气质量传感器上的一氧化氮（NO）读数超过特定水平时触发。一氧化氮由内燃机、燃气灶和工业过程产生。在氧气存在的情况下，它会迅速转化为一氧化氮（NO2），这意味着 NO 读数上升往往是更广泛空气质量问题的早期预警。

想象一下寒冷的早晨在车库里启动汽车后的情景。此触发器让您可以在 NO 一超过安全限值时就打开排气扇，在燃烧废气飘散到房屋其他区域之前将其清除。您还会在手机上收到通知，让您知道通风系统正在运行，即使在使用发动机或燃气设备时，也能让您确信室内空气保持健康。

{% include triggers/ui_header.md %}

{% include triggers/threshold_crossed_steps.md
   title="一氧化氮浓度超过阈值"
   sensor="一氧化氮传感器"
   areas="车库或厨房"
   unit_phrase_ui="固定水平"
   has_unit="true"
   unit_label="浓度单位"
   unit_options="ppb 或 μg/m³" %}

### 用户界面中的选项

{% include triggers/threshold_crossed_options_ui.md
   unit_phrase_ui="固定水平"
   has_unit="true"
   unit_label="浓度单位"
   unit_options_code="`ppb` 或 `μg/m³`" %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `air_quality.no_crossed_threshold`。一个基本示例如下：

{% example %}
trigger: |
  trigger: air_quality.no_crossed_threshold
  target:
    entity_id: sensor.garage_no
  options:
    threshold:
      type: above
      value:
        number: 50
        unit_of_measurement: "ppb"
{% endexample %}

当车库 NO 传感器读数升至 50 ppb 以上时触发。

### YAML 中的选项

{% include triggers/threshold_crossed_options_yaml.md
   unit_phrase_yaml="字面数字"
   has_unit="true"
   unit_label="浓度单位"
   unit_options_code="`ppb` 或 `μg/m³`"
   unit_default="ppb"
   unit_example_entity="input_number.no_alert_level"
   unit_example_value="40" %}

{% include triggers/targets.md entity_type="一氧化氮传感器" example="sensor.living_room_nitrogen_monoxide" %}

{% include triggers/behavior.md %}

## 了解更多

- 阈值类型决定触发方向。选择**高于**时，当水平升至阈值以上时触发。选择**低于**时，当水平降至阈值以下时触发。
- 一氧化氮在氧气存在的情况下会迅速转化为一氧化氮（NO2）。同时监测这两种污染物可以更全面地了解与燃烧相关的空气质量。
- 如果您想对浓度的每一次变化都做出反应，可以将此触发器与[一氧化氮浓度变化](/home-assistant/triggers/air_quality.no_changed/)配合使用。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：启动汽车后清理车库

冷启动会产生大量燃烧废气，滞留在封闭的车库中。此自动化在 NO 升至 50 ppb 以上的瞬间打开排气扇，在废气通过连通门渗入房屋之前将其排出。

- **触发器**：一氧化氮浓度超过阈值
  - **目标**：车库 NO 传感器
  - **阈值类型**：高于 50 ppb
  - **触发时机**：每次
- **动作**：打开风扇（车库排气）

{% details "车库 NO 通风的 YAML 示例" %}

{% example %}
automation: |
  alias: "Garage exhaust on high NO"
  triggers:
    - trigger: air_quality.no_crossed_threshold
      target:
        entity_id: sensor.garage_no
      options:
        threshold:
          type: above
          value:
            number: 50
            unit_of_measurement: "ppb"
  actions:
    - action: fan.turn_on
      target:
        entity_id: fan.garage_exhaust
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
