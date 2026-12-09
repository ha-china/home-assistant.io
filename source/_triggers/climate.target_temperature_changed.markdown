---
title: "恒温器目标温度已更改"
trigger: climate.target_temperature_changed
domain: climate
description: "当一个或多个恒温器的温度设定点发生更改时触发。"
related_triggers:
  - climate.target_temperature_crossed_threshold
  - climate.target_humidity_changed
---

**恒温器目标温度已更改**触发器在恒温器{% term entity %}的目标温度（设定点）发生更改后触发。目标温度是您希望恒温器维持的温度，而不是当前室温。当您想对期望温度的调整做出反应时，请使用此触发器，无论这些调整是通过 UI、{% term automation %}、语音命令还是直接在设备上进行的。

使用阈值类型来筛选哪些更改对您的自动化有意义。您可以在任何更改时触发，也可以仅在新设定点高于、低于、处于或超出特定范围时触发。

{% include triggers/ui_header.md %}

要在自动化中使用**恒温器目标温度已更改**：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择您要监控的对象。在**按目标**下（参见[目标](#targets)），选择您的恒温器所在的区域（例如卧室或客厅）。您也可以选择设备、特定实体或标签。
5. 从该目标显示的触发器中，选择**恒温器目标温度已更改**。
6. 在**阈值类型**下，配置哪种更改会触发触发器：
   - 选择**任何更改**以在任何更改时触发，无论方向或新值如何。
   - 选择**高于**或**低于**并输入一个值，仅在新设定点高于或低于该值时触发。
   - 选择**在范围内**并输入下限和上限，仅在新设定点落在该范围内时触发。
   - 选择**超出范围**并输入下限和上限，仅在新设定点超出该范围时触发。
   - 对于每个选项，您可以输入固定温度，或选择传感器实体或[数字辅助元素](/home-assistant/integrations/input_number/)实体作为阈值。
     - 如果您没有数字辅助元素，可以通过选择**创建新的数字辅助元素**来创建一个。
7. 在**单位**下，选择用于阈值比较的温度单位（°C 或 °F）。
8. 选择**保存**。

### UI 中的选项

{% options_ui %}
Threshold type:
  description: |
    控制哪些更改会触发触发器：

    - **任何更改**：在任何更改时触发，无论方向或新值如何。
    - **高于**或**低于**（不含边界）：仅在新设定点严格高于或低于阈值时触发。设定点等于阈值时不触发。
    - **在范围内**（含边界）：在新设定点介于两个边界之间时触发。设定点等于任一边界时也会触发。
    - **超出范围**（不含边界）：在新设定点低于下限或高于上限时触发。设定点等于任一边界时不触发。

    对于每种模式，您可以输入固定温度，或引用传感器实体或[数字辅助元素](/home-assistant/integrations/input_number/)实体。
Unit:
  description: 用于阈值比较的温度单位。接受 `°C` 或 `°F`。使用数值阈值时必填（使用实体引用时不需要）。默认为 `°C`。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，**恒温器目标温度已更改**被称为 `climate.target_temperature_changed`。一个基本示例如下：

{% example %}
trigger: |
  trigger: climate.target_temperature_changed
  target:
    entity_id: climate.living_room
  options:
    threshold:
      type: above
      value:
        number: 22
        unit_of_measurement: "°C"
{% endexample %}

只要 `climate.living_room` 的目标温度更改为高于 22°C 的值，就会触发。若要在任何更改时触发（无论方向或值如何），请使用 `type: any` 并省略 `value`。

若要仅在新设定点处于节能范围内时触发：

{% example %}
trigger: |
  trigger: climate.target_temperature_changed
  target:
    entity_id: climate.living_room
  options:
    threshold:
      type: between
      value_min:
        number: 18
        unit_of_measurement: "°C"
      value_max:
        number: 22
        unit_of_measurement: "°C"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
threshold:
  description: |
    一个映射，定义哪种更改会触发触发器：

    - `type: any`：在任何目标温度更改时触发（无需其他键）。
    - `type: above`（不含边界）：设置一个最小值。当设定点严格高于 `value` 时触发。设定点等于 `value` 时不触发。`value` 需提供 `number` 键（字面数字）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。
    - `type: below`（不含边界）：设置一个最大值。当设定点严格低于 `value` 时触发。设定点等于 `value` 时不触发。`value` 需提供 `number` 键（字面数字）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。
    - `type: between`（含边界）：定义一个范围。当设定点介于 `value_min` 和 `value_max` 之间时触发。设定点等于任一边界时也会触发。需提供 `value_min` 和 `value_max`，每个都带 `number` 键（字面数字）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。
    - `type: outside`（不含边界）：定义一个范围外条件。当设定点低于 `value_min` 或高于 `value_max` 时触发。设定点等于任一边界时不触发。需提供 `value_min` 和 `value_max`，每个都带 `number` 键（字面数字）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。

    使用 `number` 键时，还必须包含 `unit_of_measurement` 以指定温度单位（`°C` 或 `°F`）。使用 `entity` 键时，Home Assistant 会将值从实体的单位进行转换。如果实体没有单位，或其单位 Home Assistant 无法转换，则触发器不会做出反应。

    例如：

    ```yaml
    threshold:
      type: outside
      value_min:
        entity: input_number.comfortable_temperature_min
      value_max:
        number: 24
        unit_of_measurement: °C
    ```

    `sensor` 或 `number` 实体的当前值将用作阈值，这使您可以动态比较两个温度设定点。
  required: true
  type: map
{% endoptions_yaml %}

{% include triggers/targets.md %}

## 背景知识

- 请使用公开目标温度属性的气候（climate）实体。
- 此触发器监控的是目标温度设定点（您希望恒温器维持的温度），而不是当前室温（实际测量的温度）。若要对测得的室温变化做出反应，请改用[温度已更改](/home-assistant/triggers/temperature.changed/)。
- 阈值类型只检查新值，而不检查更改的方向。使用**高于**时，只要新值高于阈值，触发器就会对每次更改做出反应，无论值是上升还是下降。例如，使用**高于** 22°C 时，从 25°C 更改为 23°C 会使触发器做出反应。**低于**、**在范围内**和**超出范围**的工作方式相同。
- 使用**任何更改**可在每次更改时触发，无论方向或新值落在何处。
- 若要仅在目标温度首次越过特定水平时做出反应，请改用[恒温器目标温度越过阈值](/home-assistant/triggers/climate.target_temperature_crossed_threshold/)。
- 所有温度值都会自动转换为您指定的单位。例如，如果您的恒温器以华氏度报告，但您以摄氏度配置触发器，转换会自动进行。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：记录多个恒温器上激进的目标温度更改

跟踪客厅区域的恒温器何时设置了异常高或异常低的目标温度，这可能表明存在舒适度问题或配置错误。

- **触发器**：恒温器目标温度已更改
  - **目标**：客厅区域
  - **阈值类型**：超出范围（18-24°C）
- **动作**：记录活动

{% details "YAML example for logging aggressive setpoint changes" %}

{% example %}
automation: |
  alias: "Log unusual thermostat settings"
  triggers:
    - trigger: climate.target_temperature_changed
      target:
        area_id: living_room
      options:
        threshold:
          type: outside
          value_min:
            number: 18
            unit_of_measurement: "°C"
          value_max:
            number: 24
            unit_of_measurement: "°C"
  actions:
    - action: logbook.log
      data:
        name: "Unusual thermostat setting"
        message: >
          A thermostat in the living room was set to {{ trigger.to_state.attributes.temperature }}°C.
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
