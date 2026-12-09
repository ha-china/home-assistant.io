---
title: "二氧化氮数值"
condition: air_quality.is_no2_value
domain: air_quality
description: "测试一个或多个实体的二氧化氮水平。"
related_conditions:
  - air_quality.is_no_value
  - air_quality.is_n2o_value
  - air_quality.is_ozone_value
---

当二氧化氮（NO2）传感器的读数达到特定水平时，**二氧化氮数值**条件通过。NO2 是一种来自交通和燃烧的红棕色气体，浓度升高会刺激呼吸道。此条件可帮助您的自动化对外部空气做出明智的决策，例如在高峰时段暂缓开窗，或在 NO2 过高时向您发送建议进行室内锻炼的通知。

{% include conditions/ui_header.md %}

{% include conditions/threshold_value_steps.md
   title="二氧化氮数值"
   sensor="二氧化氮传感器"
   areas="花园或厨房"
   value_long="直接输入固定数值，例如 `40`"
   has_unit="true"
   unit_label="浓度单位"
   unit_options="ppb、ppm 或 μg/m³" %}

### 界面中的选项

{% include conditions/threshold_value_options_ui.md
   value_short="固定数值"
   has_unit="true"
   unit_label="浓度单位"
   unit_options_code="`ppb`、`ppm` 或 `μg/m³`" %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `air_quality.is_no2_value`。一个基本示例如下：

{% example %}
condition: |
  condition: air_quality.is_no2_value
  target:
    entity_id: sensor.outdoor_no2
  options:
    threshold:
      type: above
      value:
        number: 40
        unit_of_measurement: "μg/m³"
    behavior: any
{% endexample %}

当室外 NO2 传感器读数高于 40 μg/m³ 时，此条件通过。

### YAML 中的选项

{% include conditions/threshold_value_options_yaml.md
   has_unit="true"
   unit_default="μg/m³"
   unit_example_entity="input_number.no2_alert_level"
   unit_example_value="25"
   threshold_required="true" %}

{% include conditions/targets.md entity_type="二氧化氮传感器" example="sensor.living_room_nitrogen_dioxide" %}

{% include conditions/behavior.md %}

## 了解更多

{% include conditions/unavailable_targets.md entities="传感器" %}
- 有关相关污染物，请参阅[一氧化氮数值](/home-assistant/conditions/air_quality.is_no_value/)、[氧化亚氮数值](/home-assistant/conditions/air_quality.is_n2o_value/)和[臭氧数值](/home-assistant/conditions/air_quality.is_ozone_value/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：在晨跑前建议进行室内锻炼

如果您有每天跑步的习惯，出门前您会想知道室外空气是否安全。此自动化在早上 6:30 触发，检查室外 NO2 是否高于 40 μg/m³。如果是，您会收到一条友好的建议，改为在室内锻炼。在空气清新的早晨，您不会收到任何通知，照常出门。

- **触发器**：时间：06:30
- **条件**：二氧化氮数值
  - **目标**：室外 NO2 传感器
  - **阈值类型**：高于 40 μg/m³
  - **条件通过条件**：任意
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "晨跑前 NO2 锻炼建议的 YAML 示例" %}

{% example %}
automation: |
  alias: "Suggest indoor exercise on high NO2"
  triggers:
    - trigger: time
      at: "06:30:00"
  conditions:
    - condition: air_quality.is_no2_value
      target:
        entity_id: sensor.outdoor_no2
      options:
        threshold:
          type: above
          value:
            number: 40
            unit_of_measurement: "μg/m³"
        behavior: any
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "High NO2 outside"
        message: >
          Outdoor NO2 is above 40 μg/m³. Consider
          exercising indoors today.
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
