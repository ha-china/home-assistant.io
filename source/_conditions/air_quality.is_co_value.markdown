---
title: "一氧化碳数值"
condition: air_quality.is_co_value
domain: air_quality
description: "测试一个或多个实体的一氧化碳浓度。"
related_conditions:
  - air_quality.is_co_detected
  - air_quality.is_co_cleared
---

当一氧化碳（CO）传感器的读数达到特定数值时，**一氧化碳数值**条件通过。一氧化碳是一种不完全燃烧产生的无色无味气体，即使是中等浓度也值得关注。相比简单的检测或清除检查，此条件提供了更精细的控制，让您可以在读数较低时启动通风，只有当浓度升高时才触发完整警报。

{% include conditions/ui_header.md %}

{% include conditions/threshold_value_steps.md
   title="一氧化碳数值"
   sensor="一氧化碳传感器"
   areas="走廊或车库"
   value_long="直接输入固定数值，例如 `35`"
   has_unit="true"
   unit_label="浓度单位"
   unit_options="ppb、ppm、mg/m³ 或 μg/m³" %}

### 界面中的选项

{% include conditions/threshold_value_options_ui.md
   value_short="固定数值"
   has_unit="true"
   unit_label="浓度单位"
   unit_options_code="`ppb`、`ppm`、`mg/m³` 或 `μg/m³`" %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `air_quality.is_co_value`。一个基本示例如下：

{% example %}
condition: |
  condition: air_quality.is_co_value
  target:
    entity_id: sensor.hallway_co
  options:
    threshold:
      type: above
      value:
        number: 35
        unit_of_measurement: "ppm"
    behavior: any
{% endexample %}

当走廊一氧化碳传感器的读数高于 35 ppm 时，此条件通过。

### YAML 中的选项

{% include conditions/threshold_value_options_yaml.md
   has_unit="true"
   unit_default="ppm"
   unit_example_entity="input_number.co_alert_level"
   unit_example_value="9"
   threshold_required="true" %}

{% include conditions/targets.md entity_type="一氧化碳传感器" example="sensor.hallway_carbon_monoxide" %}

{% include conditions/behavior.md %}

## 了解更多

{% include conditions/unavailable_targets.md entities="传感器" %}
- 如果只需简单的二元检测而无需特定阈值，请使用[检测到一氧化碳](/home-assistant/conditions/air_quality.is_co_detected/)或[一氧化碳已清除](/home-assistant/conditions/air_quality.is_co_cleared/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：到家时检查一氧化碳浓度

当您驶入车道时，您希望在安顿下来之前知道室内空气是否安全。此自动化在您进入家庭地理区域（zone）时触发，并检查走廊的一氧化碳读数。如果浓度高于 20 ppm，您会立即收到通知，以便知道要开窗通风，或在空气清新之前留在室外。

- **触发器**：进入地理区域（zone）
  - **目标**：Frenck
  - **地理区域（zone）**：Home
- **条件**：一氧化碳数值
  - **目标**：走廊一氧化碳传感器
  - **阈值类型**：高于 20 ppm
  - **条件通过条件**：任意
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "到家时一氧化碳检查的 YAML 示例" %}

{% example %}
automation: |
  alias: "CO check on arrival home"
  triggers:
    - trigger: zone.entered
      target:
        entity_id: person.frenck
      options:
        zone: zone.home
  conditions:
    - condition: air_quality.is_co_value
      target:
        entity_id: sensor.hallway_co
      options:
        threshold:
          type: above
          value:
            number: 20
            unit_of_measurement: "ppm"
        behavior: any
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "CO level elevated at home"
        message: >
          The hallway CO reading is above 20 ppm.
          Open the windows before settling in.
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
