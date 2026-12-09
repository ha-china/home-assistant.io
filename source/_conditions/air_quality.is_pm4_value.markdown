---
title: "PM4 值"
condition: air_quality.is_pm4_value
domain: air_quality
description: "测试一个或多个实体的 PM4 水平。"
related_conditions:
  - air_quality.is_pm1_value
  - air_quality.is_pm25_value
  - air_quality.is_pm10_value
---

当 PM4 传感器的读数达到特定水平时，**PM4 值**条件通过。PM4 涵盖直径小于 4 微米的颗粒物，这一尺寸范围介于细颗粒物和粗颗粒物之间。一些传感器会在报告 PM2.5 和 PM10 的同时报告 PM4，让你更全面地了解空气中漂浮的物质。此条件可让你的自动化在 PM4 读数升高时做出反应，例如发送一条通知，提醒你该检查空气滤网了。

{% include conditions/ui_header.md %}

{% include conditions/threshold_value_steps.md
   title="PM4 value"
   sensor="PM4 sensor"
   areas="living room or bedroom"
   value_long="a fixed level directly, for example `50` for 50 μg/m³" %}

### 界面中的选项

{% include conditions/threshold_value_options_ui.md
   value_short="a fixed level in μg/m³" %}

{% include conditions/yaml_header.md %}

在 YAML 中，将此条件引用为 `air_quality.is_pm4_value`。一个基本示例如下所示：

{% example %}
condition: |
  condition: air_quality.is_pm4_value
  target:
    entity_id: sensor.living_room_pm4
  options:
    threshold:
      type: above
      value:
        number: 50
    behavior: any
{% endexample %}

当客厅 PM4 传感器的读数高于 50 μg/m³ 时，此条件通过。

### YAML 中的选项

{% include conditions/threshold_value_options_yaml.md
   range_note="μg/m³"
   number_final="a value in μg/m³"
   threshold_required="true"
   entity_unit="`μg/m³`" %}

{% include conditions/targets.md entity_type="PM4 sensor" example="sensor.living_room_pm4" %}

{% include conditions/behavior.md %}

## 须知

{% include conditions/unavailable_targets.md entities="sensors" %}
- 其他颗粒尺寸请参阅
  - [PM1 值](/home-assistant/conditions/air_quality.is_pm1_value/)
  - [PM2.5 值](/home-assistant/conditions/air_quality.is_pm25_value/)
  - [PM10 值](/home-assistant/conditions/air_quality.is_pm10_value/)
- 阈值以 μg/m³ 为单位。以其他单位报告 PM4 的传感器永远不会匹配。如果你使用实体作为阈值，该实体也必须以 μg/m³ 为单位报告。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅在 PM4 升高时发送每周滤网提醒

如果你的室内 PM4 读数持续偏高，空气滤网很可能已到了该更换的时候。此自动化在每周日早上运行，并检查客厅的 PM4 读数。如果水平高于 50 μg/m³，你会收到一条检查滤网的提醒。在空气洁净的周次，不会发送任何通知。

- **触发器**：时间：每周日 09:00
- **条件**：PM4 值
  - **目标**：客厅 PM4 传感器
  - **阈值类型**：高于 50 μg/m³
  - **条件通过如果**：任意
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "每周 PM4 滤网提醒的 YAML 示例" %}

{% example %}
automation: |
  alias: "Weekly filter reminder if PM4 is high"
  triggers:
    - trigger: time
      at: "09:00:00"
  conditions:
    - condition: time
      weekday:
        - sun
    - condition: air_quality.is_pm4_value
      target:
        entity_id: sensor.living_room_pm4
      options:
        threshold:
          type: above
          value:
            number: 50
        behavior: any
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Time to check the air filters"
        message: >
          The living room PM4 reading is above 50 μg/m³.
          Your air filters might need replacing.
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
