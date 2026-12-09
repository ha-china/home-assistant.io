---
title: "PM10 浓度超过阈值"
trigger: air_quality.pm10_crossed_threshold
domain: air_quality
description: "当一个或多个 PM10 浓度超过阈值时触发。"
related_triggers:
  - air_quality.pm10_changed
---

**PM10 浓度超过阈值**（PM10 level crossed threshold）触发器会在一个或多个空气质量传感器的 PM10（直径 10 微米或更小的颗粒物）读数超过特定数值时触发。PM10 包括较粗的颗粒，如灰尘、花粉和霉菌孢子，它们会刺激鼻子、喉咙和呼吸道。在建筑施工、干燥多风的日子以及季节性花粉高峰期，PM10 浓度往往会飙升。

当室外 PM10 超过 50 μg/m³ 时，您的手机会立即收到提醒，这样您就知道在花粉浓度高的日子里要关好窗户。或者在沙尘暴来袭时让智能窗户自动关闭。这个触发器在过敏季节尤其有用，让您的家在空气中的刺激物成为问题之前就为您挡住它们。

{% include triggers/ui_header.md %}

{% include triggers/threshold_crossed_steps.md
   title="PM10 level crossed threshold"
   sensor="PM10 sensor"
   areas="living room or bedroom"
   unit_phrase_ui="a fixed level in μg/m³" %}

### 用户界面中的选项

{% include triggers/threshold_crossed_options_ui.md
   unit_phrase_ui="a fixed level in μg/m³" %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `air_quality.pm10_crossed_threshold`。一个基本示例如下：

{% example %}
trigger: |
  trigger: air_quality.pm10_crossed_threshold
  target:
    entity_id: sensor.patio_pm10
  options:
    threshold:
      type: above
      value:
        number: 50
{% endexample %}

当露台 PM10 传感器读数超过 50 μg/m³ 时触发。

### YAML 中的选项

{% include triggers/threshold_crossed_options_yaml.md
   unit_phrase_yaml="literal value in μg/m³"
   example_value="50" %}

{% include triggers/targets.md entity_type="PM10 sensor" example="sensor.living_room_pm10" %}

{% include triggers/behavior.md %}

## 了解更多

- 阈值类型决定了方向。选择**高于**（Above）时，浓度超过阈值即触发。选择**低于**（Below）时，浓度低于阈值即触发。
- WHO 关于 24 小时平均 PM10 暴露的指导值为 45 μg/m³。根据您当地的环境，45 到 100 μg/m³ 之间的阈值是一个合理的起点。
- 如果您想对浓度的每一次变化都做出反应，可以将此触发器与 [PM10 浓度变化](/home-assistant/triggers/air_quality.pm10_changed/)配合使用。
- 阈值单位为 μg/m³。以其他单位报告 PM10 的传感器永远不会匹配。如果您使用实体（entity）作为阈值，它也必须以 μg/m³ 为单位。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：在手机上收到花粉季节提醒

过敏季节已经够难熬了，还要猜测外面的空气是否安全。这个自动化会在室外 PM10 超过 50 μg/m³ 时向您的手机发送通知，让您知道要关好窗户，舒适地待在室内。

- **触发器**：PM10 浓度超过阈值
  - **目标**：露台 PM10 传感器
  - **阈值类型**：高于 50 μg/m³
  - **触发时机**：每次
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "YAML example for PM10 pollen season alert" %}

{% example %}
automation: |
  alias: "PM10 pollen season alert"
  triggers:
    - trigger: air_quality.pm10_crossed_threshold
      target:
        entity_id: sensor.patio_pm10
      options:
        threshold:
          type: above
          value:
            number: 50
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "High PM10 outside"
        message: >
          Outdoor PM10 rose above 50 μg/m³.
          Consider keeping windows closed.
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
