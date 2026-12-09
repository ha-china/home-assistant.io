---
title: "挥发性有机化合物比率值"
condition: air_quality.is_voc_ratio_value
domain: air_quality
description: "测试一个或多个实体的挥发性有机化合物比率。"
related_conditions:
  - air_quality.is_voc_value
  - air_quality.is_co2_value
---

当 <abbr title="volatile organic compounds">VOC</abbr> 比率传感器的读数达到特定水平时，**挥发性有机化合物比率值**条件通过。有些传感器以比率形式报告 VOC：即其在空气中的占比，单位为十亿分率（ppb）或百万分率（ppm），而不是以 μg/m³ 为单位的质量。此条件让您的自动化可以基于该读数执行操作，例如当房间关闭一整天后 VOC 比率上升时，发送提醒打开卧室的窗户。

{% include conditions/ui_header.md %}

{% include conditions/threshold_value_steps.md
   title="挥发性有机化合物比率值"
   sensor="VOC 比率传感器"
   areas="卧室或客厅"
   value_long="直接指定一个固定水平，例如 `150`"
   has_unit="true"
   unit_label="比率单位"
   unit_options="ppb 或 ppm" %}

### 用户界面中的选项

{% include conditions/threshold_value_options_ui.md
   value_short="一个固定水平"
   has_unit="true"
   unit_label="比率单位"
   unit_options_code="`ppb` 或 `ppm`" %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `air_quality.is_voc_ratio_value`。一个基本示例如下：

{% example %}
condition: |
  condition: air_quality.is_voc_ratio_value
  target:
    entity_id: sensor.bedroom_voc_ratio
  options:
    threshold:
      type: above
      value:
        number: 150
        unit_of_measurement: "ppb"
    behavior: any
{% endexample %}

当卧室 VOC 比率传感器的读数高于 150 ppb 时，此条件通过。

### YAML 中的选项

{% include conditions/threshold_value_options_yaml.md
   has_unit="true"
   unit_default="ppb"
   unit_example_entity="input_number.voc_ratio_alert_level"
   unit_example_value="200"
   threshold_required="true"
   entity_unit_note="Home Assistant 会将值从实体的单位进行转换：`ppb`、`ppm` 或 `%`。没有单位的实体将被视为纯比率读取，因此 150 ppb 为 `0.00000015`。" %}

{% include conditions/targets.md entity_type="挥发性有机化合物比率传感器" example="sensor.living_room_voc_ratio" %}

{% include conditions/behavior.md %}

## 了解更多

{% include conditions/unavailable_targets.md entities="传感器" %}
- 如果您的传感器报告的是 VOC 的绝对浓度而非比率，请使用[挥发性有机化合物值](/home-assistant/conditions/air_quality.is_voc_value/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：早晨闹钟响起时提醒您打开窗户

在整夜关闭房门后，卧室的 VOC 比率会因家具和床上用品的释放物而逐渐升高。当您的早晨闹钟响起时，此自动化会被触发并检查当前的 VOC 比率。如果读数高于 150 ppb，您会收到一条打开窗户的提醒。在您已经开着窗户睡觉的夜晚，比率会保持在较低水平，因此不会发送通知。

- **触发器**：时间：07:00
- **条件**：挥发性有机化合物比率值
  - **目标**：卧室 VOC 比率传感器
  - **阈值类型**：高于 150 ppb
  - **条件通过条件**：任意
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "早晨 VOC 比率提醒的 YAML 示例" %}

{% example %}
automation: |
  alias: "Morning VOC ratio reminder"
  triggers:
    - trigger: time
      at: "07:00:00"
  conditions:
    - condition: air_quality.is_voc_ratio_value
      target:
        entity_id: sensor.bedroom_voc_ratio
      options:
        threshold:
          type: above
          value:
            number: 150
            unit_of_measurement: "ppb"
        behavior: any
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Time to air out the bedroom"
        message: >
          The bedroom VOC ratio is above 150 ppb.
          Opening a window for a few minutes helps.
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
