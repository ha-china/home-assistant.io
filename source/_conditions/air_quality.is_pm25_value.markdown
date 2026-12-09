---
title: "PM2.5 值"
condition: air_quality.is_pm25_value
domain: air_quality
description: "测试一个或多个实体的 PM2.5 水平。"
related_conditions:
  - air_quality.is_pm1_value
  - air_quality.is_pm4_value
  - air_quality.is_pm10_value
---

当 PM2.5 传感器的读数达到特定水平时，**PM2.5 值**条件通过。PM2.5 是使用最广泛的空气质量指标，这有其道理：这些细颗粒物（小于 2.5 微米）来自交通、野火和日常烹饪，而且在出乎意料低的浓度下就会影响呼吸健康。此条件为你的自动化带来精确性，只在室外 PM2.5 高于安全限值时关闭窗户，或等到读数回落后再打开窗户。

{% include conditions/ui_header.md %}

{% include conditions/threshold_value_steps.md
   title="PM2.5 值"
   sensor="PM2.5 传感器"
   areas="客厅或卧室"
   value_long="直接输入固定水平，例如 `35` 表示 35 μg/m³" %}

### UI 中的选项

{% include conditions/threshold_value_options_ui.md
   value_short="以 μg/m³ 为单位的固定水平" %}

{% include conditions/yaml_header.md %}

在 YAML 中，将此条件称为 `air_quality.is_pm25_value`。一个基本示例如下：

{% example %}
condition: |
  condition: air_quality.is_pm25_value
  target:
    entity_id: sensor.living_room_pm25
  options:
    threshold:
      type: above
      value:
        number: 35
    behavior: any
{% endexample %}

当客厅 PM2.5 传感器读数高于 35 μg/m³ 时，此条件通过。

### YAML 中的选项

{% include conditions/threshold_value_options_yaml.md
   range_note="μg/m³"
   number_final="以 μg/m³ 为单位的值"
   threshold_required="true"
   entity_unit="`μg/m³`" %}

{% include conditions/targets.md entity_type="PM2.5 传感器" example="sensor.living_room_pm25" %}

{% include conditions/behavior.md %}

## 须知

{% include conditions/unavailable_targets.md entities="传感器" %}
- 世界卫生组织建议将 24 小时平均 PM2.5 暴露量保持在 15 μg/m³ 以下。
- 其他粒径请参阅
  - [PM1 值](/home-assistant/conditions/air_quality.is_pm1_value/)
  - [PM4 值](/home-assistant/conditions/air_quality.is_pm4_value/)
  - [PM10 值](/home-assistant/conditions/air_quality.is_pm10_value/)
- 阈值以 μg/m³ 为单位。以其他单位报告 PM2.5 的传感器永远不会匹配。如果你使用实体作为阈值，它也必须报告 μg/m³。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：每天早晨开窗前检查室外 PM2.5

在野火季节，室外的 PM2.5 读数会在你睡觉时于夜间飙升。此自动化会在你打开客厅窗帘时触发，并先检查室外 PM2.5 读数。如果水平高于 35 μg/m³，窗帘会立即关闭，并且你会收到一条通知，告知你室外空气不适合通风。在晴朗的早晨，什么都不会发生，你可以享受新鲜空气。

- **触发器**：状态改变：客厅窗帘已打开
- **条件**：PM2.5 值
  - **目标**：室外 PM2.5 传感器
  - **阈值类型**：高于 35 μg/m³
  - **条件通过如果**：任一
- **动作**：关闭窗帘
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "室外 PM2.5 偏高时重新关闭窗户的 YAML 示例" %}

{% example %}
automation: |
  alias: "Close windows if outdoor PM2.5 is high"
  triggers:
    - trigger: state
      entity_id: cover.living_room_window
      to: open
  conditions:
    - condition: air_quality.is_pm25_value
      target:
        entity_id: sensor.outdoor_pm25
      options:
        threshold:
          type: above
          value:
            number: 35
        behavior: any
  actions:
    - action: cover.close_cover
      target:
        entity_id: cover.living_room_window
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "PM2.5 is high outside"
        message: >
          Outdoor PM2.5 is above 35 μg/m³. The window
          has been closed to keep the air clean.
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
