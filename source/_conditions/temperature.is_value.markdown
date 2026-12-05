---
title: "温度值"
condition: temperature.is_value
domain: temperature
description: "测试温度值是否高于阈值、低于阈值，或在某个数值范围内。"
---

当温度读数满足您定义的阈值时，**温度值**条件通过。您可以检查温度是否高于、低于或在特定范围内。该条件适用于温度传感器、气候设备、热水器以及天气实体（entity）。使用它可以让自动化仅在卧室太热时运行，或者仅在温度低到需要供暖时运行。

当您针对多个实体时，条件的**条件通过条件**选项控制检查结果的组合方式。您可以要求任意一个目标实体满足阈值，也可以要求所有实体都满足。

{% include conditions/ui_header.md %}

{% include conditions/threshold_value_steps.md
   title="温度值"
   sensor="温度传感器"
   areas="卧室或客厅"
   value_long="直接输入固定温度，例如 `20` 表示 20°C"
   has_unit="true"
   unit_label="温度单位"
   unit_options="°C 或 °F" %}

### 用户界面中的选项

{% include conditions/threshold_value_options_ui.md
   value_short="固定温度值"
   has_unit="true"
   unit_label="温度单位"
   unit_options_code="`°C` 或 `°F`"
   unit_default="°C" %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `temperature.is_value`。一个基本示例如下：

{% example %}
condition: |
  condition: temperature.is_value
  target:
    entity_id: sensor.living_room_temperature
  options:
    threshold:
      type: above
      value:
        number: 20
        unit_of_measurement: "°C"
    behavior: any
{% endexample %}

当客厅温度传感器读数高于 20°C 时，此条件通过。

要检查温度是否保持在某个水平以下：

{% example %}
condition: |
  condition: temperature.is_value
  target:
    entity_id: sensor.living_room_temperature
  options:
    threshold:
      type: below
      value:
        number: 24
        unit_of_measurement: "°C"
    behavior: any
{% endexample %}

当客厅温度传感器读数低于 24°C 时，此条件通过。

要检查温度是否保持在舒适范围内：

{% example %}
condition: |
  condition: temperature.is_value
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
    behavior: any
{% endexample %}

当客厅温度传感器读数在 20 到 22°C 之间时，此条件通过。

### YAML 中的选项

{% include conditions/threshold_value_options_yaml.md
   has_unit="true"
   unit_default="°C"
   unit_example_entity="input_number.comfort_temperature_min"
   unit_example_value="22"
   threshold_required="true" %}

{% include conditions/targets.md entity_type="温度传感器、恒温器、热水器或天气实体" example="sensor.living_room_temperature" %}

{% include conditions/behavior.md %}

## 了解更多

- 目标必须提供当前温度读数。
- 支持的目标类型包括温度传感器、气候实体、热水器实体和天气实体。
- 气候、热水器和天气实体必须公开当前温度属性。没有有效温度值的实体会自动从评估中排除。
{% include conditions/unavailable_targets.md %}
- 此条件检查的是实体的当前温度读数，而不是其目标设定值。要检查气候设备的目标设定值，请使用气候目标温度条件。
- 当您使用传感器作为动态阈值时，其值会在条件运行时读取。阈值不会被持续跟踪；它会在每次自动化触发时重新评估。
- 所有温度值都会自动转换为您指定的单位。例如，如果您的传感器以华氏度报告，但您以摄氏度配置条件，转换会自动进行。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅在温度较高时制冷

此自动化仅在卧室温度高于 24°C 时运行风扇，通过避免不必要的制冷来帮助您节省能源。

- **触发器**：状态改变
  - **实体**：卧室风扇
  - **到**：关闭
- **条件**：温度值
  - **目标**：卧室温度传感器
  - **高于**：`24`
- **动作**：打开风扇
  - **目标**：卧室风扇

{% details "温度较高时制冷的 YAML 示例" %}

{% example %}
automation: |
  alias: "Run fan when bedroom is warm"
  triggers:
    - trigger: state
      entity_id: fan.bedroom_fan
      to: "off"
  conditions:
    - condition: temperature.is_value
      target:
        entity_id: sensor.bedroom_temperature
      options:
        threshold:
          type: above
          value:
            number: 24
            unit_of_measurement: "°C"
  actions:
    - action: fan.turn_on
      target:
        entity_id: fan.bedroom_fan
{% endexample %}

{% enddetails %}

### 自动化：温度超出舒适范围时发出警报

此自动化仅在客厅温度超出 20 到 22°C 的舒适范围时发送通知，帮助您保持环境条件的一致性。

- **触发器**：时间模式
  - **小时**：`/1`
- **条件**：温度值（超出 20-22°C 范围）
  - **目标**：客厅温度传感器
  - **条件通过条件**：任意
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "温度超出范围警报的 YAML 示例" %}

{% example %}
automation: |
  alias: "Alert when temperature is uncomfortable"
  triggers:
    - trigger: time_pattern
      hours: "/1"
  conditions:
    - condition: temperature.is_value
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
        behavior: any
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          Living room temperature is {{ states('sensor.living_room_temperature') }}°C.
          Comfortable range is 20-22°C.
{% endexample %}

{% enddetails %}

### 自动化：温度舒适时关闭气候系统

当卧室温度已处于您的舒适范围内时，此自动化会关闭气候系统以节省能源。使用数字辅助元素（helper）来定义您偏好的温度范围，这样您无需编辑自动化即可轻松调整。

- **触发器**：时间模式
  - **分钟**：`/30`
- **条件**：温度值
  - **目标**：卧室温度传感器
  - **阈值类型**：在范围内，从 Comfort temperature min 到 Comfort temperature max 数字辅助元素
  - **条件通过条件**：任意
- **动作**：设置恒温器 HVAC 模式（状态：关闭）

{% details "温度舒适时关闭气候系统的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn off climate when bedroom is comfortable"
  triggers:
    - trigger: time_pattern
      minutes: "/30"
  conditions:
    - condition: temperature.is_value
      target:
        entity_id: sensor.bedroom_temperature
      options:
        threshold:
          type: between
          value_min:
            entity: input_number.comfort_temperature_min
          value_max:
            entity: input_number.comfort_temperature_max
        behavior: any
  actions:
    - action: climate.set_hvac_mode
      target:
        entity_id: climate.bedroom
      data:
        hvac_mode: "off"
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}
{% include conditions/related.md %}
