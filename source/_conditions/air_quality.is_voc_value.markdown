---
title: "挥发性有机化合物值"
condition: air_quality.is_voc_value
domain: air_quality
description: "测试一个或多个实体的挥发性有机化合物水平。"
related_conditions:
  - air_quality.is_voc_ratio_value
  - air_quality.is_co2_value
---

当 <abbr title="volatile organic compounds">VOC</abbr> 传感器的读数达到特定水平时，**挥发性有机化合物值**条件通过。VOC 是由油漆、清洁用品、新家具甚至香薰蜡烛释放的无形气体。你常常会注意到它们，就像那种"新车"或"新刷油漆"的气味，而在浓度较高时，它们会影响舒适度和健康。此条件让你的自动化能够按比例响应，仅在 VOC 读数确实升高时才打开通风扇，在平常的日子里则保持关闭，从而节省能源。

{% include conditions/ui_header.md %}

{% include conditions/threshold_value_steps.md
   title="Volatile organic compounds value"
   sensor="VOC sensor"
   areas="living room or bedroom"
   value_long="a fixed level directly, for example `300`"
   has_unit="true"
   unit_label="concentration unit"
   unit_options="μg/m³ or mg/m³" %}

### UI 中的选项

{% include conditions/threshold_value_options_ui.md
   value_short="a fixed level"
   has_unit="true"
   unit_label="concentration unit"
   unit_options_code="`μg/m³` or `mg/m³`" %}

{% include conditions/yaml_header.md %}

在 YAML 中，将此条件引用为 `air_quality.is_voc_value`。基本示例如下所示：

{% example %}
condition: |
  condition: air_quality.is_voc_value
  target:
    entity_id: sensor.living_room_voc
  options:
    threshold:
      type: above
      value:
        number: 300
        unit_of_measurement: "μg/m³"
    behavior: any
{% endexample %}

当客厅 VOC 传感器的读数高于 300 μg/m³ 时，此条件通过。

### YAML 中的选项

{% include conditions/threshold_value_options_yaml.md
   has_unit="true"
   unit_default="μg/m³"
   unit_example_entity="input_number.voc_alert_level"
   unit_example_value="500"
   threshold_required="true" %}

{% include conditions/targets.md entity_type="volatile organic compounds sensor" example="sensor.living_room_voc" %}

{% include conditions/behavior.md %}

## 须知

{% include conditions/unavailable_targets.md entities="sensors" %}
- 有些传感器将 VOC 报告为比率而非绝对浓度。对于这些传感器，请使用[挥发性有机化合物比值](/home-assistant/conditions/air_quality.is_voc_ratio_value/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅在 VOC 水平较高时于起床时启动空气净化器

夜间，家具、地毯和清洁产品释放的气体使封闭房间内的 VOC 水平升高。此自动化在起床时间触发，并检查客厅的 VOC 读数。如果水平高于 300 μg/m³，空气净化器就会打开，在你开始新的一天之前净化空气。在空气已经清新的早晨，净化器保持关闭，从而节省能源。

- **触发器**：时间：07:00
- **条件**：挥发性有机化合物值
  - **目标**：客厅 VOC 传感器
  - **阈值类型**：高于 300 μg/m³
- **动作**：打开风扇
  - **目标**：客厅净化器

{% details "起床时因高 VOC 启动净化器的 YAML 示例" %}

{% example %}
automation: |
  alias: "Morning purifier if VOCs are high"
  triggers:
    - trigger: time
      at: "07:00:00"
  conditions:
    - condition: air_quality.is_voc_value
      target:
        entity_id: sensor.living_room_voc
      options:
        threshold:
          type: above
          value:
            number: 300
            unit_of_measurement: "μg/m³"
  actions:
    - action: fan.turn_on
      target:
        entity_id: fan.living_room_purifier
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
