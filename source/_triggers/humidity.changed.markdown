---
title: "相对湿度变化"
trigger: humidity.changed
domain: humidity
description: "当一个或多个相对湿度值发生变化时触发。"
related_triggers:
  - humidity.crossed_threshold
---

**相对湿度变化**触发器在湿度读数发生变化后触发。淋浴后浴室的湿度会缓慢上升，温室中的湿度会在夜间攀升，而在干燥的午后阳光暴晒时湿度会下降。使用阈值类型来筛选哪些变化对你的自动化有意义。

阈值类型控制新读数必须落在什么范围内触发器才会触发。你可以要求新值高于某个水平、低于某个水平、在某个范围内，或在某个范围之外。你也可以选择**任意变化**，在任何变化时都触发。

使用**相对湿度变化**来记录湿度趋势、当房间空气明显变得更潮湿时触发风扇，或在传感器读数出现可能预示问题的变化时提醒你。

{% include triggers/ui_header.md %}

{% include triggers/threshold_changed_steps.md
   title="Relative humidity changed"
   sensor="humidity sensor"
   areas="bathroom or bedroom"
   unit_phrase_ui="a fixed percentage (0–100%)" %}

### 用户界面中的选项

{% include triggers/threshold_changed_options_ui.md
   unit_phrase_ui="a fixed percentage (0–100%)" %}

{% include triggers/yaml_header.md %}

在 YAML 中，**相对湿度变化**表示为 `humidity.changed`。一个基本示例如下：

{% example %}
trigger: |
  trigger: humidity.changed
  target:
    entity_id: sensor.bedroom_humidity
  options:
    threshold:
      type: above
      value:
        number: 5
{% endexample %}

只要卧室湿度传感器的读数变为高于 5% 的值，就会触发。若要在任何变化时触发（无论方向或数值如何），请使用 `type: any` 并省略 `value`。

若只在新读数处于舒适范围内时触发：

{% example %}
trigger: |
  trigger: humidity.changed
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
{% endexample %}

只要任一湿度传感器变为舒适范围（40-60%）内的值，就会触发。

若只在新读数超出舒适范围时触发：

{% example %}
trigger: |
  trigger: humidity.changed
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

若要使用数字辅助元素（number helper）作为动态阈值，无需编辑自动化即可调整：

{% example %}
trigger: |
  trigger: humidity.changed
  target:
    entity_id: sensor.bedroom_humidity
  options:
    threshold:
      type: above
      value:
        entity: input_number.humidity_alert_threshold
{% endexample %}

若要监控某个区域内的所有湿度传感器，并在任一传感器变化到舒适范围之外时触发：

{% example %}
trigger: |
  trigger: humidity.changed
  target:
    area_id: basement
  options:
    threshold:
      type: outside
      value_min:
        number: 40
      value_max:
        number: 60
{% endexample %}

只要地下室区域内的任一湿度传感器变为 40-60% 范围之外的值，就会触发。

### YAML 中的选项

{% include triggers/threshold_changed_options_yaml.md
   unit_phrase_yaml="literal percentage 0–100" %}

{% include triggers/targets.md entity_type="humidity sensor, thermostat, humidifier, or weather entity" example="sensor.bathroom_humidity" %}

## 背景知识

- 使用气候（climate）实体、加湿器实体、天气实体，或带有湿度设备类别的传感器。
- 气候、加湿器和天气实体必须公开当前湿度属性。
- 阈值类型只检查新值，而不检查变化的方向。使用**高于**时，只要新值高于阈值，无论数值是上升还是下降，触发器都会响应。例如，使用**高于** 60% 时，从 75% 变为 65% 也会使触发器响应。**低于**、**在范围内**和**在范围外**的工作方式相同。
- 使用**任意变化**可在每次变化时触发，无论方向或新值落在何处。
- 若只在湿度首次越过特定水平时响应，请改用[相对湿度越过阈值](/home-assistant/triggers/humidity.crossed_threshold/)。
- 将此触发器与后续条件中的[相对湿度](/home-assistant/conditions/humidity.is_value/)配合使用，以在继续自动化之前验证读数是否满足阈值。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：淋浴后运行浴室风扇

淋浴后，浴室的湿度会迅速飙升。此自动化在任一浴室湿度传感器升至 70% 以上时打开浴室风扇，防止房间变得潮湿。

- **触发器**：相对湿度变化
  - **目标**：浴室和淋浴间湿度传感器
  - **阈值类型**：高于 70%
- **动作**：打开风扇
  - **目标**：fan.bathroom

{% details "YAML example for a post-shower bathroom fan" %}

{% example %}
automation: |
  alias: "Run bathroom fan on humidity spike"
  triggers:
    - trigger: humidity.changed
      target:
        entity_id:
          - sensor.bathroom_humidity
          - sensor.shower_humidity
      options:
        threshold:
          type: above
          value:
            number: 70
  actions:
    - action: fan.turn_on
      target:
        entity_id: fan.bathroom
{% endexample %}

{% enddetails %}

### 自动化：记录温室中的湿度变化

通过在读数变化时发送通知，跟踪温室中的湿度在一天中的变化幅度。

- **触发器**：相对湿度变化
  - **目标**：温室湿度传感器
  - **阈值类型**：任意变化
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "YAML example for greenhouse humidity logging" %}

{% example %}
automation: |
  alias: "Log greenhouse humidity changes"
  triggers:
    - trigger: humidity.changed
      target:
        entity_id: sensor.greenhouse_humidity
      options:
        threshold:
          type: any
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Greenhouse humidity changed significantly."
{% endexample %}

{% enddetails %}

### 自动化：湿度变化超过舒适水平时提醒

每当卧室湿度变化到超过你个人舒适阈值时发送通知。使用数字辅助元素作为阈值，以便你可以通过用户界面轻松调整你偏好的水平。

- **触发器**：相对湿度变化
  - **目标**：卧室湿度传感器
  - **阈值类型**：高于（实体：舒适湿度阈值）
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "YAML example for using a number helper as threshold" %}

{% example %}
automation: |
  alias: "Alert when humidity changes above comfort level"
  triggers:
    - trigger: humidity.changed
      target:
        entity_id: sensor.bedroom_humidity
      options:
        threshold:
          type: above
          value:
            entity: input_number.comfort_humidity_threshold
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >-
          Bedroom humidity is now {{ trigger.to_state.state }}%, above
          your comfort threshold.
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
