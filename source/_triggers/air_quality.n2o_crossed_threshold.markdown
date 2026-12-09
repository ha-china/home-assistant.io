---
title: "一氧化二氮水平超过阈值"
trigger: air_quality.n2o_crossed_threshold
domain: air_quality
description: "当一个或多个一氧化二氮水平超过阈值时触发。"
related_triggers:
  - air_quality.n2o_changed
---

**一氧化二氮水平超过阈值**（Nitrous oxide level crossed threshold）触发器在一个或多个空气质量传感器上的一氧化二氮（N2O）读数超过特定水平时触发。一氧化二氮是一种强效温室气体，由农业活动、工业过程和某些燃烧源释放。虽然在典型的家庭监测中较少见，但专用传感器会跟踪 N2O，用于环境研究、温室管理和农业应用。

如果您管理温室或监测环境状况，此触发器可以让您无需频繁手动检查就能随时掌握情况。当 N2O 上升到令人担忧的水平时，立即在手机上收到通知，或者让您的通风系统自动响应，将状况保持在健康范围内。

{% include triggers/ui_header.md %}

{% include triggers/threshold_crossed_steps.md
   title="一氧化二氮水平超过阈值"
   sensor="一氧化二氮传感器"
   areas="温室或车间"
   unit_phrase_ui="a fixed level in μg/m³" %}

### 界面中的选项

{% include triggers/threshold_crossed_options_ui.md
   unit_phrase_ui="a fixed level in μg/m³" %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `air_quality.n2o_crossed_threshold`。一个基本示例如下：

{% example %}
trigger: |
  trigger: air_quality.n2o_crossed_threshold
  target:
    entity_id: sensor.greenhouse_n2o
  options:
    threshold:
      type: above
      value:
        number: 630
{% endexample %}

当温室 N2O 传感器读数超过 630 μg/m³ 时触发。

### YAML 中的选项

{% include triggers/threshold_crossed_options_yaml.md
   unit_phrase_yaml="literal value in μg/m³"
   example_value="630" %}

{% include triggers/targets.md entity_type="一氧化二氮传感器" example="sensor.living_room_nitrous_oxide" %}

{% include triggers/behavior.md %}

## 了解更多

- 阈值类型决定方向。选择**高于**时，当水平超过阈值时触发。选择**低于**时，当水平降到阈值以下时触发。
- 室外环境中 N2O 水平约为 330 ppb（约 600 μg/m³）。如果您出于环境监测目的进行监控，在该基线之上设置较小的阈值偏移量效果较好。
- 如果您想对水平的每一次变化都做出反应，可以将此触发器与[一氧化二氮水平变化](/home-assistant/triggers/air_quality.n2o_changed/)配合使用。
- 阈值单位为 μg/m³。以其他单位报告 N2O 的传感器永远无法匹配。如果您使用实体作为阈值，该实体也必须以 μg/m³ 为单位。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：随时掌握温室空气质量

控制好 N2O 有助于保持健康的种植条件并跟踪环境趋势。当温室读数超过 630 μg/m³ 时，此自动化会向您的手机发送通知，让您立即知道通风需要关注。

- **触发器**：一氧化二氮水平超过阈值
  - **目标**：温室 N2O 传感器
  - **阈值类型**：高于 630 μg/m³
  - **触发时机**：每次
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "温室 N2O 警报的 YAML 示例" %}

{% example %}
automation: |
  alias: "Greenhouse N2O threshold alert"
  triggers:
    - trigger: air_quality.n2o_crossed_threshold
      target:
        entity_id: sensor.greenhouse_n2o
      options:
        threshold:
          type: above
          value:
            number: 630
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "N2O threshold crossed"
        message: >
          Nitrous oxide in the greenhouse
          rose above 630 μg/m³. Check ventilation.
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
