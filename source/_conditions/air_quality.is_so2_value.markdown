---
title: "二氧化硫数值"
condition: air_quality.is_so2_value
domain: air_quality
description: "测试一个或多个实体的二氧化硫水平。"
related_conditions:
  - air_quality.is_no2_value
  - air_quality.is_ozone_value
---

当二氧化硫（SO2）传感器的读数达到特定水平时，**二氧化硫数值**条件即通过。SO2 是一种有刺激性气味的气体，由燃烧化石燃料和火山活动释放。水平升高会刺激呼吸系统，使室外空气令人不适。此条件让你的自动化能够响应真实读数：当 SO2 过高时关闭窗户并通知你留在室内，并在读数下降后让新鲜空气重新进入。

{% include conditions/ui_header.md %}

{% include conditions/threshold_value_steps.md
   title="Sulphur dioxide value"
   sensor="sulphur dioxide sensor"
   areas="garden or balcony"
   value_long="a fixed level directly, for example `40`"
   has_unit="true"
   unit_label="concentration unit"
   unit_options="ppb or μg/m³" %}

### 界面中的选项

{% include conditions/threshold_value_options_ui.md
   value_short="a fixed level"
   has_unit="true"
   unit_label="concentration unit"
   unit_options_code="`ppb` or `μg/m³`" %}

{% include conditions/yaml_header.md %}

在 YAML 中，将此条件称为 `air_quality.is_so2_value`。基本示例如下：

{% example %}
condition: |
  condition: air_quality.is_so2_value
  target:
    entity_id: sensor.outdoor_so2
  options:
    threshold:
      type: above
      value:
        number: 40
        unit_of_measurement: "μg/m³"
    behavior: any
{% endexample %}

当室外 SO2 传感器读数高于 40 μg/m³ 时，此条件通过。

### YAML 中的选项

{% include conditions/threshold_value_options_yaml.md
   has_unit="true"
   unit_default="μg/m³"
   unit_example_entity="input_number.so2_alert_level"
   unit_example_value="20"
   threshold_required="true" %}

{% include conditions/targets.md entity_type="sulphur dioxide sensor" example="sensor.living_room_sulphur_dioxide" %}

{% include conditions/behavior.md %}

## 须知

{% include conditions/unavailable_targets.md entities="sensors" %}
- 有关其他污染物条件，请参阅[二氧化氮数值](/home-assistant/conditions/air_quality.is_no2_value/)和[臭氧数值](/home-assistant/conditions/air_quality.is_ozone_value/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：在早上出门前提醒你

如果你住在工业区附近，SO2 读数有时会在夜间骤升。此自动化会在早上 7:00 触发，并检查室外 SO2 水平。如果读数高于 40 μg/m³，你会收到一条建议你留在室内的通知。在空气清新的早晨，你可以不受打扰地出门。

- **触发器**：时间：07:00
- **条件**：二氧化硫数值
  - **目标**：室外 SO2 传感器
  - **阈值类型**：高于 40 μg/m³
  - **条件通过时**：任意
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "YAML example for a morning SO2 warning" %}

{% example %}
automation: |
  alias: "Morning SO2 warning"
  triggers:
    - trigger: time
      at: "07:00:00"
  conditions:
    - condition: air_quality.is_so2_value
      target:
        entity_id: sensor.outdoor_so2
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
        title: "SO2 is high outside"
        message: >
          Outdoor SO2 is above 40 μg/m³. Consider
          staying indoors this morning.
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
