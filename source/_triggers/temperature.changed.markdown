---
title: "温度变化"
trigger: temperature.changed
domain: temperature
description: "当一个或多个温度读数发生变化时触发。"
related_triggers:
  - temperature.crossed_threshold
---

**温度变化**触发器在温度读数发生变化后触发。温度会随着供暖或制冷系统的启停而逐渐变化，在午后阳光照射房间时升高，或在夜间下降。使用阈值类型来筛选哪些变化对你的自动化有意义。

使用**温度变化**来记录温度趋势，在房间温度发生明显变化时触发供暖或制冷，或在传感器读数出现可能预示问题的变化时向你发出提醒。

{% include triggers/ui_header.md %}

{% include triggers/threshold_changed_steps.md
   title="Temperature changed"
   sensor="temperature sensor"
   areas="bedroom or living room"
   unit_phrase_ui="a fixed temperature"
   has_unit="true"
   unit_label="temperature unit"
   unit_options="°C or °F" %}

### 界面中的选项

{% include triggers/threshold_changed_options_ui.md
   unit_phrase_ui="a fixed temperature"
   has_unit="true"
   unit_label="temperature unit"
   unit_options_code="`°C` or `°F`"
   unit_default="°C" %}

{% include triggers/yaml_header.md %}

在 YAML 中，**温度变化**表示为 `temperature.changed`。一个基本示例如下：

{% example %}
trigger: |
  trigger: temperature.changed
  target:
    entity_id: sensor.living_room_temperature
  options:
    threshold:
      type: above
      value:
        number: 20
        unit_of_measurement: "°C"
{% endexample %}

只要客厅温度传感器的读数变为高于 20°C 的值，就会触发。若要在任何变化时触发（无论方向或数值如何），请使用 `type: any` 并省略 `value`。

若只在新读数处于舒适范围内时触发：

{% example %}
trigger: |
  trigger: temperature.changed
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

若只在新读数超出舒适范围时触发：

{% example %}
trigger: |
  trigger: temperature.changed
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

{% include triggers/threshold_changed_options_yaml.md
   unit_phrase_yaml="literal number"
   has_unit="true"
   unit_label="temperature unit"
   unit_options_code="`°C` or `°F`"
   unit_default="°C"
   unit_example_entity="input_number.comfort_temperature_min"
   unit_example_value="24" %}

{% include triggers/targets.md entity_type="temperature sensor, thermostat, water heater, or weather entity" example="sensor.living_room_temperature" %}

## 良好实践

- 使用提供当前温度的目标。气候（climate）、热水器（water heater）和天气（weather）实体必须公开当前温度属性。没有有效温度值的实体会被自动排除。
- 你也可以使用温度设备类（device class）的传感器。
- 阈值类型只检查新值，而不检查变化的方向。使用**高于**时，只要新值高于阈值，触发器就会对每次变化做出反应，无论数值是上升还是下降。例如，使用**高于** 20°C 时，从 25°C 变为 22°C 也会使触发器做出反应。**低于**、**在范围内**和**在范围外**的工作方式相同。
- 使用**任何变化**可在每次变化时触发，无论方向或新值落在何处。
- 若只在温度首次越过特定水平时做出反应，请改用[温度越过阈值](/home-assistant/triggers/temperature.crossed_threshold/)。
- 所有温度值都会自动转换为你指定的单位。例如，如果你的传感器以华氏度报告，但你以摄氏度配置触发器，转换会自动进行。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：当温度离开舒适范围时开启供暖或制冷

当客厅温度变化到舒适范围（20 至 22°C）之外的值时，此自动化会开启供暖或制冷以恢复舒适的环境。

- **触发器**：温度变化
  - **目标**：客厅温度传感器
  - **阈值类型**：在范围外（20-22°C）
- **动作**：设置恒温器的 HVAC 模式（状态：cool）

{% details "YAML example for climate control when outside comfort range" %}

{% example %}
automation: |
  alias: "Adjust climate when living room is uncomfortable"
  triggers:
    - trigger: temperature.changed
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
  actions:
    - if:
        - condition: template
          value_template: "{{ trigger.to_state.state | float < 20 }}"
      then:
        - action: climate.set_hvac_mode
          target:
            entity_id: climate.living_room
          data:
            hvac_mode: heat
      else:
        - action: climate.set_hvac_mode
          target:
            entity_id: climate.living_room
          data:
            hvac_mode: cool
{% endexample %}

{% enddetails %}

### 自动化：当温度离开舒适范围时发出提醒

当任何房间的温度偏离 20 至 22°C 的舒适范围时，此自动化会发送通知，帮助你在家中保持一致的环境条件。

- **触发器**：温度变化
  - **目标**：所有温度传感器（标签）
  - **阈值类型**：在范围外（20-22°C）
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "YAML example for comfort range alert" %}

{% example %}
automation: |
  alias: "Alert when temperature leaves comfort range"
  triggers:
    - trigger: temperature.changed
      target:
        label_id: temperature_sensors
      options:
        threshold:
          type: outside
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
        message: >
          Temperature in {{ trigger.to_state.name }} is {{ trigger.to_state.state }}°C.
          Comfortable range is 20-22°C.
{% endexample %}

{% enddetails %}

### 自动化：当温度进入舒适范围时发出提醒

每当卧室温度变化到你个人舒适范围内的水平时，发送通知。使用数字辅助元素（number helper）作为范围边界，这样你就可以通过界面轻松调整你偏好的温度。

- **触发器**：温度变化
  - **目标**：卧室温度传感器
  - **阈值类型**：在范围内（实体：舒适温度最小值和最大值）
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "YAML example for using number helpers as threshold" %}

{% example %}
automation: |
  alias: "Alert when temperature enters comfort range"
  triggers:
    - trigger: temperature.changed
      target:
        entity_id: sensor.bedroom_temperature
      options:
        threshold:
          type: between
          value_min:
            entity: input_number.comfort_temperature_min
          value_max:
            entity: input_number.comfort_temperature_max
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Bedroom temperature is now {{ trigger.to_state.state }}°C, within your comfort range."
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}
{% include triggers/related.md %}
