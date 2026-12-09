---
title: "PM10 数值"
condition: air_quality.is_pm10_value
domain: air_quality
description: "测试一个或多个实体的 PM10 水平。"
related_conditions:
  - air_quality.is_pm1_value
  - air_quality.is_pm25_value
  - air_quality.is_pm4_value
---

**PM10 数值**条件在 PM10 传感器的读数达到特定水平时通过。PM10 涵盖直径小于 10 微米的粗颗粒物，包括灰尘、花粉和霉菌孢子。如果您家中有过敏人群，此条件尤其有用：可以在花粉浓度高的时段自动关闭窗户，并在读数较低时保持窗户打开，让您享受新鲜空气而不打喷嚏。

{% include conditions/ui_header.md %}

{% include conditions/threshold_value_steps.md
   title="PM10 数值"
   sensor="PM10 传感器"
   areas="客厅或卧室"
   value_long="直接指定一个固定水平，例如 `50` 表示 50 μg/m³" %}

### 用户界面中的选项

{% include conditions/threshold_value_options_ui.md
   value_short="以 μg/m³ 为单位的固定水平" %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `air_quality.is_pm10_value`。一个基本示例如下：

{% example %}
condition: |
  condition: air_quality.is_pm10_value
  target:
    entity_id: sensor.outdoor_pm10
  options:
    threshold:
      type: above
      value:
        number: 50
    behavior: any
{% endexample %}

当室外 PM10 传感器读数高于 50 μg/m³ 时通过。

### YAML 中的选项

{% include conditions/threshold_value_options_yaml.md
   range_note="μg/m³"
   number_final="以 μg/m³ 为单位的数值"
   threshold_required="true"
   entity_unit="`μg/m³`" %}

{% include conditions/targets.md entity_type="PM10 传感器" example="sensor.living_room_pm10" %}

{% include conditions/behavior.md %}

## 了解更多

{% include conditions/unavailable_targets.md entities="传感器" %}
- PM10 包含灰尘和花粉等较大的颗粒。如需更精细的读数，请参阅：
  - [PM1 数值](/home-assistant/conditions/air_quality.is_pm1_value/)
  - [PM2.5 数值](/home-assistant/conditions/air_quality.is_pm25_value/)
  - [PM4 数值](/home-assistant/conditions/air_quality.is_pm4_value/)
- 阈值单位为 μg/m³。以其他单位报告 PM10 的传感器永远不会匹配。如果您使用实体作为阈值，它也必须以 μg/m³ 为单位报告。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：早晨开窗前检查室外空气

在春天的早晨，花粉和灰尘会在您察觉之前就推高 PM10 读数。此自动化在您打开卧室窗帘时触发，并首先检查室外 PM10 读数。如果水平高于 50 μg/m³，窗帘会立即重新关闭，并且您会收到一条说明原因的通知。在空气清新的早晨，则什么也不会发生，您可以享受清新的微风。

- **触发器**：状态已更改：卧室窗帘已打开
- **条件**：PM10 数值
  - **目标**：室外 PM10 传感器
  - **阈值类型**：高于 50 μg/m³
  - **条件通过条件**：任意
- **动作**：关闭窗帘
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "PM10 过高时重新关闭窗户的 YAML 示例" %}

{% example %}
automation: |
  alias: "Close windows if outdoor PM10 is high"
  triggers:
    - trigger: state
      entity_id: cover.bedroom_window
      to: open
  conditions:
    - condition: air_quality.is_pm10_value
      target:
        entity_id: sensor.outdoor_pm10
      options:
        threshold:
          type: above
          value:
            number: 50
        behavior: any
  actions:
    - action: cover.close_cover
      target:
        entity_id: cover.bedroom_window
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "PM10 is high outside"
        message: >
          Outdoor PM10 is above 50 μg/m³. The window
          has been closed to keep allergens out.
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
