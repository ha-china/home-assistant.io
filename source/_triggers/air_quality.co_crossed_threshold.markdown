---
title: "一氧化碳浓度超过阈值"
trigger: air_quality.co_crossed_threshold
domain: air_quality
description: "当一个或多个一氧化碳浓度超过阈值时触发。"
related_triggers:
  - air_quality.co_changed
---

**一氧化碳浓度超过阈值**（Carbon monoxide level crossed threshold）触发器在一个或多个空气质量传感器上的一氧化碳（CO）读数超过特定浓度时触发。一氧化碳是燃料不完全燃烧产生的无色无味气体，浓度升高时会危及生命。大多数家用一氧化碳报警器在 35 到 70 ppm 左右才会启动，但您应该在一氧化碳浓度开始攀升的那一刻就得到通知，而不是等到报警器响起。

想象一下，当车库中的一氧化碳浓度达到危险水平时，即使是在深夜，您的手机也会立即收到紧急警报。或者当您外出时，传感器检测到一氧化碳浓度上升，排气扇自动开启。这个触发器为您提供这种早期预警，让您的家在情况变得危急之前保护您的家人。

{% include triggers/ui_header.md %}

{% include triggers/threshold_crossed_steps.md
   title="Carbon monoxide level crossed threshold"
   sensor="carbon monoxide sensor"
   areas="garage or hallway"
   unit_phrase_ui="a fixed level"
   has_unit="true"
   unit_label="concentration unit"
   unit_options="ppb, ppm, mg/m³, or μg/m³" %}

### 界面中的选项

{% include triggers/threshold_crossed_options_ui.md
   unit_phrase_ui="a fixed level"
   has_unit="true"
   unit_label="concentration unit"
   unit_options_code="`ppb`, `ppm`, `mg/m³`, or `μg/m³`" %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `air_quality.co_crossed_threshold`。一个基本示例如下：

{% example %}
trigger: |
  trigger: air_quality.co_crossed_threshold
  target:
    entity_id: sensor.living_room_co
  options:
    threshold:
      type: above
      value:
        number: 35
        unit_of_measurement: "ppm"
{% endexample %}

当客厅一氧化碳传感器的读数超过 35 ppm 时触发。

### YAML 中的选项

{% include triggers/threshold_crossed_options_yaml.md
   unit_phrase_yaml="literal number"
   has_unit="true"
   unit_label="concentration unit"
   unit_options_code="`ppb`, `ppm`, `mg/m³`, or `μg/m³`"
   unit_default="ppm"
   unit_example_entity="input_number.co_alert_level"
   unit_example_value="9" %}

{% include triggers/targets.md entity_type="carbon monoxide sensor" example="sensor.hallway_carbon_monoxide" %}

{% include triggers/behavior.md %}

## 背景知识

- 阈值类型决定触发方向。选择**高于**（Above）时，浓度超过阈值即触发。选择**低于**（Below）时，浓度低于阈值即触发。
- 大多数家用一氧化碳报警器根据暴露时间在 35 到 70 ppm 左右启动。将阈值设在该范围内是安全自动化的良好起点。
- 如果您想对浓度的每一次变化都做出反应，可以将此触发器与[一氧化碳浓度变化](/home-assistant/triggers/air_quality.co_changed/)配合使用。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：当车库一氧化碳达到危险水平时发送安全警报

没有人希望太晚才发现一氧化碳问题。这个自动化会在车库传感器读数超过 35 ppm 的那一刻，立即向您的手机发送紧急通知，让您有时间打开车库门，检查是否有运转中的发动机或故障电器。

- **触发器**：一氧化碳浓度超过阈值
  - **目标**：车库一氧化碳传感器
  - **阈值类型**：高于 35 ppm
  - **触发时机**：每次
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "YAML example for a garage CO threshold alert" %}

{% example %}
automation: |
  alias: "Garage CO threshold alert"
  triggers:
    - trigger: air_quality.co_crossed_threshold
      target:
        entity_id: sensor.garage_co
      options:
        threshold:
          type: above
          value:
            number: 35
            unit_of_measurement: "ppm"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Carbon monoxide warning"
        message: >
          CO in the garage rose above 35 ppm.
          Open the garage door and check
          for running engines or appliances.
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
