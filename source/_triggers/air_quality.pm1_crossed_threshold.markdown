---
title: "PM1 浓度超过阈值"
trigger: air_quality.pm1_crossed_threshold
domain: air_quality
description: "当一个或多个 PM1 浓度超过阈值时触发。"
related_triggers:
  - air_quality.pm1_changed
---

**PM1 浓度超过阈值**触发器会在一个或多个空气质量传感器上的 PM1（直径 1 微米或更小的颗粒物）读数超过特定浓度时触发。PM1 颗粒属于超细颗粒，小到可以深入肺部，甚至进入血液。点蜡烛、烹饪和使用壁炉等日常活动都会产生这些微小颗粒。

借助此触发器，一旦 PM1 超过您设定的限值，空气净化器就会立即开启，在您察觉之前就净化空气。您还可以选择在蜡烛烟雾或烹饪使超细颗粒超过安全浓度时向手机发送通知，让您安心无忧，因为家人呼吸的空气正受到全天候的监控。

{% include triggers/ui_header.md %}

{% include triggers/threshold_crossed_steps.md
   title="PM1 level crossed threshold"
   sensor="PM1 sensor"
   areas="living room or bedroom"
   unit_phrase_ui="a fixed level in μg/m³" %}

### 界面中的选项

{% include triggers/threshold_crossed_options_ui.md
   unit_phrase_ui="a fixed level in μg/m³" %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `air_quality.pm1_crossed_threshold`。一个基本示例如下：

{% example %}
trigger: |
  trigger: air_quality.pm1_crossed_threshold
  target:
    entity_id: sensor.living_room_pm1
  options:
    threshold:
      type: above
      value:
        number: 25
{% endexample %}

当客厅 PM1 传感器读数超过 25 μg/m³ 时触发。

### YAML 中的选项

{% include triggers/threshold_crossed_options_yaml.md
   unit_phrase_yaml="literal value in μg/m³"
   example_value="25" %}

{% include triggers/targets.md entity_type="PM1 sensor" example="sensor.living_room_pm1" %}

{% include triggers/behavior.md %}

## 注意事项

- 阈值类型决定触发方向。选择**高于**时，浓度超过阈值即触发；选择**低于**时，浓度低于阈值即触发。
- PM1 是颗粒物中最细小的部分之一。如果您的传感器还能报告 PM2.5 或 PM10，可以为每种粒径分别设置触发器并组合使用，从而更全面地了解空气质量。
- 如果您想对浓度的每一次变化都做出反应，可以将此触发器与 [PM1 浓度变化](/home-assistant/triggers/air_quality.pm1_changed/)配合使用。
- 阈值单位为 μg/m³。以其他单位报告 PM1 的传感器永远无法匹配。如果您使用实体作为阈值，该实体也必须以 μg/m³ 为单位。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：超细颗粒浓度升高时启动空气净化器

蜡烛、烹饪和壁炉都会释放肉眼看不见但确实有害的超细颗粒。此自动化会在 PM1 超过 25 μg/m³ 的瞬间启动客厅空气净化器，在您察觉之前就净化空气。

- **触发器**：PM1 浓度超过阈值
- **目标**：客厅 PM1 传感器
- **阈值类型**：高于 25 μg/m³
- **触发时机**：每次
- **动作**：打开开关（空气净化器）

{% details "YAML example for PM1-based air purifier" %}

{% example %}
automation: |
  alias: "Air purifier on high PM1"
  triggers:
    - trigger: air_quality.pm1_crossed_threshold
      target:
        entity_id: sensor.living_room_pm1
      options:
        threshold:
          type: above
          value:
            number: 25
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.living_room_air_purifier
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
