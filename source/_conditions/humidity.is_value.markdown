---
title: "相对湿度"
condition: humidity.is_value
domain: humidity
description: "测试一个或多个实体的相对湿度。"
---

当湿度读数达到您定义的阈值时，**相对湿度**条件通过。您可以检查湿度是高于、低于还是在特定范围内。该条件适用于湿度传感器、气候设备、加湿器和天气实体。使用它可以让自动化仅在卧室感觉太潮湿时运行，或者仅在空气干燥到需要关注时运行。

当您针对多个实体时，条件的**条件通过条件**（Condition passes if）选项控制检查结果的组合方式。您可以要求任意一个目标实体达到阈值，也可以要求所有实体都达到阈值。

{% include conditions/ui_header.md %}

{% include conditions/threshold_value_steps.md
   title="Relative humidity"
   sensor="humidity sensor"
   areas="bedroom or bathroom"
   value_long="a fixed percentage directly, for example `65` for 65%" %}

### 用户界面中的选项

{% include conditions/threshold_value_options_ui.md
   value_short="a fixed percentage (0–100)" %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `humidity.is_value`。一个基本示例如下：

{% example %}
condition: |
  condition: humidity.is_value
  target:
    entity_id: sensor.bedroom_humidity
  options:
    threshold:
      type: above
      value:
        number: 60
    behavior: any
{% endexample %}

当卧室湿度传感器读数高于 60% 时通过。

要检查湿度是否保持在某个水平以下：

{% example %}
condition: |
  condition: humidity.is_value
  target:
    area_id: basement
  options:
    threshold:
      type: below
      value:
        number: 40
    behavior: all
{% endexample %}

当地下室区域的所有湿度传感器读数都低于 40% 时通过。

要检查湿度是否保持在舒适范围内：

{% example %}
condition: |
  condition: humidity.is_value
  target:
    entity_id:
      - sensor.bedroom_humidity
      - sensor.bathroom_humidity
  options:
    threshold:
      type: between
      value_min:
        number: 40
      value_max:
        number: 60
    behavior: any
{% endexample %}

当至少一个湿度传感器读数在 40% 到 60% 之间时通过。

要检查湿度是否在某个范围之外：

{% example %}
condition: |
  condition: humidity.is_value
  target:
    entity_id: sensor.bedroom_humidity
  options:
    threshold:
      type: outside
      value_min:
        number: 40
      value_max:
        number: 60
{% endexample %}

当卧室湿度传感器读数低于 40% 或高于 60% 时通过。

要使用数字辅助元素（number helper）作为动态阈值，无需编辑自动化即可调整：

{% example %}
condition: |
  condition: humidity.is_value
  target:
    entity_id: sensor.bedroom_humidity
  options:
    threshold:
      type: above
      value:
        entity: input_number.humidity_alert_threshold
    behavior: any
{% endexample %}

当卧室湿度传感器读数高于数字辅助元素的值时通过。

### YAML 中的选项

{% include conditions/threshold_value_options_yaml.md
   range_note="0–100"
   number_final="a percentage value (0–100)"
   threshold_required="true"
   entity_unit="`%`" %}

{% include conditions/targets.md entity_type="humidity sensor, thermostat, humidifier, or weather entity" example="sensor.bathroom_humidity" %}

{% include conditions/behavior.md %}

## 了解更多

- 目标必须是湿度传感器，或提供当前湿度读数的气候、加湿器或天气实体。
{% include conditions/unavailable_targets.md %}
- 湿度以百分比表示。室内舒适度一般在 40% 到 60% 之间。低于 30% 通常会感觉干燥，并可能刺激呼吸道。高于 65% 可能滋生霉菌和尘螨。
- 此条件检查实体的_当前_湿度读数，而不是其目标设定值。要检查加湿器的目标设定值，请使用[加湿器目标湿度](/home-assistant/conditions/humidifier.is_target_humidity/)条件。
- 当您使用传感器作为动态阈值时，其值在条件运行时读取。阈值不会被持续跟踪；它会在自动化每次触发时重新评估。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：房间太潮湿时运行除湿机

当卧室湿度传感器读数高于 65% 时，打开除湿机，使湿度恢复到舒适范围。该条件可防止在空气已经足够干燥时运行除湿机。

- **触发器**：时间模式：每 15 分钟
- **条件**：相对湿度（高于 65%）
  - **目标**：卧室湿度传感器
  - **条件通过条件**：任意
- **动作**：打开开关
  - **目标**：switch.bedroom_dehumidifier

{% details "YAML example for running a dehumidifier when humidity is high" %}

{% example %}
automation: |
  alias: "Run dehumidifier when bedroom is too damp"
  triggers:
    - trigger: time_pattern
      minutes: "/15"
  conditions:
    - condition: humidity.is_value
      target:
        entity_id:
          - sensor.bedroom_humidity
          - sensor.closet_humidity
      options:
        threshold:
          type: above
          value:
            number: 65
        behavior: any
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.bedroom_dehumidifier
{% endexample %}

{% enddetails %}

### 自动化：空气太干燥时发送警报

在午夜检查客厅湿度。如果已降至 30% 以下，发送通知，以便您在睡觉前打开加湿器。

- **触发器**：时间：00:00
- **条件**：相对湿度（低于 30%）
  - **目标**：客厅湿度传感器
  - **条件通过条件**：任意
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "YAML example for a low humidity alert" %}

{% example %}
automation: |
  alias: "Alert when living room air is too dry"
  triggers:
    - trigger: time
      at: "00:00:00"
  conditions:
    - condition: humidity.is_value
      target:
        area_id: living_room
      options:
        threshold:
          type: below
          value:
            number: 30
        behavior: all
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          The living room humidity is below 30%.
          Consider switching on the humidifier.
{% endexample %}

{% enddetails %}

### 自动化：根据舒适范围调整加湿器

每 15 分钟检查一次卧室湿度是否超出您的个人舒适范围。使用数字辅助元素设置范围，这样您可以通过用户界面轻松调整，而无需编辑自动化。

- **触发器**：时间模式：每 15 分钟
- **条件**：相对湿度（范围之外，使用数字辅助元素）
  - **目标**：卧室湿度传感器
  - **条件通过条件**：任意
- **动作**：打开开关
  - **目标**：switch.bedroom_humidifier

{% details "YAML example for using number helpers as threshold" %}

{% example %}
automation: |
  alias: "Turn on humidifier when outside comfort range"
  triggers:
    - trigger: time_pattern
      minutes: "/15"
  conditions:
    - condition: humidity.is_value
      target:
        entity_id: sensor.bedroom_humidity
      options:
        threshold:
          type: outside
          value_min:
            entity: input_number.comfort_humidity_min
          value_max:
            entity: input_number.comfort_humidity_max
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.bedroom_humidifier
{% endexample %}

{% enddetails %}

### 自动化：室内湿度超过室外湿度时运行通风扇

每 15 分钟检查一次客厅是否比室外空气更潮湿。如果是，打开通风，让更干燥的空气进入。室外湿度传感器作为实时阈值，因此条件始终比较两个当前读数。

- **触发器**：时间模式：每 15 分钟
- **条件**：相对湿度（高于，实体：室外湿度传感器）
  - **目标**：客厅湿度传感器
  - **条件通过条件**：任意
- **动作**：打开开关
  - **目标**：switch.ventilation_fan

{% details "YAML example for comparing indoor to outdoor humidity" %}

{% example %}
automation: |
  alias: "Ventilate when indoor humidity exceeds outdoor"
  triggers:
    - trigger: time_pattern
      minutes: "/15"
  conditions:
    - condition: humidity.is_value
      target:
        entity_id: sensor.living_room_humidity
      options:
        threshold:
          type: above
          value:
            entity: sensor.outdoor_humidity
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.ventilation_fan
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
