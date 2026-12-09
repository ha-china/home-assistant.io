---
title: "PM4 浓度越过阈值"
trigger: air_quality.pm4_crossed_threshold
domain: air_quality
description: "当一个或多个 PM4 浓度越过阈值时触发。"
related_triggers:
  - air_quality.pm4_changed
---

**PM4 浓度越过阈值**触发器在一个或多个空气质量传感器上的 PM4（直径 4 微米或更小的颗粒物）读数越过特定浓度时触发。PM4 介于最细小的颗粒（PM2.5）和较粗的灰尘与花粉（PM10）之间，涵盖了一系列影响呼吸和舒适度的刺激物。其来源包括室内灰尘、花粉、霉菌孢子和烹饪排放物。

想象一个对空气质量要求很高的婴儿房。这个触发器让你可以在 PM4 浓度上升的瞬间将空气净化器调到高速档，或者在春季花粉使颗粒物浓度超过你的舒适水平时向手机发送通知。你总能先人一步，为幼儿和过敏人群保持更清洁的空气。

{% include triggers/ui_header.md %}

{% include triggers/threshold_crossed_steps.md
   title="PM4 level crossed threshold"
   sensor="PM4 sensor"
   areas="living room or bedroom"
   unit_phrase_ui="a fixed level in μg/m³" %}

### 用户界面中的选项

{% include triggers/threshold_crossed_options_ui.md
   unit_phrase_ui="a fixed level in μg/m³" %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `air_quality.pm4_crossed_threshold`。一个基本示例如下：

{% example %}
trigger: |
  trigger: air_quality.pm4_crossed_threshold
  target:
    entity_id: sensor.nursery_pm4
  options:
    threshold:
      type: above
      value:
        number: 30
{% endexample %}

当婴儿房的 PM4 传感器读数升至 30 μg/m³ 以上时触发。

### YAML 中的选项

{% include triggers/threshold_crossed_options_yaml.md
   unit_phrase_yaml="literal value in μg/m³"
   example_value="30" %}

{% include triggers/targets.md entity_type="PM4 sensor" example="sensor.living_room_pm4" %}

{% include triggers/behavior.md %}

## 注意事项

- 阈值类型决定了方向。选择**高于**时，浓度升至阈值以上时触发；选择**低于**时，浓度降至阈值以下时触发。
- PM4 的颗粒大小介于 PM2.5 和 PM10 之间。如果你的传感器报告多种颗粒物尺寸，为每种尺寸组合设置阈值可以让你更全面地了解空气质量。
- 如果你想对浓度的每一次变化都做出反应，可以将此触发器与 [PM4 浓度变化](/home-assistant/triggers/air_quality.pm4_changed/)配合使用。
- 阈值单位为 μg/m³。以其他单位报告 PM4 的传感器永远不会匹配。如果你使用实体作为阈值，该实体也必须以 μg/m³ 为单位。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：通过调高空气净化器保护婴儿房

幼儿对空气中的颗粒物更为敏感。此自动化在 PM4 升至 30 μg/m³ 以上时，立即将婴儿房的空气净化器切换到高速档，保持房间更清洁，让孩子的呼吸更轻松。

- **触发器**：PM4 浓度越过阈值
- **目标**：婴儿房 PM4 传感器
- **阈值类型**：高于 30 μg/m³
- **触发时机**：每次
- **动作**：打开风扇（空气净化器）

{% details "YAML example for PM4-based nursery air filter" %}

{% example %}
automation: |
  alias: "Nursery air filter on high PM4"
  triggers:
    - trigger: air_quality.pm4_crossed_threshold
      target:
        entity_id: sensor.nursery_pm4
      options:
        threshold:
          type: above
          value:
            number: 30
  actions:
    - action: fan.turn_on
      target:
        entity_id: fan.nursery_air_filter
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
