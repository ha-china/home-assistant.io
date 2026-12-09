---
title: "二氧化硫水平变化"
trigger: air_quality.so2_changed
domain: air_quality
description: "当一个或多个二氧化硫水平发生变化时触发。"
related_triggers:
  - air_quality.so2_crossed_threshold
---

**二氧化硫水平变化**触发器在一个或多个空气质量传感器的二氧化硫（SO2）读数发生变化后触发。二氧化硫是一种气味刺鼻的气体，由化石燃料（尤其是煤和石油）的燃烧、火山活动以及某些工业过程释放。它会刺激呼吸系统，并导致酸雨。如果您住在工业区、发电厂附近或火山活跃地区，SO2 水平值得密切关注。

想象一下，当工业烟羽飘向您的方向时，您的室外通风口自动关闭，让那些刺鼻的空气无法进入您的家中。使用此触发器来启动空气净化、关闭室外通风口或发送通知。使用阈值类型来筛选哪些变化对您的自动化有意义。

{% include triggers/ui_header.md %}

{% include triggers/threshold_changed_steps.md
   title="Sulphur dioxide level changed"
   sensor="sulphur dioxide sensor"
   areas="rooftop or garden"
   unit_phrase_ui="a fixed level"
   has_unit="true"
   unit_label="concentration unit"
   unit_options="ppb or μg/m³" %}

### 用户界面中的选项

{% include triggers/threshold_changed_options_ui.md
   unit_phrase_ui="a fixed level"
   has_unit="true"
   unit_label="concentration unit"
   unit_options_code="`ppb` or `μg/m³`" %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `air_quality.so2_changed`。一个基本示例如下：

{% example %}
trigger: |
  trigger: air_quality.so2_changed
  target:
    entity_id: sensor.rooftop_so2
  options:
    threshold:
      type: above
      value:
        number: 15
        unit_of_measurement: "ppb"
{% endexample %}

只要屋顶 SO2 传感器的读数变化为高于 15 ppb 的值，就会触发。若要在任何变化时触发，请使用 `type: any` 并省略 `value`。

### YAML 中的选项

{% include triggers/threshold_changed_options_yaml.md
   unit_phrase_yaml="literal number"
   has_unit="true"
   unit_label="concentration unit"
   unit_options_code="`ppb` or `μg/m³`"
   unit_default="ppb"
   unit_example_entity="input_number.so2_alert_level"
   unit_example_value="20" %}

{% include triggers/targets.md entity_type="sulphur dioxide sensor" example="sensor.living_room_sulphur_dioxide" %}

## 了解更多

- 二氧化硫水平在工业区、发电厂附近或火山活动地区最为值得关注。即使是中等程度的暴露也会刺激咽喉和肺部。
- 阈值类型控制哪些变化会触发该触发器。使用 **Above**（高于）或 **Below**（低于）仅在新水平高于或低于某个值时触发，使用 **In range**（在范围内）仅在其位于某个范围内时触发，使用 **Outside range**（在范围外）仅在其位于某个范围外时触发。使用 **Any change**（任何变化）则在每次变化时触发。
- 若只想在 SO2 朝某个方向越过特定浓度时做出反应，请改用[二氧化硫水平越过阈值](/home-assistant/triggers/air_quality.so2_crossed_threshold/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：SO2 升高时封闭房屋

如果您住在工业区或火山活跃地区附近，SO2 烟羽会在毫无预警的情况下飘来。当室外 SO2 水平变化为高于 15 ppb 的值时，此自动化会关闭电动通风口，让那些刺鼻的空气无法进入您的家中。

- **触发器**：二氧化硫水平变化
  - **目标**：屋顶 SO2 传感器
  - **阈值类型**：高于 15 ppb
- **动作**：关闭百叶窗（cover）

{% details "YAML example for SO2-driven vent closure" %}

{% example %}
automation: |
  alias: "Close vents on SO2 change"
  triggers:
    - trigger: air_quality.so2_changed
      target:
        entity_id: sensor.rooftop_so2
      options:
        threshold:
          type: above
          value:
            number: 15
            unit_of_measurement: "ppb"
  actions:
    - action: cover.close_cover
      target:
        entity_id: cover.fresh_air_vents
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
