---
title: "设置气候温度偏移"
action: tado.set_climate_temperature_offset
domain: tado
description: "设置 Tado 气候实体的温度偏移。"
related_actions:
  - tado.set_climate_timer
  - tado.set_water_heater_timer
  - tado.add_meter_reading
---

**Tado：设置气候温度偏移** 动作会校准 Tado 气候设备的温度读数。如果设备报告的温度始终高于或低于实际室温，你可以应用偏移来进行校正。

当暖气片阀门紧邻暖气片、读数比房间其他位置更暖时，这很有用。自动化可以让偏移与一个位置更合适的独立温度传感器保持同步。

{% include actions/ui_header.md %}

要从自动化或脚本中设置温度偏移：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们会在其他对象调用它们时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Tado：设置气候温度偏移**。
6. 在 **目标** 下，选择要调整的气候实体。
7. 输入 **偏移**。
8. 选择 **保存**。

{% include actions/targets.md domain="climate" %}

### 界面中的选项

{% options_ui %}
偏移:
  description: 要应用的温度偏移，使用设备所用的单位。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `tado.set_climate_temperature_offset`。一个基本示例如下所示：

{% example %}
action: |
  action: tado.set_climate_temperature_offset
  target:
    entity_id: climate.tado
  data:
    offset: -1.5
{% endexample %}

### YAML 中的选项

{% options_yaml %}
offset:
  description: >
    要应用的温度偏移，使用设备所用的单位。
    省略时，偏移会设为 0，表示不做校正。
  required: false
  type: float
  default: 0
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：让偏移与另一个传感器保持同步

当位置更合适的房间传感器与 Tado 读数出现偏差时，重新计算偏移，使 Tado 设备反映实际室温。

- **触发器**：状态改变
  - **实体**：Temp sensor room sensor、Tado temperature sensor
- **条件**：模板
  - **值模板**：`{% set tado_temp = states('sensor.tado_temperature') | float(20) %} {% set room_temp = states('sensor.temp_sensor_room') | float(20) %} {{ (tado_temp - room_temp) | abs > 0.5 }}`
- **动作**：Tado：设置气候温度偏移
  - **目标**：Tado
  - **偏移**：`{% set tado_temp = states('sensor.tado_temperature') | float(20) %} {% set room_temp = states('sensor.temp_sensor_room') | float(20) %} {% set current_offset = state_attr('climate.tado', 'offset_celsius') %} {{ (-(tado_temp - room_temp) + current_offset) | round(1) }}`

{% details "用于同步偏移的 YAML 示例" %}

{% example %}
automation: |
  alias: "Sync Tado offset with room sensor"
  triggers:
    - trigger: state
      entity_id:
        - sensor.temp_sensor_room
        - sensor.tado_temperature
  conditions:
    - condition: template
      value_template: >
        {% set tado_temp = states('sensor.tado_temperature') | float(20) %}
        {% set room_temp = states('sensor.temp_sensor_room') | float(20) %}
        {{ (tado_temp - room_temp) | abs > 0.5 }}
  actions:
    - action: tado.set_climate_temperature_offset
      target:
        entity_id: climate.tado
      data:
        offset: >
          {% set tado_temp = states('sensor.tado_temperature') | float(20) %}
          {% set room_temp = states('sensor.temp_sensor_room') | float(20) %}
          {% set current_offset = state_attr('climate.tado', 'offset_celsius') %}
          {{ (-(tado_temp - room_temp) + current_offset) | round(1) }}
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
