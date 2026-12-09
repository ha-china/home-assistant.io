---
title: "氡浓度超过阈值"
trigger: air_quality.radon_crossed_threshold
domain: air_quality
description: "当一个或多个氡浓度超过阈值时触发。"
related_triggers:
  - air_quality.radon_changed
---

**氡浓度超过阈值**（Radon level crossed threshold）触发器会在一个或多个空气质量传感器的氡读数进入您定义的区域时触发：高于某个数值、低于某个数值、进入某个范围或离开某个范围。氡是一种天然存在的放射性气体，从土壤中升起，并通过地板和墙壁的裂缝与缝隙渗入建筑物。它无色无味，会积聚在地下室和一楼房间中，长期暴露于高浓度氡会增加患肺癌的风险。由于氡浓度会随通风、天气和季节而波动，实时传感器可以让您的家在浓度刚达到令人担忧的水平时就做出响应，而不必等待定期检测。

想象一下，当氡浓度超过您设定的限值时，地下室的风扇自动启动，并在浓度恢复正常后收到通知。氡传感器以贝克勒尔每立方米（Bq/m³）或皮居里每升（pCi/L）为单位报告读数。您可以用任一单位设置阈值，Home Assistant 会自动在两者之间进行换算。

当您指定多个实体（entity）时，触发器的 **Trigger when** 选项控制其何时触发。

{% include triggers/ui_header.md %}

{% include triggers/threshold_crossed_steps.md
   title="Radon level crossed threshold"
   sensor="radon sensor"
   areas="basement or bedroom"
   unit_phrase_ui="a fixed radon concentration"
   has_unit="true"
   unit_label="radon unit"
   unit_options="Bq/m³ or pCi/L" %}

### 界面中的选项

{% include triggers/threshold_crossed_options_ui.md
   unit_phrase_ui="a fixed radon concentration"
   has_unit="true"
   unit_label="radon unit"
   unit_options_code="`Bq/m³` or `pCi/L`"
   unit_default="Bq/m³" %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `air_quality.radon_crossed_threshold`。一个基本示例如下：

{% example %}
trigger: |
  trigger: air_quality.radon_crossed_threshold
  target:
    entity_id: sensor.basement_radon
  options:
    threshold:
      type: above
      value:
        number: 100
        unit_of_measurement: "Bq/m³"
{% endexample %}

当地下室氡传感器的读数从 100 Bq/m³ 或以下跨越到 100 Bq/m³ 以上时，此触发器会在那一刻触发。在读数回落到 100 Bq/m³ 或以下并再次升过该值之前，它不会再次触发。

若要在读数回落到某个数值以下时触发，并将阈值以 pCi/L 设置：

{% example %}
trigger: |
  trigger: air_quality.radon_crossed_threshold
  target:
    entity_id: sensor.basement_radon
  options:
    threshold:
      type: below
      value:
        number: 2
        unit_of_measurement: "pCi/L"
{% endexample %}

### YAML 中的选项

{% include triggers/threshold_crossed_options_yaml.md
   unit_phrase_yaml="literal radon concentration"
   has_unit="true"
   strict_unit="true"
   unit_label="radon unit"
   unit_options_code="`Bq/m³` or `pCi/L`"
   unit_default="Bq/m³"
   unit_example_entity="input_number.radon_upper_limit"
   unit_example_value="50" %}

{% include triggers/targets.md entity_type="radon sensor" example="sensor.basement_radon" %}

{% include triggers/behavior.md %}

## 良好须知

- 使用具有氡设备类（device class）的传感器作为目标。
- 如果您使用实体作为阈值，它必须以 `Bq/m³` 或 `pCi/L` 作为其测量单位。没有这些单位之一的用户创建的数字（number）{% term helper %}辅助元素无法用作阈值，触发器也不会触发。
- 氡传感器以 `Bq/m³` 或 `pCi/L` 报告读数。您可以用任一单位设置阈值，Home Assistant 会在比较之前将传感器读数和阈值换算为同一单位，因此以 pCi/L 报告的传感器可以与以 Bq/m³ 设置的阈值配合使用，反之亦然。1 pCi/L 等于 37 Bq/m³。
- **Above** 和 **Below** 仅在跨越的那一刻触发。一旦读数高于阈值，在读数回落到阈值以下并再次升过之前，触发器不会再次触发。
- **In range**（`between`）在读数从范围外移动到范围内时触发。**Outside range**（`outside`）在读数从范围内移动越过任一边界时触发。
- 氡浓度每小时都在波动，因此单次读数可能会短暂越过阈值而没有持续变化。使用 **For at least** 可以只在读数持续超过阈值一段时间后才触发。
- 触发器仅在传感器从已知的有效状态转换时触发。如果传感器从不可用（`unavailable`）或未知状态（`unknown`）恢复，触发器不会因该恢复而触发。
- 各国对室内氡的指导标准不同。通常引用的参考水平在 100 Bq/m³ 到 300 Bq/m³ 之间，而 4 pCi/L（约 150 Bq/m³）是广泛使用的行动水平。长期平均值比任何单次读数更重要，因此在决定采取治理措施之前，请查阅适用于您所在地区的指导标准。
- 如果您还想对两次跨越之间的较小波动做出反应，可以将此触发器与[氡浓度变化](/home-assistant/triggers/air_quality.radon_changed/)配合使用。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：当氡浓度超过 100 Bq/m³ 时启动地下室通风

氡会在封闭的低处房间中积聚。此自动化在氡读数超过 100 Bq/m³ 的那一刻打开地下室通风风扇，让新鲜空气在浓度进一步攀升之前开始流动。

- **触发器**：氡浓度超过阈值
  - **目标**：地下室氡传感器
  - **阈值类型**：Above（100 Bq/m³）
- **动作**：打开风扇

{% details "YAML example for starting ventilation on high radon" %}

{% example %}
automation: |
  alias: "Ventilate basement on high radon"
  triggers:
    - trigger: air_quality.radon_crossed_threshold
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

### 自动化：当任何房间持续一小时高于 4 pCi/L 时收到警报

氡读数可能会短暂飙升然后回落。此自动化监控家中所有氡传感器，只有当读数持续高于 4 pCi/L 整整一小时后才发送通知，因此您只会收到持续偏高水平的警报，而不是瞬间的波动。阈值以 pCi/L 设置，Home Assistant 会自动换算以 Bq/m³ 报告的传感器读数。

- **触发器**：氡浓度超过阈值
  - **目标**：所有氡传感器（按标签）
  - **阈值类型**：Above（4 pCi/L）
  - **For at least**：01:00:00
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "YAML example for a sustained radon alert" %}

{% example %}
automation: |
  alias: "Alert on sustained radon above 4 pCi/L"
  triggers:
    - trigger: air_quality.radon_crossed_threshold
      target:
        label_id: radon_sensors
      options:
        threshold:
          type: above
          value:
            number: 4
            unit_of_measurement: "pCi/L"
        for: "01:00:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Radon level elevated"
        message: >
          {{ trigger.to_state.name }} has been above 4 pCi/L
          for the past hour. Consider improving ventilation
          and checking the long-term average.
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
