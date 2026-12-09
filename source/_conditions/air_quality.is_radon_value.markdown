---
title: "氡浓度值"
condition: air_quality.is_radon_value
domain: air_quality
description: "测试一个或多个实体的氡浓度水平。"
related_conditions:
  - air_quality.is_co2_value
  - air_quality.is_voc_value
---

当一个氡传感器的读数满足你设定的阈值时，**氡浓度值**条件即通过。氡是一种天然存在的放射性气体，会从地下渗入建筑物。它无色无味，因此传感器是了解其存在的唯一方式。接触地面的房间（例如地下室和一楼的卧室）中氡浓度往往最高，而且会随天气、季节以及房间通风情况而起伏。

氡以贝可勒尔每立方米（Bq/m³）或皮居里每升（pCi/L）计量。世界各地的卫生机构都会公布参考水平，通常在 100 到 300 Bq/m³ 之间（约 2.7 到 8 pCi/L），超过该水平即建议采取行动。请查阅适用于你所在地区的指导建议。此条件让你的自动化能够根据真实读数采取行动，例如只在自动化运行时氡浓度仍然偏高的情况下开启通风扇，或者提醒你在房间过夜前先通风。你可以使用任一单位设置阈值，Home Assistant 会自动在两者之间换算。

{% include conditions/ui_header.md %}

{% include conditions/threshold_value_steps.md
   title="Radon value"
   sensor="radon sensor"
   areas="basement or bedroom"
   value_long="a fixed radon concentration directly, for example `100` for 100 Bq/m³"
   has_unit="true"
   unit_label="radon unit"
   unit_options="Bq/m³ or pCi/L" %}

### 界面中的选项

{% include conditions/threshold_value_options_ui.md
   value_short="a fixed radon concentration"
   has_unit="true"
   unit_label="radon unit"
   unit_options_code="`Bq/m³` or `pCi/L`"
   unit_default="Bq/m³" %}

{% include conditions/yaml_header.md %}

在 YAML 中，将此条件称为 `air_quality.is_radon_value`。一个基本示例如下：

{% example %}
condition: |
  condition: air_quality.is_radon_value
  target:
    entity_id: sensor.basement_radon
  options:
    threshold:
      type: above
      value:
        number: 100
        unit_of_measurement: "Bq/m³"
{% endexample %}

当地下室氡读数高于 100 Bq/m³ 时，此条件通过。

即使你的传感器以 Bq/m³ 报告，你也可以用 pCi/L 设置阈值。Home Assistant 会在比较前先换算数值。要检查每个卧室传感器都低于某个限值：

{% example %}
condition: |
  condition: air_quality.is_radon_value
  target:
    entity_id:
      - sensor.main_bedroom_radon
      - sensor.guest_bedroom_radon
  options:
    threshold:
      type: below
      value:
        number: 4
        unit_of_measurement: "pCi/L"
    behavior: all
{% endexample %}

当两个卧室的读数都低于 4 pCi/L（148 Bq/m³）时，此条件通过。

要使用用户创建的{% term helper %}作为动态阈值，从而无需编辑自动化即可调整：

{% example %}
condition: |
  condition: air_quality.is_radon_value
  target:
    entity_id: sensor.basement_radon
  options:
    threshold:
      type: above
      value:
        entity: input_number.radon_action_level
{% endexample %}

请将该辅助元素的计量单位设置为 `Bq/m³` 或 `pCi/L`，因为不具备这两种单位之一的实体永远不会匹配。

### YAML 中的选项

{% include conditions/threshold_value_options_yaml.md
   has_unit="true"
   unit_default="Bq/m³"
   unit_example_entity="input_number.radon_lower_limit"
   unit_example_value="300"
   threshold_required="true" %}

{% include conditions/targets.md entity_type="radon sensor" example="sensor.basement_radon" %}

{% include conditions/behavior.md %}

## 须知

- 此条件适用于具有氡设备类别的传感器。
- 支持的氡单位为 `Bq/m³` 和 `pCi/L`。阈值和传感器可以使用不同的单位。Home Assistant 会在比较前将两者都换算为 Bq/m³，因此 4 pCi/L 和 148 Bq/m³ 会被视为同一水平。
- 支持的阈值可以使用固定值、具有氡设备类别的传感器、具有氡设备类别的数值实体，或来自[输入数字集成](/home-assistant/integrations/input_number/)的用户创建的{% term helper %}。使用实体时，每次运行条件都会读取其当前值。
- 状态为 `unavailable` 或 `unknown` 的实体在评估条件时会被跳过。使用 **Any** 时，至少有一个剩余的有效传感器必须匹配。使用 **All** 时，每一个剩余的有效传感器都必须匹配。
- 氡属于室内空气质量问题，因此在判断房间是否需要通风时，它通常与[二氧化碳浓度值](/home-assistant/conditions/air_quality.is_co2_value/)和[挥发性有机化合物浓度值](/home-assistant/conditions/air_quality.is_voc_value/)搭配使用效果很好。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅当氡浓度偏高时在夜间运行地下室风扇

白天密闭的地下室中氡往往会积聚。此自动化在 22:00 运行，并检查地下室氡读数。如果水平高于 100 Bq/m³，则开启通风扇，以便在早晨前换气。在读数一直较低的日子里，则不会发生任何操作。此自动化只会开启风扇，因此请使用单独的自动化或计划来关闭它。

- **触发器**：时间：22:00
- **条件**：氡浓度值（高于 100 Bq/m³）
  - **目标**：地下室氡传感器
- **动作**：开启风扇
  - **目标**：地下室通风扇

{% details "高氡浓度时夜间地下室通风的 YAML 示例" %}

{% example %}
automation: |
  alias: "Ventilate basement overnight when radon is high"
  triggers:
    - trigger: time
      at: "22:00:00"
  conditions:
    - condition: air_quality.is_radon_value
      target:
        entity_id: sensor.basement_radon
      options:
        threshold:
          type: above
          value:
            number: 100
            unit_of_measurement: "Bq/m³"
  actions:
    - action: fan.turn_on
      target:
        entity_id: fan.basement_ventilation
{% endexample %}

{% enddetails %}

### 自动化：到家时提醒你给卧室通风

如果卧室传感器显示氡浓度偏高，你会希望在入睡前就知道，而不是之后才发现。此自动化在你进入家所在的地理位置区域时触发，并检查卧室氡读数。如果水平高于 4 pCi/L，你会收到一条通知，建议你开窗一段时间。阈值以 pCi/L 设置，如果传感器以 Bq/m³ 报告，Home Assistant 会自动换算。

- **触发器**：进入地理位置区域
  - **目标**：Frenck
  - **地理位置区域**：Home
- **条件**：氡浓度值（高于 4 pCi/L）
  - **目标**：卧室氡传感器
- **动作**：发送通知消息
  - **目标**：My Device (`notify.my_device`)

{% details "到家时氡提醒的 YAML 示例" %}

{% example %}
automation: |
  alias: "Radon reminder on arrival home"
  triggers:
    - trigger: zone.entered
      target:
        entity_id: person.frenck
      options:
        zone: zone.home
  conditions:
    - condition: air_quality.is_radon_value
      target:
        entity_id: sensor.bedroom_radon
      options:
        threshold:
          type: above
          value:
            number: 4
            unit_of_measurement: "pCi/L"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Radon is elevated in the bedroom"
        message: >
          The bedroom radon reading is above 4 pCi/L.
          Open the windows for a while before bedtime.
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
