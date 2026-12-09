---
title: "温度越过阈值"
trigger: temperature.crossed_threshold
domain: temperature
description: "当一个或多个温度读数越过阈值时触发。"
related_triggers:
  - temperature.changed
---

**温度越过阈值**（Temperature crossed threshold）触发器会在温度读数越过您定义的区域时触发。卧室传感器在寒冷夜晚降到 18°C 以下、客厅传感器在夏季升到 24°C 以上、读数进入目标舒适范围、或读数脱离该范围，这些情况都受支持。

使用**温度越过阈值**可以在温度变得不舒适时自动进行供暖或制冷、在房间状况偏离范围时提醒您，或协调响应特定温度级别的设备。

当您以多个实体（entity）为目标时，触发器的**触发时机**（Trigger when）选项控制其何时触发。

{% include triggers/ui_header.md %}

{% include triggers/threshold_crossed_steps.md
   title="Temperature crossed threshold"
   sensor="temperature sensor"
   areas="bedroom or living room"
   unit_phrase_ui="a fixed temperature"
   has_unit="true"
   unit_label="temperature unit"
   unit_options="°C or °F" %}

### 界面中的选项

{% include triggers/threshold_crossed_options_ui.md
   unit_phrase_ui="a fixed temperature"
   has_unit="true"
   unit_label="temperature unit"
   unit_options_code="`°C` or `°F`"
   unit_default="°C" %}

{% include triggers/yaml_header.md %}

在 YAML 中，**温度越过阈值**表示为 `temperature.crossed_threshold`。一个基本示例如下：

{% example %}
trigger: |
  trigger: temperature.crossed_threshold
  target:
    entity_id: sensor.living_room_temperature
  options:
    threshold:
      type: between
      value_min:
        number: 20
        unit_of_measurement: "°C"
      value_max:
        number: 22
        unit_of_measurement: "°C"
{% endexample %}

只要客厅温度传感器进入舒适范围（20 到 22°C），就会触发。

若要在读数离开舒适范围时触发（升到 22°C 以上或降到 20°C 以下）：

{% example %}
trigger: |
  trigger: temperature.crossed_threshold
  target:
    entity_id: sensor.living_room_temperature
  options:
    threshold:
      type: outside
      value_min:
        number: 20
        unit_of_measurement: "°C"
      value_max:
        number: 22
        unit_of_measurement: "°C"
{% endexample %}

### YAML 中的选项

{% include triggers/threshold_crossed_options_yaml.md
   unit_phrase_yaml="literal number"
   has_unit="true"
   unit_label="temperature unit"
   unit_options_code="`°C` or `°F`"
   unit_default="°C"
   unit_example_entity="input_number.max_comfort_temperature"
   unit_example_value="18" %}

{% include triggers/targets.md entity_type="temperature sensor, thermostat, water heater, or weather entity" example="sensor.living_room_temperature" %}

{% include triggers/behavior.md %}

## 良好实践

- 使用能提供当前温度的目标。气候（Climate）、热水器（water heater）和天气（weather）实体必须公开当前温度属性。没有有效温度值的实体会被自动排除。
- 您也可以使用温度设备类（device class）的传感器。
- **高于**（Above）和**低于**（Below）仅在越过的那一刻触发。一旦读数高于阈值，触发器不会再次触发，直到读数回落到阈值以下并再次向上越过。
- **在范围内**（In range，`between`）在读数从范围外移动到范围内时触发。**在范围外**（Outside range，`outside`）在读数从范围内越过任一边界时触发。
- 室内舒适温度范围通常为 20 到 22°C（68 到 72°F）。使用这些边界的**在范围外**，可在状况偏离舒适区域的那一刻触发。
- 如果您还想对两次越过之间的较小波动做出反应，可将此触发器与[温度变化](/home-assistant/triggers/temperature.changed/)配合使用。
- 所有温度值都会自动转换为您指定的单位。例如，如果您的传感器以华氏度报告，而您以摄氏度配置触发器，转换会自动进行。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：温度进入舒适范围时关闭气候系统

此自动化在温度进入舒适范围（20 到 22°C）的那一刻关闭客厅气候系统，在达到舒适条件后节省能源。

- **触发器**：温度越过阈值
  - **目标**：客厅温度传感器
  - **阈值类型**：在范围内（20-22°C）
- **动作**：将恒温器 HVAC 模式设置为（状态：off）

{% details "YAML example for turning off climate when comfortable" %}

{% example %}
automation: |
  alias: "Turn off climate when living room is comfortable"
  triggers:
    - trigger: temperature.crossed_threshold
      target:
        entity_id: sensor.living_room_temperature
      options:
        threshold:
          type: between
          value_min:
            number: 20
            unit_of_measurement: "°C"
          value_max:
            number: 22
            unit_of_measurement: "°C"
  actions:
    - action: climate.set_hvac_mode
      target:
        entity_id: climate.living_room
      data:
        hvac_mode: "off"
{% endexample %}

{% enddetails %}

### 自动化：卧室温度进入舒适范围时提醒

在开窗为闷热的卧室降温后，此自动化会在温度进入您偏好的舒适范围的那一刻提醒您，以便您关闭窗户。

- **触发器**：温度越过阈值
  - **目标**：卧室温度传感器
  - **阈值类型**：在范围内（20-22°C）
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "YAML example for comfort range entry alert" %}

{% example %}
automation: |
  alias: "Alert when bedroom temperature is comfortable"
  triggers:
    - trigger: temperature.crossed_threshold
      target:
        entity_id: sensor.bedroom_temperature
      options:
        threshold:
          type: between
          value_min:
            number: 20
            unit_of_measurement: "°C"
          value_max:
            number: 22
            unit_of_measurement: "°C"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Temperature Alert"
        message: >-
          Bedroom temperature reached {{ trigger.to_state.state }}°C.
          You can now close the windows.
{% endexample %}

{% enddetails %}

### 自动化：使用延迟防止误触发

为避免开关门窗时短暂温度波动导致的误触发，请添加**至少持续**（For at least）延迟。此自动化仅在温度低于 18°C 持续 5 分钟后才会触发。

- **触发器**：温度越过阈值
  - **目标**：客厅温度传感器
  - **阈值类型**：低于（18°C）
  - **至少持续**：5 分钟
- **动作**：将恒温器 HVAC 模式设置为（状态：heat）

{% details "YAML example with delay to prevent false triggers" %}

{% example %}
automation: |
  alias: "Turn on heating when consistently cold"
  triggers:
    - trigger: temperature.crossed_threshold
      target:
        entity_id: sensor.living_room_temperature
      options:
        threshold:
          type: below
          value:
            number: 18
            unit_of_measurement: "°C"
        for: "00:05:00"
  actions:
    - action: climate.set_hvac_mode
      target:
        entity_id: climate.living_room
      data:
        hvac_mode: heat
{% endexample %}

{% enddetails %}

### 自动化：基于可调节的舒适温度触发供暖

当温度低于您的个人舒适阈值时触发供暖。使用数字辅助元素（helper）作为阈值，这样您可以通过界面轻松调整它，而无需编辑自动化。

- **触发器**：温度越过阈值
  - **目标**：客厅温度传感器
  - **阈值类型**：低于（实体：舒适温度阈值）
- **动作**：将恒温器 HVAC 模式设置为（状态：heat）

{% details "YAML example for using a number helper as threshold" %}

{% example %}
automation: |
  alias: "Turn on heating when crossing below comfort threshold"
  triggers:
    - trigger: temperature.crossed_threshold
      target:
        entity_id: sensor.living_room_temperature
      options:
        threshold:
          type: below
          value:
            entity: input_number.comfort_temperature_threshold
  actions:
    - action: climate.set_hvac_mode
      target:
        entity_id: climate.living_room
      data:
        hvac_mode: heat
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}
{% include triggers/related.md %}
