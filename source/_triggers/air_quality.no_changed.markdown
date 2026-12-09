---
title: "一氧化氮水平变化"
trigger: air_quality.no_changed
domain: air_quality
description: "当一个或多个一氧化氮水平发生变化时触发。"
related_triggers:
  - air_quality.no_crossed_threshold
---

**一氧化氮水平变化**触发器（trigger）在一个或多个空气质量传感器上的一氧化氮（NO）读数发生变化后触发。一氧化氮是一种活性气体，主要由车辆发动机和燃烧过程产生。它在大气中会迅速转化为二氧化氮，并在烟雾形成中起关键作用。如果你住在繁忙的道路或十字路口附近，高峰时段的车流会使 NO 水平攀升，而这些污染物很容易通过打开的窗户渗入室内。

想象一下，你的家自动记录车道附近的污染模式，这样你就知道哪些时段应该关上窗户。使用此触发器来跟踪污染数据、启动通风或发送警报。使用阈值类型来筛选哪些变化对你的自动化（automation）有意义。

{% include triggers/ui_header.md %}

{% include triggers/threshold_changed_steps.md
   title="Nitrogen monoxide level changed"
   sensor="nitrogen monoxide sensor"
   areas="driveway or garage"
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

在 YAML 中，此触发器写作 `air_quality.no_changed`。一个基本示例如下：

{% example %}
trigger: |
  trigger: air_quality.no_changed
  target:
    entity_id: sensor.driveway_no
  options:
    threshold:
      type: above
      value:
        number: 10
        unit_of_measurement: "ppb"
{% endexample %}

只要车道 NO 传感器的读数变化为高于 10 ppb 的值，就会触发。若要在任何变化时触发，请使用 `type: any` 并省略 `value`。

### YAML 中的选项

{% include triggers/threshold_changed_options_yaml.md
   unit_phrase_yaml="literal number"
   has_unit="true"
   unit_label="concentration unit"
   unit_options_code="`ppb` or `μg/m³`"
   unit_default="ppb"
   unit_example_entity="input_number.no_alert_level"
   unit_example_value="40" %}

{% include triggers/targets.md entity_type="nitrogen monoxide sensor" example="sensor.living_room_nitrogen_monoxide" %}

## 须知

- 一氧化氮水平在繁忙道路附近和高峰时段会飙升。监测有助于你安排通风时间，避开交通污染高峰。
- 阈值类型控制哪些变化会触发触发器。使用 **Above**（高于）或 **Below**（低于）仅在新水平高于或低于某个值时触发，使用 **In range**（在范围内）仅在其处于某个范围内时触发，使用 **Outside range**（在范围外）仅在其超出某个范围时触发。使用 **Any change**（任何变化）则在每次变化时触发。
- 若只想在 NO 朝某个方向越过特定浓度时作出反应，请改用[一氧化氮水平越过阈值](/home-assistant/triggers/air_quality.no_crossed_threshold/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：记录路边污染变化

高峰时段的车流会使道路附近的 NO 水平飙升，了解其模式有助于你决定何时开窗或关窗。此自动化会在车道附近的一氧化氮水平变化为高于 10 ppb 的值时记录一条日志，帮助你发现长期的污染趋势。

- **触发器**：一氧化氮水平变化
  - **目标**：车道 NO 传感器
  - **阈值类型**：高于 10 ppb
- **动作**：Activity: Log activity

{% details "YAML example for NO pollution logging" %}

{% example %}
automation: |
  alias: "Log NO level changes"
  triggers:
    - trigger: air_quality.no_changed
      target:
        entity_id: sensor.driveway_no
      options:
        threshold:
          type: above
          value:
            number: 10
            unit_of_measurement: "ppb"
  actions:
    - action: logbook.log
      data:
        name: "Air quality"
        message: "Nitrogen monoxide level near the driveway is above 10 ppb."
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
