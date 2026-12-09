---
title: "臭氧浓度变化"
trigger: air_quality.ozone_changed
domain: air_quality
description: "当一个或多个臭氧浓度发生变化时触发。"
related_triggers:
  - air_quality.ozone_crossed_threshold
---

**臭氧浓度变化**（Ozone level changed）触发器在一个或多个空气质量传感器的臭氧（O3）读数发生变化后触发。地面臭氧是阳光与车辆和工业污染物反应形成的。它是烟雾的主要成分，往往在炎热晴朗的午后达到峰值。如果你喜欢在温暖的日子里开窗，臭氧监测可以帮助你判断室外空气是否真的比室内更好。

想象一下，在炎热的夏日午后，由于臭氧浓度发生变化，你的 HVAC 系统切换到内循环模式，让你的家人保持舒适，同时不会把烟雾污染的空气吸入室内。使用此触发器可以在臭氧读数变化时关闭窗户、暂停室外通风或发送健康提醒。使用阈值类型来筛选哪些变化对你的自动化有意义。

{% include triggers/ui_header.md %}

{% include triggers/threshold_changed_steps.md
   title="Ozone level changed"
   sensor="ozone sensor"
   areas="backyard or living room"
   unit_phrase_ui="a fixed level"
   has_unit="true"
   unit_label="concentration unit"
   unit_options="ppb, ppm, or μg/m³" %}

### 用户界面中的选项

{% include triggers/threshold_changed_options_ui.md
   unit_phrase_ui="a fixed level"
   has_unit="true"
   unit_label="concentration unit"
   unit_options_code="`ppb`, `ppm`, or `μg/m³`" %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `air_quality.ozone_changed`。一个基本示例如下：

{% example %}
trigger: |
  trigger: air_quality.ozone_changed
  target:
    entity_id: sensor.backyard_ozone
  options:
    threshold:
      type: above
      value:
        number: 50
        unit_of_measurement: "ppb"
{% endexample %}

只要后院臭氧传感器的读数变化为高于 50 ppb 的值，就会触发。若要在任何变化时触发，请使用 `type: any` 并省略 `value`。

### YAML 中的选项

{% include triggers/threshold_changed_options_yaml.md
   unit_phrase_yaml="literal number"
   has_unit="true"
   unit_label="concentration unit"
   unit_options_code="`ppb`, `ppm`, or `μg/m³`"
   unit_default="ppb"
   unit_example_entity="input_number.ozone_alert_level"
   unit_example_value="70" %}

{% include triggers/targets.md entity_type="ozone sensor" example="sensor.living_room_ozone" %}

## 了解更多

- 臭氧浓度在温暖、晴朗且少风的日子里最高。监测可以帮助你决定何时关闭窗户并依靠室内过滤。
- 阈值类型控制哪些变化会触发触发器。使用**高于**（Above）或**低于**（Below）仅在新浓度高于或低于某个值时触发，使用**在范围内**（In range）仅在其处于某个范围内时触发，使用**在范围外**（Outside range）仅在其超出某个范围时触发。使用**任何变化**（Any change）则在每次变化时触发。
- 若只想在臭氧朝某个方向越过特定浓度时作出反应，请改用[臭氧浓度越过阈值](/home-assistant/triggers/air_quality.ozone_crossed_threshold/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：臭氧变化时暂停新风引入

在炎热的夏日午后，地面臭氧恰好在你最想要新鲜空气的时候达到峰值。此自动化在室外臭氧读数变化为高于 50 ppb 的值时，将 HVAC 系统切换到内循环模式，从而停止把烟雾污染的空气吸入室内。

- **触发器**：臭氧浓度变化
  - **目标**：室外臭氧传感器
  - **阈值类型**：高于 50 ppb
- **动作**：设置恒温器预设模式

{% details "YAML example for ozone-driven HVAC recirculation" %}

{% example %}
automation: |
  alias: "Recirculate on ozone change"
  triggers:
    - trigger: air_quality.ozone_changed
      target:
        entity_id: sensor.backyard_ozone
      options:
        threshold:
          type: above
          value:
            number: 50
            unit_of_measurement: "ppb"
  actions:
    - action: climate.set_preset_mode
      target:
        entity_id: climate.hvac
      data:
        preset_mode: "recirculate"
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
