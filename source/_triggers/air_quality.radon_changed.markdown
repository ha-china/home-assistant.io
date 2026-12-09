---
title: "氡浓度变化"
trigger: air_quality.radon_changed
domain: air_quality
description: "当一个或多个氡浓度发生变化时触发。"
related_triggers:
  - air_quality.radon_crossed_threshold
---

**氡浓度变化**（Radon level changed）触发器在一个或多个空气质量传感器上的氡读数发生变化后触发。氡是一种天然存在的放射性气体，从土壤中上升，并通过地板和墙壁的裂缝与缝隙渗入建筑物，因此它往往聚集在地下室、管线空间和一楼房间中。氡既看不见也闻不到，长期暴露于高浓度氡会增加患肺癌的风险。室内氡浓度还会随着通风、天气和土壤条件在一天中上下波动，因此实时传感器提供的信息远比一次性检测要多得多。

使用阈值类型来决定哪些变化是重要的。可以在任何变化时触发以跟踪趋势，也可以仅当新读数高于或低于您选择的某个水平时触发。想象一下，一旦读数超过您的限值，地下室通风风扇就自动开启，或者在浓度持续偏高时收到包含最新数值的通知。氡传感器以贝克勒尔每立方米（Bq/m³）或皮居里每升（pCi/L）为单位报告。您可以用任一单位设置阈值，Home Assistant 会自动在两者之间进行换算。

{% include triggers/ui_header.md %}

{% include triggers/threshold_changed_steps.md
   title="Radon level changed"
   sensor="radon sensor"
   areas="basement or bedroom"
   unit_phrase_ui="a fixed radon concentration"
   has_unit="true"
   unit_label="radon unit"
   unit_options="Bq/m³ or pCi/L" %}

### 界面中的选项

{% include triggers/threshold_changed_options_ui.md
   unit_phrase_ui="a fixed radon concentration"
   has_unit="true"
   unit_label="radon unit"
   unit_options_code="`Bq/m³` or `pCi/L`"
   unit_default="Bq/m³" %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `air_quality.radon_changed`。一个基本示例如下：

{% example %}
trigger: |
  trigger: air_quality.radon_changed
  target:
    entity_id: sensor.basement_radon
  options:
    threshold:
      type: above
      value:
        number: 100
        unit_of_measurement: "Bq/m³"
{% endexample %}

只要地下室氡传感器的读数变化为高于 100 Bq/m³ 的值，就会触发。如果传感器以 pCi/L 为单位报告，Home Assistant 会在比较之前先对读数进行换算。

要在每次变化时触发，无论方向或新值如何，请使用 `type: any` 并省略 `value`：

{% example %}
trigger: |
  trigger: air_quality.radon_changed
  target:
    entity_id: sensor.basement_radon
  options:
    threshold:
      type: any
{% endexample %}

### YAML 中的选项

{% include triggers/threshold_changed_options_yaml.md
   unit_phrase_yaml="literal radon concentration"
   has_unit="true"
   strict_unit="true"
   unit_label="radon unit"
   unit_options_code="`Bq/m³` or `pCi/L`"
   unit_default="Bq/m³"
   unit_example_entity="input_number.radon_reference_level"
   unit_example_value="300" %}

{% include triggers/targets.md entity_type="radon sensor" example="sensor.basement_radon" %}

## 须知

- 使用带有氡设备类别的传感器作为目标。
- 如果您使用实体作为阈值，它必须以 `Bq/m³` 或 `pCi/L` 作为其测量单位报告。没有这些单位之一的用户创建的数字 {% term helper %} 辅助元素（helper）不能用作阈值，触发器也不会触发。
- 氡传感器以 `Bq/m³` 或 `pCi/L` 为单位报告。您可以用任一单位设置阈值，Home Assistant 会在比较之前将传感器读数和阈值换算为相同单位，因此以 pCi/L 报告的传感器可以与以 Bq/m³ 设置的阈值配合使用，反之亦然。1 pCi/L 等于 37 Bq/m³。
- 阈值类型只检查新值，而不检查变化的方向。使用**高于**时，只要新值高于阈值，触发器就会对每次变化做出反应，无论数值是上升还是下降。例如，设置为**高于** 100 Bq/m³ 时，从 200 Bq/m³ 变为 150 Bq/m³ 也会使触发器做出反应。**低于**、**在范围内**和**在范围外**的工作方式相同。
- 使用**任何变化**可在每次变化时触发，无论方向或新值落在何处。
- 触发器仅在传感器从已知的有效状态发生转变时触发。如果传感器从不可用（`unavailable`）或未知状态（`unknown`）恢复，触发器不会因该恢复而触发。
- 各国对室内氡的指导标准有所不同。通常引用的参考水平在 100 Bq/m³ 到 300 Bq/m³ 之间，而 4 pCi/L（约 150 Bq/m³）是广泛使用的行动水平。氡浓度每小时、每季都在波动，因此在决定采取治理措施之前，请查看长期平均值，并查阅适用于您所在地区的指导标准。
- 若要仅在氡首次越过特定水平时做出反应，请改用 [氡浓度越过阈值](/home-assistant/triggers/air_quality.radon_crossed_threshold/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：在氡浓度持续偏高时保持地下室通风

氡会聚集在住宅中最低、通风最差的部分。此自动化会在每次收到高于 100 Bq/m³ 的新读数时打开地下室通风风扇，因此只要浓度偏高，风扇就会保持开启，即使有人手动将其关闭。

- **触发器**：氡浓度变化
  - **目标**：地下室氡传感器
  - **阈值类型**：高于（100 Bq/m³）
- **动作**：打开风扇

{% details "YAML example for radon-driven basement ventilation" %}

{% example %}
automation: |
  alias: "Ventilate basement while radon is high"
  triggers:
    - trigger: air_quality.radon_changed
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

### 自动化：当任一房间高于 4 pCi/L 时获取最新读数

如果您在多个房间中都有氡传感器，此自动化会在任一传感器报告高于 4 pCi/L 的数值时，向您发送该传感器的当前读数。阈值以 pCi/L 设置，Home Assistant 会自动换算以 Bq/m³ 报告的传感器的读数。

- **触发器**：氡浓度变化
  - **目标**：所有氡传感器（按标签）
  - **阈值类型**：高于（4 pCi/L）
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "YAML example for an elevated radon reading notification" %}

{% example %}
automation: |
  alias: "Notify on elevated radon reading"
  triggers:
    - trigger: air_quality.radon_changed
      target:
        label_id: radon_sensors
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
        title: "Elevated radon level"
        message: >
          {{ trigger.to_state.name }} reports
          {{ trigger.to_state.state }}
          {{ trigger.to_state.attributes.unit_of_measurement }}.
          Consider airing out the room.
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
