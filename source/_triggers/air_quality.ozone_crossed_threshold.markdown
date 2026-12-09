---
title: "臭氧浓度超过阈值"
trigger: air_quality.ozone_crossed_threshold
domain: air_quality
description: "当一个或多个臭氧浓度超过阈值时触发。"
related_triggers:
  - air_quality.ozone_changed
---

**臭氧浓度超过阈值**（Ozone level crossed threshold）触发器会在一个或多个空气质量传感器的臭氧（O3）读数超过特定水平时触发。地面臭氧是阳光与车辆和工业污染物反应形成的，通常在炎热、晴朗的午后达到峰值。高浓度臭氧会刺激肺部，在户外锻炼时风险尤其高。

想象一下，在你下午跑步之前收到一条通知，告诉你今天臭氧浓度太高，不适合在户外锻炼。或者当臭氧浓度飙升时，你的新风系统自动关闭新风进气口，让室内空气保持清洁，而你无需操心。这个触发器为你监测天空状况，让您的家在环境变得不健康的瞬间立即采取行动。

{% include triggers/ui_header.md %}

{% include triggers/threshold_crossed_steps.md
   title="Ozone level crossed threshold"
   sensor="ozone sensor"
   areas="backyard or living room"
   unit_phrase_ui="a fixed level"
   has_unit="true"
   unit_label="concentration unit"
   unit_options="ppb, ppm, or μg/m³" %}

### 界面中的选项

{% include triggers/threshold_crossed_options_ui.md
   unit_phrase_ui="a fixed level"
   has_unit="true"
   unit_label="concentration unit"
   unit_options_code="`ppb`, `ppm`, or `μg/m³`" %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `air_quality.ozone_crossed_threshold`。一个基本示例如下：

{% example %}
trigger: |
  trigger: air_quality.ozone_crossed_threshold
  target:
    entity_id: sensor.backyard_ozone
  options:
    threshold:
      type: above
      value:
        number: 100
        unit_of_measurement: "μg/m³"
{% endexample %}

当后院臭氧传感器的读数升至 100 μg/m³ 以上时，此触发器会触发。

### YAML 中的选项

{% include triggers/threshold_crossed_options_yaml.md
   unit_phrase_yaml="literal number"
   has_unit="true"
   unit_label="concentration unit"
   unit_options_code="`ppb`, `ppm`, or `μg/m³`"
   unit_default="μg/m³"
   unit_example_entity="input_number.ozone_alert_level"
   unit_example_value="120" %}

{% include triggers/targets.md entity_type="ozone sensor" example="sensor.living_room_ozone" %}

{% include triggers/behavior.md %}

## 背景知识

- 阈值类型决定了方向。选择**高于**（Above）时，当浓度升至阈值以上时触发。选择**低于**（Below）时，当浓度降至阈值以下时触发。
- 地面臭氧在炎热、晴朗的午后达到峰值。关闭新风进气口或在户外活动前通知家庭成员的自动化是常见的使用场景。
- 如果你想对浓度的每一次变化都做出反应，可以将此触发器与[臭氧浓度变化](/home-assistant/triggers/air_quality.ozone_changed/)配合使用。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：在高臭氧日提醒自己改为室内锻炼

在炎热的午后，地面臭氧会在没有任何可见迹象的情况下飙升。当你的后院臭氧传感器读数超过 100 μg/m³ 时，此自动化会发送一条通知，友好地提醒你把锻炼转移到室内。

- **触发器**：臭氧浓度超过阈值
  - **目标**：后院臭氧传感器
  - **阈值类型**：高于 100 μg/m³
  - **触发时机**：每次
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "YAML example for ozone exercise advisory" %}

{% example %}
automation: |
  alias: "Ozone exercise advisory"
  triggers:
    - trigger: air_quality.ozone_crossed_threshold
      target:
        entity_id: sensor.backyard_ozone
      options:
        threshold:
          type: above
          value:
            number: 100
            unit_of_measurement: "μg/m³"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "High ozone outside"
        message: >
          Ozone rose above 100 μg/m³. Consider
          exercising indoors today.
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
