---
title: "臭氧值"
condition: air_quality.is_ozone_value
domain: air_quality
description: "测试一个或多个实体的臭氧水平。"
related_conditions:
  - air_quality.is_no2_value
  - air_quality.is_voc_value
---

当臭氧（O3）传感器的读数达到特定水平时，**臭氧值**条件即通过。地面臭氧是雾霾的主要成分之一，常在炎热的晴天下午急剧升高。此条件可帮助你的自动化做出更明智的通风决策：在雾霾警报期间保持窗户关闭，而在臭氧读数降至舒适水平后允许新鲜空气进入。

{% include conditions/ui_header.md %}

{% include conditions/threshold_value_steps.md
   title="Ozone value"
   sensor="ozone sensor"
   areas="garden or living room"
   value_long="a fixed level directly, for example `100`"
   has_unit="true"
   unit_label="concentration unit"
   unit_options="ppb, ppm, or μg/m³" %}

### 界面中的选项

{% include conditions/threshold_value_options_ui.md
   value_short="a fixed level"
   has_unit="true"
   unit_label="concentration unit"
   unit_options_code="`ppb`, `ppm`, or `μg/m³`" %}

{% include conditions/yaml_header.md %}

在 YAML 中，将此条件称为 `air_quality.is_ozone_value`。一个基本示例如下：

{% example %}
condition: |
  condition: air_quality.is_ozone_value
  target:
    entity_id: sensor.outdoor_ozone
  options:
    threshold:
      type: above
      value:
        number: 100
        unit_of_measurement: "μg/m³"
    behavior: any
{% endexample %}

当室外臭氧传感器读数高于 100 μg/m³ 时，此条件通过。

### YAML 中的选项

{% include conditions/threshold_value_options_yaml.md
   has_unit="true"
   unit_default="μg/m³"
   unit_example_entity="input_number.ozone_alert_level"
   unit_example_value="120"
   threshold_required="true" %}

{% include conditions/targets.md entity_type="ozone sensor" example="sensor.living_room_ozone" %}

{% include conditions/behavior.md %}

## 须知

{% include conditions/unavailable_targets.md entities="sensors" %}
- 臭氧水平通常在炎热的晴天下午达到峰值。可将此条件与基于时间的触发器配合使用，在这些时段限制室外通风。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅当臭氧足够低时，才在下午开窗

在炎热的夏日，臭氧会在整个下午逐渐累积，并在下午 3 点左右达到峰值。此自动化会在该时间触发，并检查室外臭氧是否高于 100 μg/m³。如果读数仍然偏高，窗户将保持关闭，你会收到一条说明原因的通知。在臭氧较低、有微风的天气里，此自动化不会执行任何操作，你可以像往常一样享受新鲜空气。

- **触发器**：时间：15:00
- **条件**：臭氧值
  - **目标**：室外臭氧传感器
  - **阈值类型**：高于 100 μg/m³
  - **条件通过条件**：任意
- **动作**：关闭窗帘
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "在高臭氧下午保持窗户关闭的 YAML 示例" %}

{% example %}
automation: |
  alias: "Keep windows shut on high ozone afternoons"
  triggers:
    - trigger: time
      at: "15:00:00"
  conditions:
    - condition: air_quality.is_ozone_value
      target:
        entity_id: sensor.outdoor_ozone
      options:
        threshold:
          type: above
          value:
            number: 100
            unit_of_measurement: "μg/m³"
        behavior: any
  actions:
    - action: cover.close_cover
      target:
        area_id: living_room
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Ozone is high outside"
        message: >
          Outdoor ozone is above 100 μg/m³. Windows
          are staying closed this afternoon.
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
