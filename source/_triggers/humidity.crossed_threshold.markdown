---
title: "相对湿度越过阈值"
trigger: humidity.crossed_threshold
domain: humidity
description: "当一个或多个相对湿度值越过阈值时触发。"
related_triggers:
  - humidity.changed
---

**相对湿度越过阈值**（Relative humidity crossed threshold）触发器会在湿度读数越过您定义的区域时触发。支持的场景包括：浴室传感器在淋浴后超过 70%、地下室传感器在干燥的冬季低于 30%、读数进入目标舒适范围，或读数脱离该范围。

使用**相对湿度越过阈值**可以在空气过于潮湿时自动开启通风、在敏感房间的条件偏离范围时提醒您，或协调响应特定湿度水平的设备。

当您针对多个实体时，触发器的**触发时机**（Trigger when）选项控制其何时触发。

{% include triggers/ui_header.md %}

{% include triggers/threshold_crossed_steps.md
   title="Relative humidity crossed threshold"
   sensor="humidity sensor"
   areas="bathroom or basement"
   unit_phrase_ui="a fixed percentage (0–100%)" %}

### 界面中的选项

{% include triggers/threshold_crossed_options_ui.md
   unit_phrase_ui="a fixed percentage (0–100%)" %}

{% include triggers/yaml_header.md %}

在 YAML 中，**相对湿度越过阈值**被称为 `humidity.crossed_threshold`。一个基本示例如下：

{% example %}
trigger: |
  trigger: humidity.crossed_threshold
  target:
    entity_id: sensor.bedroom_humidity
  options:
    threshold:
      type: between
      value_min:
        number: 40
      value_max:
        number: 60
{% endexample %}

只要卧室湿度传感器进入舒适范围（40% 到 60%），就会触发。

要在读数离开舒适范围（高于 60% 或低于 40%）时触发：

{% example %}
trigger: |
  trigger: humidity.crossed_threshold
  target:
    entity_id:
      - sensor.bedroom_humidity
      - sensor.bathroom_humidity
  options:
    threshold:
      type: outside
      value_min:
        number: 40
      value_max:
        number: 60
    behavior: each
{% endexample %}

只要任一湿度传感器越过舒适范围之外，就会触发。

要使用数字辅助元素（number helper）作为动态阈值，无需编辑自动化即可调整：

{% example %}
trigger: |
  trigger: humidity.crossed_threshold
  target:
    label_id: humidity_sensors
  options:
    threshold:
      type: above
      value:
        entity: input_number.humidity_alert_threshold
    behavior: first
{% endexample %}

当带有 `humidity_sensors` 标签的第一个湿度传感器越过数字辅助元素中设置的阈值时触发。

### YAML 中的选项

{% include triggers/threshold_crossed_options_yaml.md
   unit_phrase_yaml="literal percentage 0–100"
   example_value="70" %}

{% include triggers/targets.md entity_type="humidity sensor, thermostat, humidifier, or weather entity" example="sensor.bathroom_humidity" %}

{% include triggers/behavior.md %}

## 背景知识

- 使用气候（climate）实体、加湿器实体、天气实体，或带有湿度设备类别的传感器。
- 气候、加湿器和天气实体必须公开当前湿度（current humidity）属性。
- **高于**（Above）和**低于**（Below）仅在越过的那一刻触发。一旦读数高于阈值，触发器不会再次触发，直到读数回落到阈值以下并再次向上越过。
- **在范围内**（In range）（`between`）在读数从范围外移动到范围内时触发。**在范围外**（Outside range）（`outside`）在读数从范围内移动并越过任一边界时触发。
- 室内舒适的湿度范围通常为 40% 到 60%。使用带有这些边界的**在范围外**，在条件偏离舒适区域的瞬间触发。
- 如果您还想对两次越过之间的较小波动做出反应，请将此触发器与[相对湿度变化](/home-assistant/triggers/humidity.changed/)搭配使用。
- 在后续条件中将此触发器与[相对湿度](/home-assistant/conditions/humidity.is_value/)搭配使用，以再次确认最终状态。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：浴室过于潮湿时打开浴室风扇

淋浴后，浴室湿度可能迅速上升。此自动化在湿度超过 70% 的瞬间打开浴室风扇。

- **触发器**：相对湿度越过阈值
  - **目标**：浴室湿度传感器
  - **阈值类型**：高于 70%
  - **触发时机**：每个
- **动作**：打开风扇
  - **目标**：fan.bathroom

{% details "YAML example for bathroom humidity ventilation" %}

{% example %}
automation: |
  alias: "Ventilate bathroom on high humidity"
  triggers:
    - trigger: humidity.crossed_threshold
      target:
        entity_id: sensor.bathroom_humidity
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

### 自动化：地下室湿度超出范围时发出警报

通过在传感器越过可能表明存在潮湿问题的水平时发送通知，让地下室保持健康的湿度水平。

- **触发器**：相对湿度越过阈值
  - **目标**：地下室湿度传感器
  - **阈值类型**：高于 60%
  - **触发时机**：每个
  - **至少持续**：00:10:00
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "YAML example for a basement humidity alert" %}

{% example %}
automation: |
  alias: "Alert on basement humidity"
  triggers:
    - trigger: humidity.crossed_threshold
      target:
        area_id: basement
      options:
        threshold:
          type: above
          value:
            number: 60
        behavior: each
        for: "00:10:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Basement humidity crossed 60%."
{% endexample %}

{% enddetails %}

### 自动化：根据可调节的舒适度水平触发加湿器

当湿度低于您的个人舒适阈值时触发加湿器。使用数字辅助元素作为阈值，这样您可以通过界面轻松调整，而无需编辑自动化。

- **触发器**：相对湿度越过阈值
  - **目标**：卧室湿度传感器
  - **阈值类型**：低于（实体：舒适湿度阈值）
- **动作**：打开开关
  - **目标**：switch.bedroom_humidifier

{% details "YAML example for using a number helper as threshold" %}

{% example %}
automation: |
  alias: "Turn on humidifier when crossing below comfort threshold"
  triggers:
    - trigger: humidity.crossed_threshold
      target:
        entity_id: sensor.bedroom_humidity
      options:
        threshold:
          type: below
          value:
            entity: input_number.comfort_humidity_threshold
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.bedroom_humidifier
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
